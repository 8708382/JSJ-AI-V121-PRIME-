import { AITaskType, AIProviderMetadata, AIModelInfo } from "./types";
import { eventBus } from "./EventBus";
import { securityCore } from "./SecurityCore";
import { recoveryManager } from "./RecoveryManager";

export class IntelligenceRouter {
  private static instance: IntelligenceRouter;
  private activeProvider: string = "gemini";
  private activeModel: string = "gemini-2.5-flash";
  private providers: AIProviderMetadata[] = [];

  private constructor() {
    this.initDefaultProviders();
  }

  public static getInstance(): IntelligenceRouter {
    if (!IntelligenceRouter.instance) {
      IntelligenceRouter.instance = new IntelligenceRouter();
    }
    return IntelligenceRouter.instance;
  }

  private initDefaultProviders() {
    this.providers = [
      {
        id: "gemini",
        provider: "gemini",
        name: "Google Gemini",
        model: "gemini-2.5-flash",
        status: "connected",
        supportedTasks: ["CHAT", "CODE", "REASONING", "IMAGE", "VISION", "FAST"],
        isDefault: true
      },
      {
        id: "openai",
        provider: "openai",
        name: "OpenAI GPT-4o",
        model: "gpt-4o-mini",
        status: "untested",
        supportedTasks: ["CHAT", "CODE", "REASONING", "FAST"],
        isDefault: false
      },
      {
        id: "deepseek",
        provider: "deepseek",
        name: "DeepSeek AI",
        model: "deepseek-chat",
        status: "untested",
        supportedTasks: ["CHAT", "CODE", "REASONING"],
        isDefault: false
      },
      {
        id: "anthropic",
        provider: "anthropic",
        name: "Anthropic Claude",
        model: "claude-3-5-sonnet",
        status: "untested",
        supportedTasks: ["CHAT", "CODE", "REASONING"],
        isDefault: false
      }
    ];
  }

  /**
   * Intelligently detects the required task archetype from user prompt
   */
  public detectTaskType(prompt: string, hasImageAttachment: boolean = false): AITaskType {
    if (hasImageAttachment) return "VISION";

    const lower = prompt.toLowerCase();

    // Image Generation Task
    if (
      lower.startsWith("generate image") ||
      lower.startsWith("make an image") ||
      lower.startsWith("draw") ||
      lower.startsWith("create image") ||
      lower.includes("image banao") ||
      lower.includes("photo banao")
    ) {
      return "IMAGE";
    }

    // Reasoning Task
    if (
      lower.includes("think step by step") ||
      lower.includes("solve this logic") ||
      lower.includes("math problem") ||
      lower.includes("proof") ||
      lower.includes("deep reasoning") ||
      lower.includes("tarak") ||
      lower.includes("logic puzzle")
    ) {
      return "REASONING";
    }

    // Code Task
    if (
      lower.includes("code") ||
      lower.includes("function") ||
      lower.includes("component") ||
      lower.includes("typescript") ||
      lower.includes("javascript") ||
      lower.includes("python") ||
      lower.includes("html") ||
      lower.includes("css") ||
      lower.includes("bug") ||
      lower.includes("refactor") ||
      lower.includes("api endpoint")
    ) {
      return "CODE";
    }

    // Fast Low-Latency Query
    if (
      prompt.length < 25 &&
      (lower.includes("time") || lower.includes("date") || lower.includes("weather") || lower.includes("hi") || lower.includes("hello") || lower.includes("namaste"))
    ) {
      return "FAST";
    }

    // Default conversational chat
    return "CHAT";
  }

  /**
   * Dispatches chat request to unified backend AI Router with automated fallback
   */
  public async chat(params: {
    message: string;
    model?: string;
    provider?: string;
    taskType?: AITaskType;
    attachedImage?: string;
    webSearchEnabled?: boolean;
    stream?: boolean;
    onChunk?: (chunk: string) => void;
  }): Promise<{ reply: string; provider: string; model: string; latencyMs: number; taskType: AITaskType }> {
    const requestId = securityCore.generateRequestId();
    const taskType = params.taskType || this.detectTaskType(params.message, Boolean(params.attachedImage));
    const targetProvider = params.provider || this.activeProvider;
    const targetModel = params.model || this.activeModel;

    eventBus.emit("CHAT_STARTED", { requestId, taskType, provider: targetProvider, model: targetModel });

    const t0 = performance.now();

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId,
          message: params.message,
          provider: targetProvider,
          model: targetModel,
          taskType,
          attachedImage: params.attachedImage,
          webSearchEnabled: params.webSearchEnabled
        })
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || `Server returned HTTP ${res.status}`);
      }

      const data = await res.json();
      const latencyMs = Math.round(performance.now() - t0);
      const safeReply = securityCore.validateOutput(data.reply || data.text || "No text generated.");

      eventBus.emit("CHAT_COMPLETED", { requestId, latencyMs, provider: data.provider || targetProvider });

      return {
        reply: safeReply,
        provider: data.provider || targetProvider,
        model: data.model || targetModel,
        latencyMs,
        taskType
      };
    } catch (primaryErr: any) {
      console.warn(`[IntelligenceRouter] Primary provider (${targetProvider}) error:`, primaryErr);

      // Automated Fallback Sequence
      const fallbackList = ["gemini", "openai", "deepseek"].filter(p => p !== targetProvider);
      const recovery = recoveryManager.handleAIFailure(targetProvider, primaryErr, fallbackList);

      if (recovery.fallbackProvider) {
        try {
          console.log(`[IntelligenceRouter] Attempting fallback to ${recovery.fallbackProvider}...`);
          const fbRes = await fetch("/api/ai/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              requestId,
              message: params.message,
              provider: recovery.fallbackProvider,
              taskType,
              attachedImage: params.attachedImage
            })
          });

          if (fbRes.ok) {
            const fbData = await fbRes.json();
            const latencyMs = Math.round(performance.now() - t0);
            return {
              reply: securityCore.validateOutput(fbData.reply || fbData.text),
              provider: fbData.provider || recovery.fallbackProvider,
              model: fbData.model || "fallback-model",
              latencyMs,
              taskType
            };
          }
        } catch (fbErr) {
          console.warn("[IntelligenceRouter] Secondary fallback also failed:", fbErr);
        }
      }

      // Offline Resilience Fallback
      const latencyMs = Math.round(performance.now() - t0);
      const offlineReply = this.generateOfflineHeuristicReply(params.message);
      return {
        reply: offlineReply,
        provider: "offline-resilience-core",
        model: "v111-heuristic",
        latencyMs,
        taskType
      };
    }
  }

  private generateOfflineHeuristicReply(prompt: string): string {
    const lower = prompt.toLowerCase();
    if (lower.includes("time") || lower.includes("samay")) {
      return `Abhi samay hai: ${new Date().toLocaleTimeString()} (${new Date().toLocaleDateString()}). [Offline Response]`;
    }
    if (lower.includes("calculator") || lower.includes("+") || lower.includes("-") || lower.includes("*") || lower.includes("/")) {
      try {
        const sanitized = prompt.replace(/[^0-9+\-*/().]/g, "");
        if (sanitized) {
          // eslint-disable-next-line no-eval
          const val = Function(`'use strict'; return (${sanitized})`)();
          return `Calculation result: ${sanitized} = ${val} [Offline Calculator]`;
        }
      } catch {}
    }

    return `Sohil Sir, JSJ AI V111 offline resilience core active hai. Internet connection check karein ya Settings me custom API key configure karein. Sabhi offline tools, device controls aur memory access active hain.`;
  }

  public getProviders(): AIProviderMetadata[] {
    return [...this.providers];
  }

  public getActiveProviderId(): string {
    return this.activeProvider;
  }

  public registerProvider(config: {
    name: string;
    endpoint?: string;
    apiKey?: string;
    model: string;
    enabled?: boolean;
  }): AIProviderMetadata {
    const id = `provider_${Date.now()}`;
    const newProv: AIProviderMetadata = {
      id,
      provider: "custom",
      name: config.name,
      model: config.model,
      baseUrl: config.endpoint,
      status: "untested",
      supportedTasks: ["CHAT", "CODE", "REASONING"],
      isDefault: false
    };

    this.providers.push(newProv);
    eventBus.emit("MODEL_CHANGED", { providerId: id, model: config.model });
    return newProv;
  }

  public async testConnection(providerId: string): Promise<{ ok: boolean; message: string; latency?: number }> {
    const p = this.providers.find(prov => prov.id === providerId);
    if (!p) {
      return { ok: false, message: `Provider ${providerId} not found` };
    }

    const t0 = performance.now();
    try {
      const res = await fetch("/api/ai/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: p.provider,
          model: p.model,
          baseUrl: p.baseUrl
        })
      });

      const latency = Math.round(performance.now() - t0);
      const data = await res.json();

      if (data.success && data.status === "connected") {
        p.status = "connected";
        p.latencyMs = latency;
        return { ok: true, message: `Connected to ${p.name} successfully`, latency };
      } else {
        p.status = "failed";
        return { ok: false, message: data.message || "Provider test failed", latency };
      }
    } catch (err: any) {
      p.status = "failed";
      return { ok: false, message: err?.message || "Connection network error" };
    }
  }

  public setActiveProvider(providerId: string, model?: string): void {
    this.activeProvider = providerId;
    if (model) this.activeModel = model;
    eventBus.emit("MODEL_CHANGED", { providerId, model: this.activeModel });
  }

  public getActiveConfig(): { provider: string; model: string } {
    return { provider: this.activeProvider, model: this.activeModel };
  }
}

export const intelligenceRouter = IntelligenceRouter.getInstance();
