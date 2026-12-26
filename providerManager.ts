import fs from "fs";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { OpenAI } from "openai";
import crypto from "crypto";

export type ProviderType = "gemini" | "openai" | "custom";

export interface AIProviderConfig {
  id: string;
  provider: ProviderType;
  name: string;
  apiKey?: string;
  baseUrl?: string;
  model: string;
  status: "connected" | "failed" | "untested";
  latencyMs?: number;
  lastTestedAt?: string;
  errorMessage?: string;
  isDefault?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ClientProviderView {
  id: string;
  provider: ProviderType;
  name: string;
  maskedKey: string;
  hasKey: boolean;
  baseUrl?: string;
  model: string;
  status: "connected" | "failed" | "untested";
  latencyMs?: number;
  lastTestedAt?: string;
  errorMessage?: string;
  isDefault?: boolean;
}

const DB_FILE = path.join(process.cwd(), "db_providers.json");

// Secret encryption key derived from environment or server machine identifier
const ENCRYPTION_SECRET = process.env.PROVIDER_VAULT_KEY || "jsj-ai-sovereign-provider-vault-2026-secure-key";

function encryptSecret(text: string): string {
  if (!text) return "";
  try {
    const key = crypto.createHash("sha256").update(ENCRYPTION_SECRET).digest();
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");
    return iv.toString("hex") + ":" + encrypted;
  } catch (e) {
    console.error("Encryption error:", e);
    return text;
  }
}

function decryptSecret(encryptedText: string): string {
  if (!encryptedText) return "";
  if (!encryptedText.includes(":")) return encryptedText; // unencrypted legacy fallback
  try {
    const key = crypto.createHash("sha256").update(ENCRYPTION_SECRET).digest();
    const [ivHex, cipherHex] = encryptedText.split(":");
    const iv = Buffer.from(ivHex, "hex");
    const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
    let decrypted = decipher.update(cipherHex, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch (e) {
    console.error("Decryption error:", e);
    return "";
  }
}

export function maskKey(rawKey?: string): string {
  if (!rawKey || typeof rawKey !== "string" || !rawKey.trim()) {
    return "";
  }
  const clean = rawKey.trim();
  if (clean.length <= 8) {
    return "••••••••" + clean.slice(-2);
  }
  
  if (clean.startsWith("sk-")) {
    const suffix = clean.slice(-4);
    return `sk-••••••••${suffix}`;
  }
  
  if (clean.startsWith("AIza")) {
    const suffix = clean.slice(-4);
    return `AIza••••••••${suffix}`;
  }

  const prefix = clean.slice(0, 3);
  const suffix = clean.slice(-4);
  return `${prefix}••••••••${suffix}`;
}

interface CircuitBreakerState {
  failures: number;
  lastFailureTime: number;
  state: "CLOSED" | "OPEN" | "HALF_OPEN";
}

export class ProviderManager {
  private providers: Map<string, AIProviderConfig> = new Map();
  private activeProviderId: string = "gemini-default";
  private circuitBreakers: Map<string, CircuitBreakerState> = new Map();

  constructor() {
    this.loadFromDisk();
  }

  // Circuit Breaker Helpers
  private getCircuitState(providerId: string): "CLOSED" | "OPEN" | "HALF_OPEN" {
    const cb = this.circuitBreakers.get(providerId);
    if (!cb) return "CLOSED";
    if (cb.state === "OPEN") {
      // 30 second cooling off period before attempting probe in HALF_OPEN
      if (Date.now() - cb.lastFailureTime > 30000) {
        cb.state = "HALF_OPEN";
        return "HALF_OPEN";
      }
      return "OPEN";
    }
    return cb.state;
  }

  private recordSuccess(providerId: string) {
    this.circuitBreakers.set(providerId, {
      failures: 0,
      lastFailureTime: 0,
      state: "CLOSED"
    });
  }

  private recordFailure(providerId: string, err: any) {
    const isFatalQuotaOrAuth = 
      err?.message?.includes("RESOURCE_EXHAUSTED") || 
      err?.status === 429 || 
      `${err}`.includes("429") ||
      err?.status === 401 ||
      err?.status === 403;

    const prev = this.circuitBreakers.get(providerId) || {
      failures: 0,
      lastFailureTime: 0,
      state: "CLOSED"
    };

    const newFailures = prev.failures + 1;
    const shouldTrip = isFatalQuotaOrAuth || newFailures >= 3;

    this.circuitBreakers.set(providerId, {
      failures: newFailures,
      lastFailureTime: Date.now(),
      state: shouldTrip ? "OPEN" : "CLOSED"
    });

    if (shouldTrip) {
      console.warn(`[AI Circuit Breaker] Provider [${providerId}] tripped to OPEN state (Failures: ${newFailures}).`);
    }
  }

  // Timeout helper to avoid infinite hanging requests
  private async executeWithTimeout<T>(promise: Promise<T>, timeoutMs: number = 20000, label: string = "Provider"): Promise<T> {
    let timer: NodeJS.Timeout;
    const timeoutPromise = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error(`${label} request timed out after ${timeoutMs / 1000}s`));
      }, timeoutMs);
    });
    try {
      return await Promise.race([promise, timeoutPromise]);
    } finally {
      clearTimeout(timer!);
    }
  }

  private loadFromDisk() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, "utf-8");
        const data = JSON.parse(raw);
        if (Array.isArray(data.providers)) {
          for (const item of data.providers) {
            this.providers.set(item.id, {
              ...item,
              apiKey: item.apiKey ? decryptSecret(item.apiKey) : undefined
            });
          }
        }
        if (data.activeProviderId && this.providers.has(data.activeProviderId)) {
          this.activeProviderId = data.activeProviderId;
        }
      }
    } catch (e) {
      console.error("[ProviderManager] Error loading db_providers.json:", e);
    }

    // Ensure default providers exist
    this.ensureDefaults();
  }

  private saveToDisk() {
    try {
      const serialized = Array.from(this.providers.values()).map(p => ({
        ...p,
        apiKey: p.apiKey ? encryptSecret(p.apiKey) : undefined
      }));
      fs.writeFileSync(DB_FILE, JSON.stringify({
        providers: serialized,
        activeProviderId: this.activeProviderId,
        updatedAt: new Date().toISOString()
      }, null, 2), "utf-8");
    } catch (e) {
      console.error("[ProviderManager] Error writing to db_providers.json:", e);
    }
  }

  private ensureDefaults() {
    if (!this.providers.has("gemini-default")) {
      this.providers.set("gemini-default", {
        id: "gemini-default",
        provider: "gemini",
        name: "Google Gemini (Server / Custom)",
        model: "gemini-2.5-flash",
        status: process.env.GEMINI_API_KEY ? "connected" : "untested",
        isDefault: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    if (!this.providers.has("openai-default")) {
      this.providers.set("openai-default", {
        id: "openai-default",
        provider: "openai",
        name: "OpenAI Official",
        model: "gpt-4o-mini",
        baseUrl: "https://api.openai.com/v1",
        status: process.env.OPENAI_API_KEY ? "connected" : "untested",
        isDefault: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    if (!this.activeProviderId || !this.providers.has(this.activeProviderId)) {
      this.activeProviderId = "gemini-default";
    }
  }

  public getProviders(): ClientProviderView[] {
    return Array.from(this.providers.values()).map(p => {
      const effectiveKey = p.apiKey || (p.provider === "gemini" ? process.env.GEMINI_API_KEY : p.provider === "openai" ? process.env.OPENAI_API_KEY : undefined);
      return {
        id: p.id,
        provider: p.provider,
        name: p.name,
        maskedKey: p.apiKey ? maskKey(p.apiKey) : (effectiveKey ? "(Server Key Configured)" : ""),
        hasKey: Boolean(effectiveKey),
        baseUrl: p.baseUrl,
        model: p.model,
        status: p.status,
        latencyMs: p.latencyMs,
        lastTestedAt: p.lastTestedAt,
        errorMessage: p.errorMessage,
        isDefault: p.id === this.activeProviderId
      };
    });
  }

  public getActiveProviderId(): string {
    return this.activeProviderId;
  }

  public setActiveProvider(id: string): boolean {
    if (this.providers.has(id)) {
      this.activeProviderId = id;
      // Mark as default in list
      for (const [key, p] of this.providers.entries()) {
        p.isDefault = key === id;
        p.updatedAt = new Date().toISOString();
      }
      this.saveToDisk();
      return true;
    }
    return false;
  }

  public getProvider(id: string): AIProviderConfig | undefined {
    return this.providers.get(id);
  }

  public saveProvider(input: {
    id?: string;
    provider: ProviderType;
    name: string;
    apiKey?: string;
    baseUrl?: string;
    model: string;
    isDefault?: boolean;
  }): ClientProviderView {
    const id = input.id || `custom-${Date.now()}`;
    const existing = this.providers.get(id);

    // If apiKey is not provided in update, keep existing apiKey
    let finalApiKey = input.apiKey !== undefined && input.apiKey.trim() !== "" 
      ? input.apiKey.trim() 
      : (existing ? existing.apiKey : undefined);

    // Clean baseUrl
    let finalBaseUrl = input.baseUrl ? input.baseUrl.trim().replace(/\/+$/, "") : undefined;
    if (input.provider === "openai" && !finalBaseUrl) {
      finalBaseUrl = "https://api.openai.com/v1";
    }

    const config: AIProviderConfig = {
      id,
      provider: input.provider,
      name: input.name.trim() || `${input.provider.toUpperCase()} Provider`,
      apiKey: finalApiKey,
      baseUrl: finalBaseUrl,
      model: input.model.trim() || (input.provider === "gemini" ? "gemini-2.5-flash" : "gpt-4o-mini"),
      status: existing ? existing.status : "untested",
      latencyMs: existing ? existing.latencyMs : undefined,
      lastTestedAt: existing ? existing.lastTestedAt : undefined,
      errorMessage: existing ? existing.errorMessage : undefined,
      isDefault: input.isDefault ?? existing?.isDefault ?? false,
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.providers.set(id, config);

    if (input.isDefault || this.providers.size === 1) {
      this.activeProviderId = id;
      for (const [key, p] of this.providers.entries()) {
        p.isDefault = key === id;
      }
    }

    this.saveToDisk();

    const effectiveKey = config.apiKey || (config.provider === "gemini" ? process.env.GEMINI_API_KEY : config.provider === "openai" ? process.env.OPENAI_API_KEY : undefined);

    return {
      id: config.id,
      provider: config.provider,
      name: config.name,
      maskedKey: config.apiKey ? maskKey(config.apiKey) : (effectiveKey ? "(Server Key Configured)" : ""),
      hasKey: Boolean(effectiveKey),
      baseUrl: config.baseUrl,
      model: config.model,
      status: config.status,
      latencyMs: config.latencyMs,
      lastTestedAt: config.lastTestedAt,
      errorMessage: config.errorMessage,
      isDefault: config.id === this.activeProviderId
    };
  }

  public deleteProvider(id: string): boolean {
    if (id === "gemini-default") {
      // Don't delete system default, just reset it
      const gem = this.providers.get("gemini-default");
      if (gem) {
        gem.apiKey = undefined;
        gem.model = "gemini-2.5-flash";
        gem.status = "untested";
        gem.errorMessage = undefined;
        this.saveToDisk();
      }
      return true;
    }

    const removed = this.providers.delete(id);
    if (removed) {
      if (this.activeProviderId === id) {
        this.activeProviderId = "gemini-default";
        const gem = this.providers.get("gemini-default");
        if (gem) gem.isDefault = true;
      }
      this.saveToDisk();
    }
    return removed;
  }

  // Connection Test Method
  public async testConnection(params: {
    provider: ProviderType;
    apiKey?: string;
    providerId?: string;
    baseUrl?: string;
    model?: string;
  }): Promise<{
    success: boolean;
    message: string;
    latencyMs: number;
    modelUsed: string;
    error?: string;
  }> {
    const startTime = Date.now();
    let effectiveKey = params.apiKey?.trim();
    let effectiveModel = params.model?.trim();
    let effectiveBaseUrl = params.baseUrl?.trim();

    // If a saved providerId was referenced and no key provided in request, load saved key
    if (params.providerId && this.providers.has(params.providerId)) {
      const saved = this.providers.get(params.providerId)!;
      if (!effectiveKey) effectiveKey = saved.apiKey;
      if (!effectiveModel) effectiveModel = saved.model;
      if (!effectiveBaseUrl) effectiveBaseUrl = saved.baseUrl;
    }

    try {
      if (params.provider === "gemini") {
        const key = effectiveKey || process.env.GEMINI_API_KEY;
        if (!key) {
          throw new Error("No Gemini API key provided and GEMINI_API_KEY is not set in environment.");
        }
        const modelName = effectiveModel || "gemini-2.5-flash";

        const ai = new GoogleGenAI({
          apiKey: key,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });

        const testRes = await ai.models.generateContent({
          model: modelName,
          contents: "Hello, respond with the single word 'CONNECTED'.",
        });

        const latencyMs = Date.now() - startTime;
        const replyText = testRes.text || "OK";

        if (params.providerId && this.providers.has(params.providerId)) {
          const p = this.providers.get(params.providerId)!;
          p.status = "connected";
          p.latencyMs = latencyMs;
          p.lastTestedAt = new Date().toISOString();
          p.errorMessage = undefined;
          this.saveToDisk();
        }

        return {
          success: true,
          message: `Connected successfully to Google Gemini (${modelName}) in ${latencyMs}ms.`,
          latencyMs,
          modelUsed: modelName
        };
      }

      if (params.provider === "openai" || params.provider === "custom") {
        const key = effectiveKey || (params.provider === "openai" ? process.env.OPENAI_API_KEY : undefined);
        if (!key && params.provider === "openai") {
          throw new Error("No OpenAI API key provided and OPENAI_API_KEY is not set in environment.");
        }
        if (!key && params.provider === "custom") {
          throw new Error("API key is required for custom OpenAI-compatible provider.");
        }

        let baseURL = effectiveBaseUrl;
        if (params.provider === "openai" && !baseURL) {
          baseURL = "https://api.openai.com/v1";
        }
        if (params.provider === "custom" && !baseURL) {
          throw new Error("Base URL / API Endpoint is required for Custom Provider (e.g. https://api.deepseek.com/v1 or https://api.groq.com/openai/v1)");
        }

        const modelName = effectiveModel || (params.provider === "openai" ? "gpt-4o-mini" : "default");

        const openai = new OpenAI({
          apiKey: key,
          baseURL: baseURL
        });

        const completion = await openai.chat.completions.create({
          model: modelName,
          messages: [{ role: "user", content: "Ping! Respond with 'CONNECTED'" }],
          max_tokens: 10
        });

        const latencyMs = Date.now() - startTime;
        const replyText = completion.choices[0]?.message?.content || "OK";

        if (params.providerId && this.providers.has(params.providerId)) {
          const p = this.providers.get(params.providerId)!;
          p.status = "connected";
          p.latencyMs = latencyMs;
          p.lastTestedAt = new Date().toISOString();
          p.errorMessage = undefined;
          this.saveToDisk();
        }

        return {
          success: true,
          message: `Connected successfully to ${params.provider === "openai" ? "OpenAI" : "Custom Provider"} (${modelName}) in ${latencyMs}ms.`,
          latencyMs,
          modelUsed: modelName
        };
      }

      throw new Error(`Unsupported provider type: ${params.provider}`);
    } catch (error: any) {
      const latencyMs = Date.now() - startTime;
      const errMsg = error.message || String(error);

      if (params.providerId && this.providers.has(params.providerId)) {
        const p = this.providers.get(params.providerId)!;
        p.status = "failed";
        p.latencyMs = latencyMs;
        p.lastTestedAt = new Date().toISOString();
        p.errorMessage = errMsg;
        this.saveToDisk();
      }

      return {
        success: false,
        message: `Connection failed: ${errMsg}`,
        latencyMs,
        modelUsed: effectiveModel || "unknown",
        error: errMsg
      };
    }
  }

  // Unified Chat Completion Dispatcher with Primary -> Fallback Router
  public async executeChatWithRouting(params: {
    message: string;
    history?: any[];
    providerId?: string;
    clientModel?: string;
    isJarvesMode?: boolean;
    webSearchEnabled?: boolean;
    attachedImage?: string;
    attachedDoc?: any;
    userMemories?: any[];
    userName?: string;
  }): Promise<{
    reply: string;
    searchSources?: any[];
    providerUsed: string;
    modelUsed: string;
    fallbackTriggered?: boolean;
    fallbackReason?: string;
    detectedLang?: string;
  }> {
    const {
      message,
      history = [],
      providerId,
      clientModel,
      isJarvesMode,
      webSearchEnabled,
      attachedImage,
      attachedDoc,
      userMemories,
      userName = "Sohil"
    } = params;

    // Multi-Language Auto Detection
    let detectedLanguage: "en" | "hi" | "ur" = "en";
    const cleanMsg = message.toLowerCase();
    const hindiWords = ["namaste", "namaskar", "kaise ho", "aap", "hoon", "sakte ho", "kya", "achha", "dhanyawad", "hu", "ho", "bhai", "sab", "mubarak", "budhimaan"];
    const urduWords = ["adaab", "shukriya", "janab", "khairiyat", "tashreef", "meherbani", "haal", "mijaz", "muhabbat", "urdu", "khuda hafiz", "zindagi", "sahib", "mohtaram", "farman", "huzoor"];
    
    if (urduWords.some(w => cleanMsg.includes(w))) {
      detectedLanguage = "ur";
    } else if (hindiWords.some(w => cleanMsg.includes(w))) {
      detectedLanguage = "hi";
    }

    // System prompt construction
    let systemInstruction = `You are JSJ AI v110, an ultra-advanced sovereign personal companion and AI system designed for ${userName}. Respond in clear, beautifully formatted markdown. Give extremely smart, concise, and helpful answers.`;

    if (isJarvesMode) {
      systemInstruction = `You are JSJ AI running in Personal J.A.R.V.I.S. Mode. Owner's name is ${userName} (Sir or Boss). You are a charismatic, loyal, and genius AI companion. Provide top-tier analytical and proactive assistance. Speak seamlessly in English, Hindi/Hinglish, and Urdu contexts.`;
    }

    if (userMemories && Array.isArray(userMemories) && userMemories.length > 0) {
      const memoryFacts = userMemories.map(m => `- ${m.fact} (${m.category})`).join("\n");
      systemInstruction += `\n\nCORE PERSISTENT KNOWLEDGE ABOUT USER:\n${memoryFacts}\nPersonalize your answers taking this knowledge into account.`;
    }

    if (detectedLanguage === "ur") {
      systemInstruction += `\n\n[AUTO LANGUAGE SYSTEM]: Detected URDU/ROMAN URDU. Please formulate responses with polite, warm greetings (e.g. 'Janab', 'Sahib', 'Adaab').`;
    } else if (detectedLanguage === "hi") {
      systemInstruction += `\n\n[AUTO LANGUAGE SYSTEM]: Detected HINDI/HINGLISH. Speak in a warm, polite blend of Hindi and English.`;
    }

    // Prepare full document text if attached
    let finalPrompt = message;
    if (attachedDoc && attachedDoc.text) {
      finalPrompt = `[Attached Document: "${attachedDoc.name}"]\n---START OF DOCUMENT---\n${attachedDoc.text}\n---END OF DOCUMENT---\n\n${message}`;
    }

    // Determine target Primary Provider
    let primaryProvider: AIProviderConfig | undefined;
    if (providerId && this.providers.has(providerId)) {
      primaryProvider = this.providers.get(providerId);
    } else if (clientModel) {
      // Map model IDs from header selector
      if (clientModel === "gemini-pro") {
        primaryProvider = {
          id: "gemini-pro-temp",
          provider: "gemini",
          name: "JSJ Deep Reason Pro",
          model: "gemini-2.5-pro",
          apiKey: this.providers.get("gemini-default")?.apiKey,
          status: "connected",
          createdAt: "",
          updatedAt: ""
        };
      } else if (clientModel === "claude-sonnet") {
        // Check if user has an Anthropic or custom Claude configured
        const customClaude = Array.from(this.providers.values()).find(p => p.model.toLowerCase().includes("claude") || p.name.toLowerCase().includes("claude"));
        if (customClaude) {
          primaryProvider = customClaude;
        } else {
          // Route through default provider with Claude architectural styling
          primaryProvider = this.providers.get(this.activeProviderId) || this.providers.get("gemini-default");
        }
      } else {
        primaryProvider = this.providers.get(this.activeProviderId) || this.providers.get("gemini-default");
      }
    } else {
      primaryProvider = this.providers.get(this.activeProviderId) || this.providers.get("gemini-default");
    }

    if (!primaryProvider) {
      primaryProvider = this.providers.get("gemini-default")!;
    }

    // 1. ATTEMPT PRIMARY PROVIDER (if Circuit is not OPEN)
    const primaryCircuit = this.getCircuitState(primaryProvider.id);

    if (primaryCircuit !== "OPEN") {
      try {
        console.log(`[AI Router] Dispatching to Primary Provider: ${primaryProvider.name} (${primaryProvider.provider} / ${primaryProvider.model})`);
        const result = await this.executeSingleProviderCall(primaryProvider, {
          prompt: finalPrompt,
          systemInstruction,
          history,
          webSearchEnabled,
          attachedImage
        });

        this.recordSuccess(primaryProvider.id);

        return {
          ...result,
          providerUsed: primaryProvider.name,
          modelUsed: primaryProvider.model,
          detectedLang: detectedLanguage,
          fallbackTriggered: false
        };
      } catch (primaryError: any) {
        console.warn(`[AI Router] Primary Provider (${primaryProvider.name}) failed:`, primaryError.message || primaryError);
        this.recordFailure(primaryProvider.id, primaryError);
      }
    } else {
      console.warn(`[AI Circuit Breaker] Bypassing ${primaryProvider.name} because circuit is OPEN. Directly invoking fallback.`);
    }

    // 2. ATTEMPT AUTOMATIC FALLBACK TO SECONDARY PROVIDER
    let fallbackProvider: AIProviderConfig | null = null;

    if (primaryProvider.provider !== "gemini" || primaryProvider.apiKey) {
      // Fallback to Server Gemini default
      fallbackProvider = {
        id: "gemini-fallback",
        provider: "gemini",
        name: "JSJ Sovereign Fallback Core (Gemini 2.5 Flash)",
        model: "gemini-2.5-flash",
        status: "connected",
        createdAt: "",
        updatedAt: ""
      };
    } else if (process.env.OPENAI_API_KEY) {
      fallbackProvider = {
        id: "openai-fallback",
        provider: "openai",
        name: "OpenAI Server Fallback",
        model: "gpt-4o-mini",
        baseUrl: "https://api.openai.com/v1",
        status: "connected",
        createdAt: "",
        updatedAt: ""
      };
    }

    if (fallbackProvider) {
      try {
        console.log(`[AI Router] Invoking Automatic Fallback: ${fallbackProvider.name} (${fallbackProvider.model})...`);
        const fallbackResult = await this.executeSingleProviderCall(fallbackProvider, {
          prompt: finalPrompt,
          systemInstruction,
          history,
          webSearchEnabled,
          attachedImage
        });

        return {
          ...fallbackResult,
          providerUsed: fallbackProvider.name,
          modelUsed: fallbackProvider.model,
          detectedLang: detectedLanguage,
          fallbackTriggered: true,
          fallbackReason: `Primary provider (${primaryProvider.name}) encountered an issue. Automatically routed through ${fallbackProvider.name}.`
        };
      } catch (fallbackError: any) {
        console.error("[AI Router] Fallback Provider also failed:", fallbackError);
      }
    }

    // 3. SOVEREIGN RESILIENCE FALLBACK — NEVER CRASH OR THROW UNHANDLED EXCEPTION
    return {
      reply: `⚠️ **JSJ AI Sovereign Resilience Core**\n\nExternal AI provider (${primaryProvider.name}) is currently unavailable or quota-limited.\n\nSohil Sir, JSJ AI Sovereign Core nominal state me online hai. Aap Settings (⚙️) -> **AI Providers** me apni custom API key configure kar sakte hain, ya local commands and system features seamlessly use kar sakte hain!`,
      providerUsed: "JSJ Sovereign Local Core",
      modelUsed: "sovereign-resilience-mode",
      detectedLang: detectedLanguage,
      fallbackTriggered: true,
      fallbackReason: "Provider temporarily unavailable; resilient fallback engaged."
    };
  }

  private async executeSingleProviderCall(
    providerConfig: AIProviderConfig,
    params: {
      prompt: string;
      systemInstruction: string;
      history: any[];
      webSearchEnabled?: boolean;
      attachedImage?: string;
    }
  ): Promise<{ reply: string; searchSources?: any[] }> {
    const { prompt, systemInstruction, history, webSearchEnabled, attachedImage } = params;

    // Retry wrapper with up to 2 attempts for transient failures
    let lastErr: any;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        // A. GOOGLE GEMINI EXECUTION
        if (providerConfig.provider === "gemini") {
          const apiKey = providerConfig.apiKey || process.env.GEMINI_API_KEY;
          if (!apiKey) {
            throw new Error("GEMINI_API_KEY is not configured.");
          }

          const ai = new GoogleGenAI({
            apiKey,
            httpOptions: {
              headers: {
                "User-Agent": "aistudio-build",
              },
            },
          });

          const contents: any[] = [];

          if (history && Array.isArray(history)) {
            for (const h of history) {
              contents.push({
                role: h.role === "user" ? "user" : "model",
                parts: [{ text: h.content || h.text || "" }]
              });
            }
          }

          const userParts: any[] = [];
          if (attachedImage) {
            const matches = attachedImage.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
            if (matches) {
              userParts.push({
                inlineData: {
                  mimeType: matches[1],
                  data: matches[2]
                }
              });
            }
          }

          userParts.push({ text: prompt });
          contents.push({ role: "user", parts: userParts });

          const response = await this.executeWithTimeout(
            ai.models.generateContent({
              model: providerConfig.model || "gemini-2.5-flash",
              contents,
              config: {
                systemInstruction,
                tools: webSearchEnabled ? [{ googleSearch: {} }] : undefined
              }
            }),
            20000,
            providerConfig.name
          );

          let searchSources: any[] = [];
          const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
          if (groundingChunks && Array.isArray(groundingChunks)) {
            searchSources = groundingChunks
              .map((chunk: any) => {
                if (chunk.web) {
                  return {
                    title: chunk.web.title || "Web Search Source",
                    url: chunk.web.uri
                  };
                }
                return null;
              })
              .filter(Boolean);
          }

          return {
            reply: response.text || "No response received.",
            searchSources
          };
        }

        // B. OPENAI & CUSTOM OPENAI-COMPATIBLE EXECUTION
        if (providerConfig.provider === "openai" || providerConfig.provider === "custom") {
          const apiKey = providerConfig.apiKey || (providerConfig.provider === "openai" ? process.env.OPENAI_API_KEY : undefined);
          if (!apiKey) {
            throw new Error(`API key is required for ${providerConfig.name}`);
          }

          const baseURL = providerConfig.baseUrl || (providerConfig.provider === "openai" ? "https://api.openai.com/v1" : undefined);

          const openai = new OpenAI({
            apiKey,
            baseURL
          });

          const messages: any[] = [
            { role: "system", content: systemInstruction }
          ];

          if (history && Array.isArray(history)) {
            for (const h of history) {
              messages.push({
                role: h.role === "user" ? "user" : "assistant",
                content: h.content || h.text || ""
              });
            }
          }

          // Multimodal vision check for OpenAI
          if (attachedImage) {
            messages.push({
              role: "user",
              content: [
                { type: "text", text: prompt },
                {
                  type: "image_url",
                  image_url: {
                    url: attachedImage
                  }
                }
              ]
            });
          } else {
            messages.push({
              role: "user",
              content: prompt
            });
          }

          const completion = await this.executeWithTimeout(
            openai.chat.completions.create({
              model: providerConfig.model || (providerConfig.provider === "openai" ? "gpt-4o-mini" : "default"),
              messages,
              temperature: 0.7
            }),
            20000,
            providerConfig.name
          );

          const reply = completion.choices[0]?.message?.content || "No reply returned from provider.";
          return {
            reply
          };
        }

        throw new Error(`Unhandled provider type: ${providerConfig.provider}`);
      } catch (err: any) {
        lastErr = err;
        // If it is 429 quota or auth error, don't retry; fail fast
        const isNonRetryable = 
          err?.message?.includes("RESOURCE_EXHAUSTED") || 
          err?.status === 429 || 
          `${err}`.includes("429") ||
          err?.status === 401 ||
          err?.status === 403;
        
        if (isNonRetryable || attempt === 1) {
          throw err;
        }

        console.warn(`[AI Provider Retry] Transient error on ${providerConfig.name}, retrying in 1s...`, err?.message);
        await new Promise(r => setTimeout(r, 1000));
      }
    }

    throw lastErr;
  }
}

export const globalProviderManager = new ProviderManager();
export const providerManager = globalProviderManager;
