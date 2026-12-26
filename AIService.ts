/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI - CENTRAL V110 AI CORE SERVICE
 * 
 * Central communication layer for the entire application:
 * 
 * Chat Bot ─────────┐
 * Voice Assistant ──┼
 * Image Generator ──┼──→ V110 AI CORE ──→ AI Provider Router
 * Memory Engine ────┤                         │
 * Agents ───────────┘                         ├── Google Gemini
 *                                             ├── OpenAI
 *                                             └── Custom API Keys (DeepSeek/Groq/Ollama)
 */

export type AIMode = 
  | "chat" 
  | "voice" 
  | "image-prompt" 
  | "image-generate"
  | "image-edit"
  | "agent" 
  | "memory" 
  | "summary" 
  | "translate" 
  | "code";

export type AIIntent = "IMAGE_GENERATE" | "IMAGE_EDIT" | "CHAT";

/**
 * Intelligent Intent Detector for JSJ AI v110
 * Detects whether the user wants to generate an image, edit an existing image, or standard chat.
 */
export function detectIntent(message: string, hasImage: boolean = false): AIIntent {
  if (!message) return "CHAT";
  const text = message.toLowerCase().trim();

  const editWords = [
    "hd karo",
    "enhance",
    "upscale",
    "background remove",
    "remove background",
    "bg remove",
    "background change",
    "change background",
    "edit karo",
    "anime bnao",
    "cartoon bnao",
    "make it hd",
    "crop",
    "clean background",
    "filter lagao",
    "isme",
    "is me",
    "add kro",
    "add karo",
    "add kar do",
    "remove kro",
    "remove karo",
    "change kro",
    "change karo",
    "edit image",
    "edit photo",
    "modify",
    "replace"
  ];

  const imageWords = [
    "photo bnao",
    "photo banao",
    "photo banaye",
    "photo banado",
    "image bnao",
    "image banao",
    "picture bnao",
    "picture banao",
    "tasveer bnao",
    "tasveer banao",
    "generate image",
    "generate photo",
    "create image",
    "create photo",
    "draw",
    "make a picture",
    "make an image",
    "make a photo",
    "logo bnao",
    "logo banao",
    "thumbnail bnao",
    "thumbnail banao",
    "photo generate",
    "image generate",
    "photo generator",
    "image generator",
    "generator kro",
    "generator karo",
    "generate kro",
    "generate karo",
    "draw a",
    "draw an",
    "paint a",
    "design a logo",
    "create artwork",
    "generate artwork",
    "sher ki photo",
    "hathi ka photo",
    "wallpaper bnao"
  ];

  // If an image is uploaded and user is asking to edit / enhance / change background
  if (hasImage && editWords.some(word => text.includes(word))) {
    return "IMAGE_EDIT";
  }

  // If user requests to generate an image or draws
  if (imageWords.some(word => text.includes(word))) {
    return "IMAGE_GENERATE";
  }

  // Regex patterns for Hindi/Hinglish and English image requests
  const imageRegex = /^(create|generate|draw|paint|make)\s+(an?\s+)?(image|photo|picture|artwork|logo|thumbnail|illustration|drawing|portrait)/i;
  const hindiImageRegex = /(bnao|banao|banado|bna do|bana do|chahiye|generate karo|generate kro|generator kro|generator karo|generator)$/i;

  if (imageRegex.test(text)) {
    return "IMAGE_GENERATE";
  }

  if (hindiImageRegex.test(text) && (text.includes("photo") || text.includes("image") || text.includes("pic") || text.includes("tasveer") || text.includes("drawing") || text.includes("logo") || text.includes("generator"))) {
    return "IMAGE_GENERATE";
  }

  if (text.includes("generator kro") || text.includes("generator karo") || text.includes("generate kro")) {
    return "IMAGE_GENERATE";
  }

  return "CHAT";
}

/**
 * Strips command prefixes/suffixes from prompt to give the cleanest subject for AI Image Generation
 */
export function cleanImagePrompt(message: string): string {
  let cleaned = message.trim();

  // Strip Hindi / Hinglish phrases
  cleaned = cleaned
    .replace(/(ki\s+photo\s+(bnao|banao|banado|chahiye|generate\s+karo|generate\s+kro|generator\s+kro|generator\s+karo|generator))/gi, "")
    .replace(/(ka\s+photo\s+(bnao|banao|banado|chahiye|generate\s+karo|generate\s+kro|generator\s+kro|generator\s+karo|generator))/gi, "")
    .replace(/(ki\s+image\s+(bnao|banao|banado|chahiye|generate\s+karo|generate\s+kro|generator\s+kro|generator\s+karo|generator))/gi, "")
    .replace(/(ka\s+image\s+(bnao|banao|banado|chahiye|generate\s+karo|generate\s+kro|generator\s+kro|generator\s+karo|generator))/gi, "")
    .replace(/(ki\s+tasveer\s+(bnao|banao|banado|chahiye))/gi, "")
    .replace(/(photo\s+(bnao|banao|banado|generate\s+karo|generate\s+kro|generator\s+kro|generator\s+karo|generator))/gi, "")
    .replace(/(image\s+(bnao|banao|banado|generate\s+karo|generate\s+kro|generator\s+kro|generator\s+karo|generator))/gi, "")
    .replace(/(picture\s+(bnao|banao|banado))/gi, "")
    .replace(/(logo\s+(bnao|banao|banado))/gi, "")
    .replace(/(thumbnail\s+(bnao|banao|banado))/gi, "")
    .replace(/(generator\s+kro|generator\s+karo|generate\s+kro|generate\s+karo)/gi, "");

  // Strip English prefixes
  cleaned = cleaned
    .replace(/^(please\s+)?(create|generate|draw|make|paint|design)\s+(an?\s+)?(image|photo|picture|artwork|logo|thumbnail|drawing|illustration)\s+(of\s+)?/i, "")
    .replace(/^(image\s+of|photo\s+of|picture\s+of)\s+/i, "");

  cleaned = cleaned.trim();
  return cleaned || message;
}

/**
 * Generate Image directly via V110 AI Image Engine
 */
export async function generateImageV110(
  prompt: string, 
  options: { size?: string; style?: string; customApiKey?: string } = {}
): Promise<{ success: boolean; imageUrl: string; originalPrompt: string; source?: string; error?: string }> {
  try {
    const cleanPrompt = cleanImagePrompt(prompt);
    const response = await fetch("/api/generate-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(options.customApiKey ? { "x-gemini-api-key": options.customApiKey } : {})
      },
      body: JSON.stringify({
        prompt: cleanPrompt,
        size: options.size || "1024x1024",
        style: options.style || "Realistic"
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || `Image generation returned status ${response.status}`);
    }

    const data = await response.json();
    console.log("IMAGE API RESULT:", data);

    // Support various backend image response formats
    const imageUrl = data.imageUrl || data.image || data.url || data.data?.imageUrl || "";

    if (!imageUrl) {
      throw new Error("No image URL returned from API");
    }

    return {
      success: true,
      imageUrl: imageUrl,
      originalPrompt: cleanPrompt,
      source: data.source
    };
  } catch (error: any) {
    console.error("[generateImageV110] Error:", error);
    return {
      success: false,
      imageUrl: "",
      originalPrompt: prompt,
      error: error.message || "Failed to generate image"
    };
  }
}

/**
 * Edit / Transform Image directly via V110 AI Vision Studio Engine & /api/edit-image
 */
export async function editImageV110(
  image: string,
  prompt: string,
  feature: "edit" | "enhance" | "remove-bg" | "avatar" | string = "edit"
): Promise<{ success: boolean; imageUrl: string; prompt?: string; error?: string }> {
  try {
    const API_BASE = typeof window !== "undefined" ? window.location.origin : "";
    let response = await fetch(`${API_BASE}/api/edit-image`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        imageUrl: image,
        image,
        prompt
      })
    });

    // If 404 or fails, try /api/vision-studio
    if (!response.ok) {
      response = await fetch(`${API_BASE}/api/vision-studio`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image,
          prompt,
          feature
        })
      });
    }

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const imageUrl = data.imageUrl || data.image || data.url || data.data?.imageUrl;

    if (!data.success || !imageUrl) {
      throw new Error(data.error || "Image edit failed");
    }

    return {
      success: true,
      imageUrl: imageUrl,
      prompt: data.prompt || prompt
    };
  } catch (error: any) {
    console.error("IMAGE EDIT ERROR:", error);
    return {
      success: false,
      imageUrl: image,
      error: error.message || "Failed to edit image"
    };
  }
}

export interface V110RequestOptions {
  mode?: AIMode;
  provider?: string; // "auto" | "gemini" | "openai" | "custom" | custom_provider_id
  model?: string;
  conversationId?: string;
  history?: Array<{ role: "user" | "model" | "assistant" | string; content?: string; text?: string }>;
  isJarvesMode?: boolean;
  webSearch?: boolean;
  webSearchEnabled?: boolean;
  attachedImage?: string;
  attachedDoc?: { name: string; text: string };
  userMemories?: Array<{ fact: string; category: string }>;
  userName?: string;
  language?: "en" | "hi" | "ur";
  customApiKey?: string;
  style?: string;
  temperature?: number;
  meshEnabled?: boolean;
  deviceId?: string;
  deviceType?: "android" | "web" | "desktop";
  [key: string]: any;
}

export interface V110Response {
  success: boolean;
  reply: string;
  response?: string;
  id?: string;
  content?: string;
  type?: string;
  routeUsed?: string;
  targetDevice?: string;
  checkpointId?: string;
  context?: any;
  offlineQueued?: boolean;
  task?: {
    id: string;
    status: string;
    progress: number;
    title?: string;
  };
  actions?: Array<{
    id: string;
    goal?: string;
    action?: string;
    reason?: string;
    expectedResult?: string;
    risk?: string;
    isReversible?: boolean;
    status?: string;
    parameters?: Record<string, any>;
    initiatingAgent?: string;
  }>;
  copilotPlan?: any;
  metadata?: {
    agentsUsed?: string[];
    intent?: string;
    confidence?: number;
    criticScore?: number;
    criticVerdict?: string;
    modelUsed?: string;
    priority?: string;
  };
  mode?: AIMode;
  providerUsed?: string;
  modelUsed?: string;
  searchSources?: Array<{ title: string; url: string }>;
  detectedLang?: "en" | "hi" | "ur" | "Auto" | string;
  fallbackTriggered?: boolean;
  fallbackReason?: string;
  enhancedPrompt?: string;
  factsExtracted?: Array<{ fact: string; category: string }>;
  agentPlan?: any;
  cached?: boolean;
  error?: string;
  hint?: string;
  // V115 Sovereign Orchestration Additions
  intent?: string;
  agent?: string;
  confidence?: number;
  citations?: Array<{ title: string; url: string }>;
  artifacts?: Array<any>;
  taskId?: string | null;
  taskProgress?: number | null;
  requiresApproval?: boolean;
  approvalRequest?: {
    id: string;
    action: string;
    why: string;
    risk: string;
    whatWillHappen: string;
    requiredPermission: string;
  } | null;
  image?: string | null;
  code?: {
    code: string;
    language: string;
    filename?: string;
  } | null;
  evidenceGraphId?: string | null;
}

/**
 * Master V115 Sovereign Intelligence Orchestration Dispatcher
 * Directly connects all app requests to /api/v115/chat.
 */
export async function askV115(message: string, options: V110RequestOptions = {}): Promise<V110Response> {
  const mode = options.mode || "chat";
  const provider = options.provider || "auto";

  const payload = {
    message,
    prompt: message,
    source: "chat",
    mode,
    provider,
    model: options.model,
    clientModel: options.model,
    conversationId: options.conversationId,
    history: options.history,
    isJarvesMode: options.isJarvesMode,
    webSearchEnabled: options.webSearchEnabled || options.webSearch || false,
    activeImage: options.attachedImage,
    attachedImage: options.attachedImage,
    attachedDoc: options.attachedDoc,
    userMemories: options.userMemories,
    relevantMemories: options.userMemories,
    userName: options.userName || "Sohil",
    language: options.language || "hinglish",
    style: options.style,
    customApiKey: options.customApiKey,
    temperature: options.temperature,
    meshEnabled: options.meshEnabled ?? true,
    deviceId: options.deviceId || "dev-web-client-live",
    deviceType: options.deviceType || "web"
  };

  try {
    const response = await fetch("/api/v115/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(options.customApiKey ? { "x-gemini-api-key": options.customApiKey } : {})
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`V115 Core returned HTTP ${response.status}`);
    }

    const data = await response.json();
    const finalContent = data.response || data.reply || data.content || "No response received from V115 Core.";

    return {
      success: true,
      reply: finalContent,
      response: finalContent,
      content: finalContent,
      id: data.id || `v115-${Date.now()}`,
      intent: data.intent || "CHAT",
      agent: data.agent || "CHAT_AGENT",
      confidence: data.confidence || 0.98,
      citations: data.citations || [],
      artifacts: data.artifacts || [],
      taskId: data.taskId || null,
      taskProgress: data.taskProgress || null,
      requiresApproval: data.requiresApproval || false,
      approvalRequest: data.approvalRequest || null,
      image: data.image || (data.artifacts?.find((a: any) => a.type === "image")?.url ?? null),
      code: data.code || null,
      evidenceGraphId: data.evidenceGraphId || null,
      mode,
      modelUsed: data.model || options.model || "gemini-2.5-flash",
      detectedLang: data.detectedLang || options.language || "hinglish"
    };
  } catch (v115Error: any) {
    console.warn("[askV115 fallback to askV110Legacy]", v115Error);
    return askV110Legacy(message, options);
  }
}

/**
 * Primary Unified AI Core Dispatcher (V115 is master; calls legacy if needed)
 */
export async function askV110(message: string, options: V110RequestOptions = {}): Promise<V110Response> {
  return askV115(message, options);
}

/**
 * Legacy V110 Dispatcher preserved for non-destructive lineage compatibility
 */
export async function askV110Legacy(message: string, options: V110RequestOptions = {}): Promise<V110Response> {
  const mode = options.mode || "chat";
  const provider = options.provider || "auto";

  const payload = {
    message,
    prompt: message,
    source: "chat",
    mode,
    provider,
    model: options.model,
    clientModel: options.model,
    conversationId: options.conversationId,
    history: options.history,
    isJarvesMode: options.isJarvesMode,
    webSearchEnabled: options.webSearchEnabled || options.webSearch || false,
    attachedImage: options.attachedImage,
    attachedDoc: options.attachedDoc,
    userMemories: options.userMemories,
    userName: options.userName || "Sohil",
    language: options.language,
    style: options.style,
    customApiKey: options.customApiKey,
    temperature: options.temperature,
    meshEnabled: options.meshEnabled ?? true,
    deviceId: options.deviceId || "dev-web-client-live",
    deviceType: options.deviceType || "web"
  };

  try {
    const response = await fetch("/api/v110/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(options.customApiKey ? { "x-gemini-api-key": options.customApiKey } : {})
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `AI Core V110 returned HTTP ${response.status}`);
    }

    const data: V110Response = await response.json();
    const finalContent = data.content || data.reply || data.response || "No response received from V110 Core.";
    return {
      success: true,
      reply: finalContent,
      response: finalContent,
      content: finalContent,
      id: data.id,
      task: data.task,
      actions: data.actions,
      copilotPlan: data.copilotPlan,
      metadata: data.metadata,
      mode,
      routeUsed: data.routeUsed,
      targetDevice: data.targetDevice,
      checkpointId: data.checkpointId,
      context: data.context,
      offlineQueued: data.offlineQueued,
      providerUsed: data.providerUsed,
      modelUsed: data.metadata?.modelUsed || data.modelUsed,
      searchSources: data.searchSources || [],
      detectedLang: data.detectedLang || options.language || "en",
      fallbackTriggered: data.fallbackTriggered || false,
      fallbackReason: data.fallbackReason,
      enhancedPrompt: data.enhancedPrompt,
      factsExtracted: data.factsExtracted,
      agentPlan: data.agentPlan,
      cached: data.cached || false
    };
  } catch (error: any) {
    console.error(`[AIService.askV110Legacy] Error in mode "${mode}":`, error);
    return {
      success: false,
      reply: `[V110 Core Issue]: ${error.message || "Failed to reach AI engine"}`,
      response: `[V110 Core Issue]: ${error.message || "Failed to reach AI engine"}`,
      mode,
      error: error.message || "Unknown error in V110 AI Core"
    };
  }
}

/**
 * Direct Frontend Chatbot bridge to Cognitive Control Plane
 */
export async function sendMessage(message: string, options: Partial<V110RequestOptions> = {}): Promise<V110Response> {
  return askV110(message, {
    ...options,
    mode: (options.mode as any) || "chat"
  });
}

/**
 * 1. Chatbot specialized caller
 */
export async function askChatV110(message: string, options: Omit<V110RequestOptions, "mode"> = {}): Promise<V110Response> {
  return askV110(message, { ...options, mode: "chat" });
}

/**
 * 2. Voice Assistant specialized caller
 * Optimized for natural spoken dialogue, concise verbal replies, and multilingual phrasing
 */
export async function askVoiceAssistantV110(userVoiceText: string, options: Omit<V110RequestOptions, "mode"> = {}): Promise<V110Response> {
  return askV110(userVoiceText, { ...options, mode: "voice" });
}

/**
 * 3. Image Prompt Assistant specialized caller
 * Expands brief descriptions into detailed photorealistic/cinematic/3D/anime prompt parameters
 */
export async function enhanceImagePromptV110(
  prompt: string, 
  style: string = "Realistic", 
  options: Omit<V110RequestOptions, "mode" | "style"> = {}
): Promise<{ enhancedPrompt: string; success: boolean }> {
  const result = await askV110(prompt, {
    ...options,
    mode: "image-prompt",
    style
  });

  const enhanced = result.enhancedPrompt || result.reply || prompt;
  return {
    enhancedPrompt: enhanced,
    success: result.success
  };
}

/**
 * 4. General AI Agent task executor
 * Formulates structured plans and autonomous multi-step reasoning
 */
export async function runAgentTaskV110(task: string, options: Omit<V110RequestOptions, "mode"> = {}): Promise<V110Response> {
  return askV110(task, { ...options, mode: "agent" });
}

/**
 * 5. Memory Engine fact extractor
 * Analyzes conversational dialogue to retain personal preferences, facts, and context
 */
export async function extractMemoryFactsV110(
  conversationSnippet: string, 
  options: Omit<V110RequestOptions, "mode"> = {}
): Promise<{ facts: Array<{ fact: string; category: string }>; rawReply: string }> {
  const result = await askV110(conversationSnippet, {
    ...options,
    mode: "memory"
  });

  return {
    facts: result.factsExtracted || [],
    rawReply: result.reply
  };
}
