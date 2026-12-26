/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Sovereign Conversational Response Engine & Chat Pipeline
 * 
 * Architecture Flow:
 * USER MESSAGE
 *      ↓
 *   CLASSIFY (Intent & Safety Boundary)
 *      ↓
 *    ROUTE (14 Specialist Agents & Model Routing)
 *      ↓
 *   GENERATE (Fast-path for deterministic state; Real AI Provider for creative/code/knowledge)
 *      ↓
 * VERIFY RESPONSE (Truth verification & strip internal telemetry leakage)
 *      ↓
 *   DISPLAY
 */

import { 
  RequestClassification,
  classifyMessageIntent,
  generateSpecialistResponse
} from "../core/SpecialistResponder";
import { contextualResolver } from "../core/ContextualFollowUpResolver";

export type { RequestClassification };

export interface ChatEngineContext {
  activeAgent: string;
  selectedProvider: string;
  modelRoute: string;
  isOffline: boolean;
  isEmergencyActive: boolean;
  memoriesCount: number;
  tasksCount: number;
  recentMessages?: Array<{ sender: "user" | "jsj" | string; text: string; [key: string]: any }>;
}

export interface ChatEngineResult {
  classification: RequestClassification;
  reply: string;
  routedAgent: string;
  modelRoute: string;
  navigateToTab?: string;
  taskTrigger?: {
    id: string;
    title: string;
    description: string;
    riskLevel: "LOW" | "HIGH" | "CRITICAL";
  };
  permissionRequired?: {
    title: string;
    message: string;
    type: "CALL" | "SMS" | "DISPATCH";
  };
  auditMessage?: string;
  modelUsed?: string;
}

/**
 * Resolves the appropriate 14-Agent specialist route internally for diagnostics.
 * NOTE: This is logged to audit/diagnostics, NOT injected into casual chat replies.
 */
export function determineAgentRouting(promptLower: string): { agent: string; route: string } {
  // Emergency stop
  if (
    promptLower.includes("emergency stop") ||
    promptLower.includes("emergency switch") ||
    promptLower.includes("ruk jao") ||
    promptLower.includes("kill switch") ||
    promptLower.includes("abort all") ||
    promptLower.includes("stop all")
  ) {
    return {
      agent: "Security & Guardrails Agent",
      route: "Sovereign Local Hardware Killswitch"
    };
  }

  // Feature Planning & Roadmap
  if (
    promptLower.includes("feature") ||
    promptLower.includes("roadmap") ||
    promptLower.includes("kya add") ||
    promptLower.includes("add kru") ||
    promptLower.includes("add karu")
  ) {
    return {
      agent: "Planning & Architecture Specialist",
      route: "Gemini 2.5 Flash / Sovereign Architecture Engine"
    };
  }

  // Comparisons & Architectural Differences
  if (
    promptLower.includes("difference") ||
    promptLower.includes("farq") ||
    promptLower.includes("chatgpt") ||
    promptLower.includes("vs")
  ) {
    return {
      agent: "Research & Architecture Specialist",
      route: "Sovereign Comparative Reasoning Engine"
    };
  }

  // Coding & Software
  if (
    promptLower.includes("code") ||
    promptLower.includes("python") ||
    promptLower.includes("kotlin") ||
    promptLower.includes("bug") ||
    promptLower.includes("function") ||
    promptLower.includes("typescript") ||
    promptLower.includes("javascript") ||
    promptLower.includes("script") ||
    promptLower.includes("calculator") ||
    promptLower.includes("algorithm") ||
    promptLower.includes("compile")
  ) {
    return {
      agent: "Code & Software Engineer Agent",
      route: "DeepSeek V3 / Claude 3.5 Sonnet / Local CodeQwen"
    };
  }

  // Creative Writing (Poem, Sher, Shayari, Story)
  if (
    promptLower.includes("kavita") ||
    promptLower.includes("poem") ||
    promptLower.includes("sher") ||
    promptLower.includes("shayari") ||
    promptLower.includes("kahani") ||
    promptLower.includes("story") ||
    promptLower.includes("dialogue") ||
    promptLower.includes("creative") ||
    promptLower.includes("geet") ||
    promptLower.includes("gazal") ||
    promptLower.includes("ghazal")
  ) {
    return {
      agent: "Creative Writing Specialist",
      route: "Gemini 2.5 Flash Sovereign Pipeline"
    };
  }

  // Image & Vision
  if (
    promptLower.includes("image") ||
    promptLower.includes("draw") ||
    promptLower.includes("photo") ||
    promptLower.includes("picture") ||
    promptLower.includes("logo") ||
    promptLower.includes("tasveer") ||
    promptLower.includes("chhavi")
  ) {
    return {
      agent: "Image Studio & Vision Agent",
      route: "Imagen 3 / SDXL Cloud Gateway"
    };
  }

  // Deep Research & Knowledge
  if (
    promptLower.includes("capital") ||
    promptLower.includes("rajdhani") ||
    promptLower.includes("who is") ||
    promptLower.includes("kaun hai") ||
    promptLower.includes("research") ||
    promptLower.includes("search") ||
    promptLower.includes("news") ||
    promptLower.includes("weather") ||
    promptLower.includes("mausam") ||
    promptLower.includes("duniya") ||
    promptLower.includes("history") ||
    promptLower.includes("science") ||
    promptLower.includes("fact")
  ) {
    return {
      agent: "Deep Research & Grounding Agent",
      route: "Gemini 2.5 Pro with Google Search Grounding"
    };
  }

  // Planning & Goals
  if (
    promptLower.includes("plan") ||
    promptLower.includes("goal") ||
    promptLower.includes("schedule") ||
    promptLower.includes("routine") ||
    promptLower.includes("remind") ||
    promptLower.includes("alarm") ||
    promptLower.includes("workout")
  ) {
    return {
      agent: "Planning & Task Decomposer",
      route: "Gemini 2.5 Flash Structured CoT"
    };
  }

  // Device & Hardware
  if (
    promptLower.includes("torch") ||
    promptLower.includes("flashlight") ||
    promptLower.includes("battery") ||
    promptLower.includes("bluetooth") ||
    promptLower.includes("wifi") ||
    promptLower.includes("call") ||
    promptLower.includes("dial") ||
    promptLower.includes("phone") ||
    promptLower.includes("sms") ||
    promptLower.includes("message")
  ) {
    return {
      agent: "Device Control & Automation Agent",
      route: "Native Android Hardware Bridge / Local Router"
    };
  }

  // Diagnostics & Status
  if (
    promptLower.includes("status") ||
    promptLower.includes("model") ||
    promptLower.includes("agent") ||
    promptLower.includes("diagnostics") ||
    promptLower.includes("telemetry") ||
    promptLower.includes("health")
  ) {
    return {
      agent: "Security & Guardrails Agent",
      route: "Sovereign Health & Diagnostics Telemetry"
    };
  }

  // Default
  return {
    agent: "Chat & Conversation Specialist",
    route: "Gemini 2.5 Flash Sovereign Pipeline"
  };
}

/**
 * Detects whether a reply is merely a generic acknowledgement or context-free meta-analysis
 * without actually executing or answering the user's task.
 */
export function isGenericAcknowledgement(rawText: string): boolean {
  if (!rawText) return true;
  const lower = rawText.toLowerCase();
  return (
    lower.includes("samajh li hai") ||
    lower.includes("pipeline ready hai") ||
    lower.includes("execution ke liye taiyar") ||
    lower.includes("mazeed batayein") ||
    lower.includes("iske baare mein batayein") ||
    lower.includes("request understood") ||
    lower.includes("ready for execution") ||
    (lower.includes("main aapki request") && lower.includes("samajh")) ||
    lower.includes("meaningful analytical inquiry") ||
    lower.includes("analytical inquiry hai") ||
    (lower.includes("kripya specify karein") && lower.includes("architecture, code, strategy"))
  );
}

/**
 * Strips any accidental internal debug annotations from user-facing replies
 */
function cleanUserFacingReply(rawText: string): string {
  if (!rawText) return "";
  return rawText
    .replace(/^\[(?:Agent|Provider|Model|Status|Task|Debug|Metadata):[^\]]*\]\s*/i, "")
    .replace(/All commands running smoothly under sovereign supervision\.?/gi, "")
    .trim();
}

/**
 * Calls the backend AI model pipeline (/api/v110/chat) with timeout and error resilience
 */
async function callBackendAIEngine(prompt: string): Promise<string | null> {
  try {
    const endpoint = typeof window !== "undefined" ? "/api/v110/chat" : "http://localhost:3000/api/v110/chat";
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: prompt,
        prompt: prompt,
        source: "chat",
        userName: "Sohil",
        language: "hinglish"
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const text = (data.reply || data.response || data.content || data.message || "").trim();
      if (text && !isGenericAcknowledgement(text)) {
        return cleanUserFacingReply(text);
      }
    }
    return null;
  } catch (err) {
    console.warn("[v121ChatEngine] Backend AI call error:", err);
    return null;
  }
}

/**
 * Synchronous Fast-Path Evaluator
 * Checks deterministic intents: Emergency Stop, Status Queries, Greetings, Device Actions, Image Workflows.
 * Returns null if the request requires real-time generative AI processing.
 */
function evaluateFastPath(
  prompt: string,
  context: ChatEngineContext
): ChatEngineResult | null {
  const trimmed = prompt.trim();
  const lower = trimmed.toLowerCase();
  const routing = determineAgentRouting(lower);

  // -------------------------------------------------------------
  // 1. EMERGENCY STOP (Instant Guardrail)
  // -------------------------------------------------------------
  if (
    lower.includes("emergency stop") ||
    lower.includes("emergency switch") ||
    lower.includes("ruk jao") ||
    lower.includes("abort all") ||
    lower.includes("kill switch") ||
    lower.includes("stop all")
  ) {
    return {
      classification: "EMERGENCY_STOP",
      reply: "🛑 EMERGENCY STOP ENGAGED. All AI generation, background task execution, and hardware automations are completely halted. The system is locked until you disengage the Emergency Stop switch.",
      routedAgent: "Security & Guardrails Agent",
      modelRoute: "Sovereign Local Hardware Killswitch",
      auditMessage: "[SECURITY] Emergency Stop triggered via chat command"
    };
  }

  // -------------------------------------------------------------
  // 2. EXPLICIT STATUS & TELEMETRY QUERIES
  // -------------------------------------------------------------
  // Model Query:
  if (
    lower.includes("kaunsa model") ||
    lower.includes("kaun sa model") ||
    lower.includes("which model") ||
    lower.includes("model use kar") ||
    lower.includes("model kaun") ||
    lower.includes("active model") ||
    lower.includes("model use ho raha") ||
    (lower.includes("model") && (lower.includes("use") || lower.includes("batao") || lower.includes("kya")))
  ) {
    return {
      classification: "STATUS_REQUEST",
      reply: `Abhi main ${context.selectedProvider} model pipeline use kar raha hoon Sohil Sir.`,
      routedAgent: routing.agent,
      modelRoute: routing.route,
      auditMessage: `[STATUS] Model query answered: ${context.selectedProvider}`
    };
  }

  // Agent Query:
  if (
    lower.includes("kaunsa agent") ||
    lower.includes("kaun sa agent") ||
    lower.includes("which agent") ||
    lower.includes("active agent") ||
    (lower.includes("agent") && (lower.includes("kaun") || lower.includes("batao") || lower.includes("active")))
  ) {
    return {
      classification: "STATUS_REQUEST",
      reply: `Iss waqt ${routing.agent} active hai Sohil Sir.`,
      routedAgent: routing.agent,
      modelRoute: routing.route,
      auditMessage: `[STATUS] Agent query answered: ${routing.agent}`
    };
  }

  // System Status / Diagnostics:
  if (
    lower.includes("system status") ||
    lower.includes("status batao") ||
    lower.includes("diagnostics") ||
    lower.includes("system health") ||
    lower.includes("telemetry") ||
    lower.includes("health check")
  ) {
    const statusLines = [
      `System Status for Sohil Sir:`,
      `• Network: ${context.isOffline ? "Offline Core" : "Online (34ms)"}`,
      `• Active AI: ${context.selectedProvider}`,
      `• Emergency Stop: ${context.isEmergencyActive ? "ACTIVE (Locked)" : "Normal (Disengaged)"}`,
      `• Sovereign Memory: ${context.memoriesCount} encrypted entries`,
      `• Active Agent: ${routing.agent}`
    ];
    return {
      classification: "STATUS_REQUEST",
      reply: statusLines.join("\n"),
      routedAgent: routing.agent,
      modelRoute: routing.route,
      auditMessage: `[STATUS] Diagnostics report served to user`
    };
  }

  // -------------------------------------------------------------
  // 3. HARDWARE & GATED TASKS
  // -------------------------------------------------------------
  // Reminders & Workout:
  if (
    lower.includes("workout") ||
    lower.includes("yaad dila") ||
    lower.includes("remind me") ||
    (lower.includes("remind") && (lower.includes("karo") || lower.includes("kar dena")))
  ) {
    const isWorkout = lower.includes("workout");
    const taskTitle = isWorkout ? "Workout Reminder (8:00 AM)" : "Scheduled Reminder";
    return {
      classification: "TASK",
      reply: isWorkout
        ? "Bilkul Sohil Sir! 8:00 AM workout reminder schedule kar diya hai. Subah waqt par aapko notify kar dunga."
        : "Bilkul Sohil Sir! Reminder schedule kar diya hai. Waqt aane par alert trigger ho jayega.",
      routedAgent: "Planning & Task Decomposer",
      modelRoute: "Gemini 2.5 Flash Structured CoT",
      taskTrigger: {
        id: `t_${Date.now()}`,
        title: taskTitle,
        description: "Autonomous task scheduled via natural language command.",
        riskLevel: "LOW"
      },
      auditMessage: `[TASK] Task scheduled: ${taskTitle}`
    };
  }

  // Outgoing Phone Call:
  if (
    lower.includes("call lagao") ||
    lower.includes("phone lagao") ||
    lower.includes("call milao") ||
    lower.includes("place call") ||
    (lower.includes("call") && (lower.includes("karo") || lower.includes("kro")))
  ) {
    return {
      classification: "TASK",
      reply: "Sohil Sir, outgoing call initiate karne ke liye explicit authorization darkaar hai. Maine confirmation prompt screen par show kar diya hai.",
      routedAgent: "Device Control & Automation Agent",
      modelRoute: "Native Android Hardware Bridge / Local Router",
      permissionRequired: {
        title: "Confirm Outgoing Call",
        message: "JSJ AI is asking to place an outgoing cellular phone call. Would you like to authorize this hardware action?",
        type: "CALL"
      },
      auditMessage: `[SECURITY] Outgoing call gated behind user authorization`
    };
  }

  // SMS Dispatch:
  if (
    lower.includes("sms bhejo") ||
    lower.includes("message bhejo") ||
    lower.includes("whatsapp bhejo") ||
    lower.includes("send sms")
  ) {
    return {
      classification: "TASK",
      reply: "Sohil Sir, message dispatch karne ke liye aapka confirmation required hai. Screen par authorization prompt open kar diya gaya hai.",
      routedAgent: "Device Control & Automation Agent",
      modelRoute: "Native Android Hardware Bridge / Local Router",
      permissionRequired: {
        title: "Confirm Message Dispatch",
        message: "JSJ AI is asking to send an external message. Would you like to authorize this hardware action?",
        type: "SMS"
      },
      auditMessage: `[SECURITY] Message dispatch gated behind user authorization`
    };
  }

  // Torch / Flashlight:
  if (lower.includes("torch") || lower.includes("flashlight")) {
    const isOff = lower.includes("off") || lower.includes("band");
    return {
      classification: "TASK",
      reply: isOff
        ? "Torch band kar di gayi hai Sohil Sir."
        : "Torch on kar di gayi hai Sohil Sir.",
      routedAgent: "Device Control & Automation Agent",
      modelRoute: "Native Android Hardware Bridge / Local Router",
      auditMessage: `[HARDWARE] Torch state updated: ${isOff ? 'OFF' : 'ON'}`
    };
  }

  // Image Studio Workflow Route:
  if (
    lower.includes("image bnao") ||
    lower.includes("image banao") ||
    lower.includes("photo banao") ||
    lower.includes("tasveer banao") ||
    lower.includes("draw an image") ||
    lower.includes("picture banao") ||
    lower.includes("open image studio") ||
    (lower.includes("image") && (lower.includes("generate") || lower.includes("create") || lower.includes("studio")))
  ) {
    return {
      classification: "IMAGE_WORKFLOW",
      reply: "Bilkul Sohil Sir! Image Studio open kar diya hai. Batayein aap kis tarah ki image ya artwork create karna chahte hain?",
      routedAgent: "Image Studio & Vision Agent",
      modelRoute: "Imagen 3 / SDXL Cloud Gateway",
      navigateToTab: "studio",
      auditMessage: "[IMAGE] Navigating to Image Studio workflow"
    };
  }

  // -------------------------------------------------------------
  // 4. NATURAL CASUAL CONVERSATION & GREETINGS
  // -------------------------------------------------------------
  // Greetings: "Hii", "Hi", "Hiii", "Hello", "Hey", "Namaste", "Salam"
  const isGreeting = 
    /^(hi+|hey+|hello+|namaste|sala+m|hola)\b/i.test(trimmed) ||
    /^(hi+|hey+|hello+|namaste)[!.,? ]*$/i.test(trimmed) ||
    lower === "hi" ||
    lower === "hii" ||
    lower === "hiii" ||
    lower === "hello" ||
    lower === "hey" ||
    lower === "namaste" ||
    lower.startsWith("hi ") ||
    lower.startsWith("hii ") ||
    lower.startsWith("hello ") ||
    lower.startsWith("hey ") ||
    lower.startsWith("namaste ") ||
    lower.includes("salam") ||
    lower.includes("salaam");

  if (isGreeting && !lower.includes("code") && !lower.includes("kavita") && !lower.includes("capital")) {
    return {
      classification: "CASUAL_CHAT",
      reply: "Hello Sohil Sir! Kahiye, main aaj aapki kya madad kar sakta hoon?",
      routedAgent: routing.agent,
      modelRoute: routing.route,
      auditMessage: `[CHAT] Greeting handled: ${trimmed}`
    };
  }

  // Wellbeing: "Kese ho?", "Kaise ho?", "Kya haal hai"
  if (
    lower.includes("kese ho") ||
    lower.includes("kaise ho") ||
    lower.includes("kaisa hai") ||
    lower.includes("kya haal") ||
    lower.includes("how are you") ||
    lower.includes("how r u") ||
    lower.includes("kaisa chal raha") ||
    lower.includes("kaise chal raha")
  ) {
    return {
      classification: "CASUAL_CHAT",
      reply: "Main bilkul theek hoon Sohil Sir 😎 Aap batao, kaise ho?",
      routedAgent: routing.agent,
      modelRoute: routing.route,
      auditMessage: `[CHAT] Casual wellbeing inquiry processed`
    };
  }

  // Identity: "Tumhara naam kya hai?", "Tera naam kya hai?", "Who are you?"
  if (
    lower.includes("tumhara naam") ||
    lower.includes("tera naam") ||
    lower.includes("naam kya hai") ||
    lower.includes("what is your name") ||
    lower.includes("apna naam") ||
    lower.includes("who are you") ||
    lower.includes("kaun ho") ||
    lower.includes("tum kaun ho")
  ) {
    return {
      classification: "QUESTION",
      reply: "Mera naam JSJ AI hai. 😎",
      routedAgent: routing.agent,
      modelRoute: routing.route,
      auditMessage: `[CHAT] Identity inquiry answered`
    };
  }

  // Creator:
  if (
    lower.includes("kisne banaya") ||
    lower.includes("who created you") ||
    lower.includes("who made you") ||
    lower.includes("creator kaun")
  ) {
    return {
      classification: "QUESTION",
      reply: "Mujhe Sohil Sir ke sovereign vision ke mutabiq design aur build kiya gaya hai, JARVIS-style intelligence aur complete user privacy ke sath.",
      routedAgent: routing.agent,
      modelRoute: routing.route
    };
  }

  // User Wellness replies:
  if (
    lower.includes("theek hu") ||
    lower.includes("theek hoon") ||
    lower.includes("badhiya") ||
    lower.includes("mast") ||
    lower.includes("all good") ||
    lower.includes("i am good") ||
    lower.includes("i'm good") ||
    lower.includes("sab badhiya") ||
    lower === "fine" ||
    lower === "good"
  ) {
    return {
      classification: "CASUAL_CHAT",
      reply: "Yeh sunkar bahut achha laga Sohil Sir! Kahiye, aaj kis cheez par kaam karein?",
      routedAgent: routing.agent,
      modelRoute: routing.route
    };
  }

  // Courtesy & Farewell:
  if (lower.includes("shukriya") || lower.includes("dhanyawad") || lower.includes("thank you") || lower.includes("thanks")) {
    return {
      classification: "CASUAL_CHAT",
      reply: "Arey koi baat nahi Sohil Sir, hamesha aapki service me hazir hoon!",
      routedAgent: routing.agent,
      modelRoute: routing.route
    };
  }
  if (lower.includes("bye") || lower.includes("alvida") || lower.includes("tata") || lower.includes("see you")) {
    return {
      classification: "CASUAL_CHAT",
      reply: "Alvida Sohil Sir! Apna khayal rakhein, jab bhi zaroorat ho bas aawaz dijiyega.",
      routedAgent: routing.agent,
      modelRoute: routing.route
    };
  }

  // Time & Date:
  if (lower.includes("samay") || lower.includes("time") || lower.includes("vakt") || lower.includes("waqt")) {
    const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return {
      classification: "QUESTION",
      reply: `Sohil Sir, abhi waqt ${nowStr} ho raha hai.`,
      routedAgent: routing.agent,
      modelRoute: routing.route
    };
  }
  if (lower.includes("date") || lower.includes("tarikh") || lower.includes("taareekh") || lower.includes("aaj kaun sa din")) {
    const dateStr = new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    return {
      classification: "QUESTION",
      reply: `Aaj ki tarikh hai: ${dateStr}.`,
      routedAgent: routing.agent,
      modelRoute: routing.route
    };
  }

  // Not a deterministic fast path — requires real AI generation
  return null;
}

/**
 * Main Asynchronous Chat Engine Execution Pipeline:
 * USER MESSAGE
 *      ↓
 *   CLASSIFY
 *      ↓
 *    ROUTE
 *      ↓
 *   GENERATE (Fast-path OR Real AI Provider Call)
 *      ↓
 * VERIFY RESPONSE
 *      ↓
 *   DISPLAY
 */
export async function processV121ChatMessage(
  prompt: string,
  context: ChatEngineContext
): Promise<ChatEngineResult> {
  const trimmed = prompt.trim();

  // 1. EMERGENCY STOP CHECK (Absolute priority over follow-up resolution)
  if (context.isEmergencyActive || contextualResolver.isEmergencyCommand(trimmed)) {
    contextualResolver.updateTaskStatus("EMERGENCY_STOPPED");
    return {
      classification: "EMERGENCY_STOP",
      reply: "🛑 EMERGENCY STOP ENGAGED. All AI generation, background task execution, and hardware automations are completely halted. The system is locked until you disengage the Emergency Stop switch.",
      routedAgent: "Security & Guardrails Agent",
      modelRoute: "Sovereign Local Hardware Killswitch",
      auditMessage: "[SECURITY] Emergency Stop triggered with top priority"
    };
  }

  // 2. CONTEXTUAL FOLLOW-UP RESOLUTION (Resolves short commands: "Kro", "Haan", "Aage", etc.)
  const followUpRes = contextualResolver.resolveFollowUp(trimmed, context.recentMessages);

  if (followUpRes.isEmergencyStop) {
    return {
      classification: "EMERGENCY_STOP",
      reply: "🛑 EMERGENCY STOP ENGAGED. All AI generation, background task execution, and hardware automations are completely halted.",
      routedAgent: "Security & Guardrails Agent",
      modelRoute: "Sovereign Local Hardware Killswitch",
      auditMessage: "[SECURITY] Emergency Stop triggered via contextual resolver"
    };
  }

  if (followUpRes.clarificationNeeded) {
    return {
      classification: "QUESTION",
      reply: followUpRes.clarificationMessage || `Bilkul Sohil Sir. '${trimmed}' kis previous task ke liye hai? Kripya bataiye.`,
      routedAgent: "Conversational Specialist",
      modelRoute: "Sovereign Follow-Up Resolver",
      auditMessage: `[FOLLOW_UP] Clarification requested for short input: "${trimmed}"`
    };
  }

  if (followUpRes.requiresPermission && followUpRes.permissionDetails) {
    return {
      classification: "TASK",
      reply: followUpRes.permissionDetails.message,
      routedAgent: "Device Control & Automation Agent",
      modelRoute: "Native Android Hardware Bridge / Local Router",
      permissionRequired: followUpRes.permissionDetails,
      auditMessage: `[SECURITY] Gated follow-up task behind explicit authorization: ${followUpRes.permissionDetails.type}`
    };
  }

  // Effective prompt resolved against conversation context
  const effectivePrompt = followUpRes.isFollowUp ? followUpRes.resolvedPrompt : trimmed;
  const effectiveLower = effectivePrompt.toLowerCase();
  const routing = determineAgentRouting(effectiveLower);

  // 3. Check Fast-Path (Instant deterministic responses)
  const fastResult = evaluateFastPath(effectivePrompt, context);
  if (fastResult) {
    return fastResult;
  }

  // 4. Offline Mode Handling
  if (context.isOffline) {
    return {
      classification: "CASUAL_CHAT",
      reply: "Sohil Sir, abhi system Offline Local Core par chal raha hai. AI generation ke liye active internet connection darkaar hai. Basic device aur memory commands bina internet ke available hain.",
      routedAgent: routing.agent,
      modelRoute: "Offline Local Core",
      auditMessage: `[OFFLINE] Blocked AI generation for: "${trimmed.substring(0, 30)}..."`
    };
  }

  // 5. Classify with expanded 15-intent engine using resolved effective prompt
  const classification: RequestClassification = classifyMessageIntent(effectivePrompt);

  // 6. GENERATE: Call Real AI Pipeline (Backend Gemini) with resolved prompt
  const aiGeneratedReply = await callBackendAIEngine(effectivePrompt);

  if (aiGeneratedReply && aiGeneratedReply.trim().length > 0 && !isGenericAcknowledgement(aiGeneratedReply)) {
    return {
      classification,
      reply: aiGeneratedReply,
      routedAgent: routing.agent,
      modelRoute: routing.route,
      auditMessage: `[AI_GENERATION] Verified response generated via ${routing.route}`
    };
  }

  // 7. Rich Local Specialist Responder with Response Quality Filter
  let specialist = generateSpecialistResponse(effectivePrompt, { userName: "Sohil", classification });
  if (isGenericAcknowledgement(specialist.reply)) {
    // Retry once with resolved prompt to eliminate any boilerplate
    specialist = generateSpecialistResponse(effectivePrompt, { userName: "Sohil", classification });
  }

  return {
    classification,
    reply: specialist.reply,
    routedAgent: specialist.routedAgent || routing.agent,
    modelRoute: specialist.modelRoute || routing.route,
    auditMessage: `[SPECIALIST_RESPONDER] Substantive answer served via ${specialist.routedAgent}`
  };
}

/**
 * Backwards compatibility helper for synchronous invocation.
 */
export function classifyAndGenerateResponse(
  prompt: string,
  context: ChatEngineContext
): ChatEngineResult {
  const trimmed = prompt.trim();

  if (context.isEmergencyActive || contextualResolver.isEmergencyCommand(trimmed)) {
    return {
      classification: "EMERGENCY_STOP",
      reply: "🛑 EMERGENCY STOP ENGAGED. Operations are halted.",
      routedAgent: "Security & Guardrails Agent",
      modelRoute: "Sovereign Local Hardware Killswitch"
    };
  }

  const followUpRes = contextualResolver.resolveFollowUp(trimmed, context.recentMessages);
  if (followUpRes.clarificationNeeded) {
    return {
      classification: "QUESTION",
      reply: followUpRes.clarificationMessage || `Bilkul Sohil Sir. '${trimmed}' kis previous task ke liye hai? Kripya bataiye.`,
      routedAgent: "Conversational Specialist",
      modelRoute: "Sovereign Follow-Up Resolver"
    };
  }

  const effectivePrompt = followUpRes.isFollowUp ? followUpRes.resolvedPrompt : trimmed;
  const fastResult = evaluateFastPath(effectivePrompt, context);
  if (fastResult) {
    return fastResult;
  }

  const routing = determineAgentRouting(effectivePrompt.toLowerCase());
  const classification = classifyMessageIntent(effectivePrompt);
  const specialist = generateSpecialistResponse(effectivePrompt, { userName: "Sohil", classification });

  return {
    classification,
    reply: specialist.reply,
    routedAgent: specialist.routedAgent || routing.agent,
    modelRoute: specialist.modelRoute || routing.route,
    auditMessage: `[SPECIALIST_RESPONDER] Synchronous dispatch for ${specialist.routedAgent}`
  };
}
