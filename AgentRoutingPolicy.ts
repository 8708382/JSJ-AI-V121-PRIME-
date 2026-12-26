/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Sovereign Agent Routing Policy
 * 
 * Formal definitions of:
 * - 17 Canonical User Intents
 * - 4 Task Complexity Levels
 * - 4 Risk Levels (Sovereign Security Gate aligned)
 * - 14 Sovereign Specialist Agents & Roles
 * - Capability & Verification Requirements
 * 
 * CORE PRINCIPLE:
 * Minimum Necessary Agents. Power + Control + Verification + Transparency.
 */

import { RiskLevel } from "../types/gesture";

export type SovereignIntent =
  | "QUESTION"
  | "CONVERSATION"
  | "CALCULATION"
  | "CODE"
  | "RESEARCH"
  | "VISION"
  | "IMAGE"
  | "MEMORY"
  | "TASK"
  | "AUTOMATION"
  | "DEVICE"
  | "VOICE"
  | "SYSTEM_STATUS"
  | "SECURITY"
  | "EMERGENCY"
  | "FOLLOW_UP"
  | "UNKNOWN";

export type TaskComplexity = "LIGHT" | "MEDIUM" | "COMPLEX" | "SPECIALIZED";

export type SpecialistAgentRole =
  | "Master Orchestrator"
  | "Chat & Conversation Agent"
  | "Voice Agent"
  | "Vision & Screen Agent"
  | "Planning & Decomposer Agent"
  | "Task Automation Agent"
  | "Code & Software Engineer"
  | "Memory & Context Agent"
  | "Truth & Verification Agent"
  | "Device Control Agent"
  | "Deep Research Agent"
  | "Image Studio Agent"
  | "Security & Guardrail Agent"
  | "Self-Recovery Agent";

export interface AgentDescriptor {
  role: SpecialistAgentRole;
  name: string;
  badge: string;
  description: string;
  primaryCapabilities: string[];
  supportedIntents: SovereignIntent[];
  defaultModelRoute: string;
  verificationLevel: "NONE" | "LIGHT" | "STANDARD" | "RIGOROUS";
  canHandleOffline: boolean;
}

export const CANONICAL_SPECIALISTS: Record<SpecialistAgentRole, AgentDescriptor> = {
  "Master Orchestrator": {
    role: "Master Orchestrator",
    name: "Sovereign Master Orchestrator",
    badge: "V121-Orchestrator",
    description: "Multi-agent coordinator, dependency resolver, and stage execution planner.",
    primaryCapabilities: ["TASK_DECOMPOSITION", "MULTI_AGENT_COORDINATION", "DEPENDENCY_TRACKING"],
    supportedIntents: ["AUTOMATION", "TASK", "SECURITY"],
    defaultModelRoute: "Sovereign Master Orchestrator / Multi-Stage",
    verificationLevel: "RIGOROUS",
    canHandleOffline: true
  },
  "Chat & Conversation Agent": {
    role: "Chat & Conversation Agent",
    name: "Chat & Conversation Specialist",
    badge: "V121-Chat",
    description: "Fluent Hinglish conversation, polite responses, and conversational assistance.",
    primaryCapabilities: ["CONVERSATION", "HINGLISH_NLP", "EXPLANATION"],
    supportedIntents: ["CONVERSATION", "QUESTION", "UNKNOWN"],
    defaultModelRoute: "Gemini 2.5 Flash / Fast Sovereign Gateway",
    verificationLevel: "LIGHT",
    canHandleOffline: true
  },
  "Voice Agent": {
    role: "Voice Agent",
    name: "Full-Duplex Voice Specialist",
    badge: "V121-Voice",
    description: "Natural Indian female voice synthesis, acoustic cadence, and barge-in management.",
    primaryCapabilities: ["TTS_SYNTHESIS", "STT_STREAMING", "BARGE_IN_HANDLING"],
    supportedIntents: ["VOICE"],
    defaultModelRoute: "Web Speech API (Swara Neural Female)",
    verificationLevel: "STANDARD",
    canHandleOffline: true
  },
  "Vision & Screen Agent": {
    role: "Vision & Screen Agent",
    name: "Vision & Screen Specialist",
    badge: "V121-Vision",
    description: "OCR, image analysis, screenshot inspection, and visual reasoning.",
    primaryCapabilities: ["OCR_SCAN", "IMAGE_ANALYSIS", "UI_INSPECTION"],
    supportedIntents: ["VISION"],
    defaultModelRoute: "Gemini 2.5 Flash Multimodal Vision",
    verificationLevel: "STANDARD",
    canHandleOffline: false
  },
  "Planning & Decomposer Agent": {
    role: "Planning & Decomposer Agent",
    name: "Planning & Architecture Specialist",
    badge: "V121-Planner",
    description: "Breaks complex multi-step objectives into structured DAG tasks with checkpoints.",
    primaryCapabilities: ["DECOMPOSITION", "MILESTONE_PLANNING", "DEPENDENCY_ANALYSIS"],
    supportedIntents: ["TASK", "AUTOMATION"],
    defaultModelRoute: "Claude 3.7 Sonnet / Architectural Reasoning",
    verificationLevel: "STANDARD",
    canHandleOffline: true
  },
  "Task Automation Agent": {
    role: "Task Automation Agent",
    name: "Task Automation Specialist",
    badge: "V121-Task",
    description: "Executes structured workflows, alarms, schedules, and automation routines.",
    primaryCapabilities: ["WORKFLOW_EXECUTION", "ALARM_SCHEDULING", "STEP_MONITORING"],
    supportedIntents: ["TASK", "AUTOMATION"],
    defaultModelRoute: "Sovereign Local Task Engine",
    verificationLevel: "STANDARD",
    canHandleOffline: true
  },
  "Code & Software Engineer": {
    role: "Code & Software Engineer",
    name: "Code Engineering Specialist",
    badge: "V121-Code",
    description: "TypeScript, JavaScript, Android Kotlin architecture, bug diagnosis, and AST verification.",
    primaryCapabilities: ["CODE_SYNTHESIS", "BUG_DIAGNOSTICS", "AST_PARSING", "LINT_VERIFICATION"],
    supportedIntents: ["CODE", "CALCULATION"],
    defaultModelRoute: "Claude 3.7 Sonnet / DeepSeek-V3",
    verificationLevel: "RIGOROUS",
    canHandleOffline: true
  },
  "Memory & Context Agent": {
    role: "Memory & Context Agent",
    name: "Memory & Context Specialist",
    badge: "V121-Memory",
    description: "Credential-scrubbed fact indexing, episodic context ranking, and memory retrieval.",
    primaryCapabilities: ["MEMORY_INDEXING", "CREDENTIAL_SCRUBBING", "CONTEXT_RANKING"],
    supportedIntents: ["MEMORY", "FOLLOW_UP"],
    defaultModelRoute: "Memory V3 / Local Encrypted Store",
    verificationLevel: "STANDARD",
    canHandleOffline: true
  },
  "Truth & Verification Agent": {
    role: "Truth & Verification Agent",
    name: "Truth & Verification Specialist",
    badge: "V121-Truth",
    description: "Empirical verification, anti-hallucination enforcement, and factual claim validation.",
    primaryCapabilities: ["OUTPUT_VERIFICATION", "EVIDENCE_VALIDATION", "HALLUCINATION_DETECTION"],
    supportedIntents: ["SYSTEM_STATUS", "SECURITY"],
    defaultModelRoute: "Truth Verification Engine / Multi-Source Check",
    verificationLevel: "RIGOROUS",
    canHandleOffline: true
  },
  "Device Control Agent": {
    role: "Device Control Agent",
    name: "Device Control Specialist",
    badge: "V121-Device",
    description: "Battery telemetry, flashlight/torch, Wi-Fi status, volume, and Android bridge hooks.",
    primaryCapabilities: ["BATTERY_MONITORING", "HARDWARE_BRIDGE", "DEVICE_SETTINGS"],
    supportedIntents: ["DEVICE", "SYSTEM_STATUS"],
    defaultModelRoute: "Native Android Bridge & Web APIs",
    verificationLevel: "STANDARD",
    canHandleOffline: true
  },
  "Deep Research Agent": {
    role: "Deep Research Agent",
    name: "Deep Research Specialist",
    badge: "V121-Research",
    description: "Grounded technical research, multi-source cross-referencing, and comparative syntheses.",
    primaryCapabilities: ["WEB_SEARCH", "TECHNICAL_SYNTHESIS", "CITATION_CROSSCHECK"],
    supportedIntents: ["RESEARCH", "QUESTION"],
    defaultModelRoute: "Gemini 2.5 Pro (Grounded Search)",
    verificationLevel: "RIGOROUS",
    canHandleOffline: false
  },
  "Image Studio Agent": {
    role: "Image Studio Agent",
    name: "Generative Studio Specialist",
    badge: "V121-Image",
    description: "High-fidelity visual generation, prompt translation, style transfer, and canvas editing.",
    primaryCapabilities: ["IMAGE_GENERATION", "CANVAS_EDITING", "PROMPT_ENHANCEMENT"],
    supportedIntents: ["IMAGE"],
    defaultModelRoute: "Imagen 3 / Gemini Image Studio",
    verificationLevel: "STANDARD",
    canHandleOffline: false
  },
  "Security & Guardrail Agent": {
    role: "Security & Guardrail Agent",
    name: "Security & Guardrail Specialist",
    badge: "V121-Security",
    description: "Hardware killswitch enforcement, risk classification, approval tokens, and zero-bypass gating.",
    primaryCapabilities: ["EMERGENCY_KILLSWITCH", "APPROVAL_TOKEN_ISSUANCE", "RISK_AUDIT"],
    supportedIntents: ["SECURITY", "EMERGENCY"],
    defaultModelRoute: "Sovereign Local Hardware Killswitch & Gate",
    verificationLevel: "RIGOROUS",
    canHandleOffline: true
  },
  "Self-Recovery Agent": {
    role: "Self-Recovery Agent",
    name: "Self-Recovery Specialist",
    badge: "V121-Recovery",
    description: "Graceful fallback execution, error checkpointing, and unhandled exception recovery.",
    primaryCapabilities: ["CIRCUIT_BREAKER", "FALLBACK_ROUTING", "ERROR_RECOVERY"],
    supportedIntents: ["UNKNOWN", "SYSTEM_STATUS"],
    defaultModelRoute: "Sovereign Resilient Fallback Engine",
    verificationLevel: "STANDARD",
    canHandleOffline: true
  }
};

/**
 * Classifies an incoming text prompt into one of the 17 Canonical Sovereign Intents.
 */
export function classifySovereignIntent(prompt: string): SovereignIntent {
  const trimmed = prompt.trim();
  const lower = trimmed.toLowerCase();

  // 1. EMERGENCY STOP (Top Priority Safety Protocol)
  if (
    lower.includes("emergency stop") ||
    lower.includes("kill switch") ||
    lower.includes("sab band karo") ||
    lower.includes("sab kuch band karo") ||
    lower.includes("stop all actions") ||
    lower.includes("stop everything") ||
    lower.includes("abort mission") ||
    lower.includes("ruk jao") ||
    lower.includes("abort all")
  ) {
    return "EMERGENCY";
  }

  // 2. CONTEXTUAL FOLLOW-UP
  if (
    lower === "kro" ||
    lower === "karo" ||
    lower === "kar" ||
    lower === "haan" ||
    lower === "ha" ||
    lower === "yes" ||
    lower === "continue" ||
    lower === "aage batao" ||
    lower === "aage" ||
    lower === "next" ||
    lower === "detail me samjhao" ||
    lower === "detail mein batao" ||
    lower === "isko check karo" ||
    lower === "cancel" ||
    lower === "nahi"
  ) {
    return "FOLLOW_UP";
  }

  // 3. SYSTEM STATUS & DIAGNOSTICS
  if (
    lower.includes("system status") ||
    lower.includes("status batao") ||
    lower.includes("diagnostics") ||
    lower.includes("system health") ||
    lower.includes("telemetry") ||
    lower.includes("health check") ||
    lower.includes("nodes nominal") ||
    lower.includes("kaunsa model") ||
    lower.includes("active agent") ||
    lower.includes("active model")
  ) {
    return "SYSTEM_STATUS";
  }

  // 4. SECURITY & PERMISSIONS
  if (
    lower.includes("security audit") ||
    lower.includes("security gate") ||
    lower.includes("permission check") ||
    lower.includes("approval token") ||
    lower.includes("zero-bypass") ||
    lower.includes("credentials") ||
    lower.includes("sandbox check")
  ) {
    return "SECURITY";
  }

  // 5. DEVICE CONTROL & TELEMETRY
  if (
    lower.includes("battery") ||
    lower.includes("torch") ||
    lower.includes("flashlight") ||
    lower.includes("wifi") ||
    lower.includes("bluetooth") ||
    lower.includes("volume") ||
    lower.includes("brightness") ||
    lower.includes("phone call") ||
    lower.includes("call lagao") ||
    lower.includes("dial") ||
    lower.includes("sms")
  ) {
    return "DEVICE";
  }

  // 6. VISION & SCREEN
  if (
    lower.includes("screen dekho") ||
    lower.includes("screenshot") ||
    lower.includes("ocr") ||
    lower.includes("photo check karo") ||
    lower.includes("camera capture") ||
    lower.includes("visual inspect") ||
    (lower.includes("vision") && !lower.includes("mission"))
  ) {
    return "VISION";
  }

  // 7. IMAGE GENERATION & STUDIO
  if (
    lower.includes("image bnao") ||
    lower.includes("image banao") ||
    lower.includes("photo banao") ||
    lower.includes("tasveer banao") ||
    lower.includes("draw an image") ||
    lower.includes("open image studio") ||
    (lower.includes("image") && (lower.includes("generate") || lower.includes("create") || lower.includes("draw")))
  ) {
    return "IMAGE";
  }

  // 8. CODE & SOFTWARE ENGINEERING
  if (
    lower.includes("python") ||
    lower.includes("typescript") ||
    lower.includes("kotlin") ||
    lower.includes("javascript") ||
    lower.includes("write code") ||
    lower.includes("code likho") ||
    lower.includes("code bnao") ||
    lower.includes("code banao") ||
    lower.includes("bug fix") ||
    lower.includes("bugs batao") ||
    lower.includes("syntax error") ||
    lower.includes("refactor") ||
    lower.includes("function likho") ||
    lower.includes("api endpoint banao")
  ) {
    return "CODE";
  }

  // 9. CALCULATION & MATH
  if (
    /^\s*(\d+[\s\+\-\*\/\%\^\(\)]+)+\d+\s*$/.test(prompt) ||
    lower.includes("calculate") ||
    lower.includes("hisaab") ||
    lower.includes("kitna hua") ||
    lower.includes("kitna hai") && /\d+/.test(lower) ||
    lower.includes("plus") ||
    lower.includes("minus") ||
    lower.includes("multiply") ||
    lower.includes("divide")
  ) {
    return "CALCULATION";
  }

  // 10. VOICE & ACOUSTICS
  if (
    lower.includes("voice change") ||
    lower.includes("aawaz") ||
    lower.includes("awaz") ||
    lower.includes("speech rate") ||
    lower.includes("pitch") ||
    lower.includes("female voice") ||
    lower.includes("mute") ||
    lower.includes("unmute")
  ) {
    return "VOICE";
  }

  // 11. MEMORY & CONTEXT
  if (
    lower.includes("yaad rakho") ||
    lower.includes("remember that") ||
    lower.includes("save to memory") ||
    lower.includes("meri memories") ||
    lower.includes("forget that") ||
    lower.includes("memory clear") ||
    lower.includes("mera naam kya hai") ||
    lower.includes("what is my name")
  ) {
    return "MEMORY";
  }

  // 12. TASK & WORKFLOWS
  if (
    lower.includes("task banao") ||
    lower.includes("create task") ||
    lower.includes("schedule") ||
    lower.includes("alarm lagao") ||
    lower.includes("reminder") ||
    lower.includes("workout reminder") ||
    lower.includes("todo list")
  ) {
    return "TASK";
  }

  // 13. AUTOMATION & DAGS
  if (
    lower.includes("automate") ||
    lower.includes("pipeline") ||
    lower.includes("workflow") ||
    lower.includes("cron job") ||
    lower.includes("auto sync")
  ) {
    return "AUTOMATION";
  }

  // 14. DEEP RESEARCH
  if (
    lower.includes("research") ||
    lower.includes("search web") ||
    lower.includes("search online") ||
    lower.includes("latest news") ||
    lower.includes("compare") ||
    lower.includes("difference between") ||
    lower.includes("farq kya hai") ||
    lower.includes("citations")
  ) {
    return "RESEARCH";
  }

  // 15. QUESTIONS
  if (
    lower.startsWith("kya ") ||
    lower.startsWith("kaise ") ||
    lower.startsWith("kyun ") ||
    lower.startsWith("what ") ||
    lower.startsWith("how ") ||
    lower.startsWith("why ") ||
    lower.startsWith("who ") ||
    lower.endsWith("?")
  ) {
    return "QUESTION";
  }

  // 16. GENERAL CONVERSATION
  if (
    lower.includes("hello") ||
    lower.includes("hi") ||
    lower.includes("namaste") ||
    lower.includes("kaise ho") ||
    lower.includes("good morning") ||
    lower.includes("good evening") ||
    lower.includes("thank you") ||
    lower.includes("shukriya") ||
    lower.includes("dhanyawad") ||
    lower.length < 30
  ) {
    return "CONVERSATION";
  }

  return "UNKNOWN";
}

/**
 * Evaluates the complexity of a task: LIGHT, MEDIUM, COMPLEX, SPECIALIZED.
 * Principle: LIGHT tasks must NOT incur unnecessary multi-agent planning overhead.
 */
export function evaluateTaskComplexity(prompt: string, intent: SovereignIntent): TaskComplexity {
  const lower = prompt.toLowerCase();

  // SPECIALIZED domain tasks
  if (
    intent === "VISION" ||
    intent === "IMAGE" ||
    intent === "DEVICE" ||
    intent === "EMERGENCY" ||
    intent === "SECURITY"
  ) {
    return "SPECIALIZED";
  }

  // COMPLEX multi-agent tasks
  if (
    lower.includes("audit") && (lower.includes("code") || lower.includes("security")) ||
    lower.includes("multi-agent") ||
    lower.includes("full review") ||
    lower.includes("deep research") ||
    lower.includes("architectural comparison") ||
    lower.includes("step by step roadmap") ||
    (lower.includes("pipeline") && lower.includes("verify"))
  ) {
    return "COMPLEX";
  }

  // MEDIUM multi-step tasks
  if (
    intent === "CODE" ||
    intent === "AUTOMATION" ||
    intent === "TASK" ||
    intent === "RESEARCH" ||
    prompt.length > 120
  ) {
    return "MEDIUM";
  }

  // LIGHT simple single-agent tasks
  return "LIGHT";
}

/**
 * Determines the security risk level for the request.
 */
export function evaluateSovereignRisk(prompt: string, intent: SovereignIntent): RiskLevel {
  const lower = prompt.toLowerCase();

  const isFilesystemOrStorageTarget =
    /\b(file|folder|directory|dir|database|db|table|account|user|schema|system|partition|volume|disk|drive|repo|all\s+records|document|log)\b/i.test(lower) ||
    /\.[a-z][a-z0-9]{0,5}\b/i.test(lower);

  const isHarmlessFormatting =
    !isFilesystemOrStorageTarget && (
      /\bformat(ting)?\s+(date|code|text|string|table|json|markdown|output|number|timestamp|currency|response|css|html|query)\b/i.test(lower) ||
      /\b(date|code|text|string|table|json|markdown|number|timestamp)\s+format(ting)?\b/i.test(lower) ||
      /\bformat(ting)?\s+(this|the|my)?\s*(code|text|table|date|json|string|data)\b/i.test(lower) ||
      lower === "format date" ||
      lower === "format text"
    );

  const isHarmlessDeletion =
    !isFilesystemOrStorageTarget && (
      lower === "delete draft" ||
      lower === "delete temporary note" ||
      /\b(delete|remove|clear)\s+((a|the|this|that|my)\s+)?(draft|character|char|word|letter|typo|input|scratchpad|buffer|last\s+message|temp\s+cache|temp(orary)?\s+note|temporary\s+text|scratch\s+note|note\s+draft)\b/i.test(lower) ||
      /\b(delete|remove)\s+(a|the)?\s*(draft|typo|word|character|temporary\s+note|temp\s+note)\b/i.test(lower)
    );

  if (isHarmlessFormatting || isHarmlessDeletion) {
    return "LOW";
  }

  const isNonTelephonyCall = /\b(callback|api\s+call|function\s+call|call\s+(a\s+)?(function|method|api|routine|endpoint)|call\s+to\s+action|so-called|recall)\b/i.test(lower);
  const isNonMessageSMS = /\b(protocol|guidelines|what\s+is\s+sms|sms\s+spec)\b/i.test(lower);

  if (
    lower.includes("wipe") ||
    lower.includes("factory reset") ||
    lower.includes("emergency 112") ||
    lower.includes("emergency 911") ||
    lower.includes("format partition") ||
    lower.includes("rm -rf")
  ) {
    return "CRITICAL";
  }

  if (
    (/\b(call|phone|dial)\b/i.test(lower) && !isNonTelephonyCall) ||
    (/\b(sms)\b/i.test(lower) && !isNonMessageSMS) ||
    /\b(send|text)\s+message\b/i.test(lower) ||
    (/\b(delete|purge)\b/i.test(lower) && !isHarmlessDeletion) ||
    lower.includes("lock screen") ||
    lower.includes("whatsapp") ||
    lower.includes("send money")
  ) {
    return "HIGH";
  }

  if (
    lower.includes("camera") ||
    lower.includes("torch") ||
    lower.includes("flashlight") ||
    lower.includes("toggle wifi") ||
    lower.includes("save to memory") ||
    lower.includes("wipe memories")
  ) {
    return "MEDIUM";
  }

  return "LOW";
}
