/**
 * JSJ AI V113 — UltraFastRouter
 * Sub-millisecond intent classification and adaptive reasoning depth selection.
 * Categorizes requests into Level 0 (Instant), Level 1 (Normal), Level 2 (Deep), Level 3 (Complex / DAG).
 */

import {
  IntentClassificationV113,
  V113IntentType,
  ReasoningLevel,
  ExecutionPathV113,
  RiskLevelV113
} from "./types";
import { v113EventBus } from "./V113EventBus";

export class UltraFastRouter {
  private static instance: UltraFastRouter;

  private constructor() {}

  public static getInstance(): UltraFastRouter {
    if (!UltraFastRouter.instance) {
      UltraFastRouter.instance = new UltraFastRouter();
    }
    return UltraFastRouter.instance;
  }

  /**
   * Fast rule-based & regex heuristics (< 2ms)
   */
  public route(input: string, hasAttachedImage: boolean = false): IntentClassificationV113 {
    const t0 = performance.now();
    const raw = input.trim();
    const text = raw.toLowerCase();

    // 1. Check for attached image first
    if (hasAttachedImage) {
      const decision: IntentClassificationV113 = {
        intent: "VISION",
        confidence: 0.98,
        reasoningLevel: 2,
        executionPath: "DEEP",
        requiredCapabilities: ["VISION", "MULTIMODAL"],
        riskLevel: "LOW",
        requiresConfirmation: false,
        primaryTool: "analyze_image"
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    // 2. LEVEL 0 (Instant) — Greetings, basic math, simple device toggles
    const isGreeting = /^(hi|hello|hey|namaste|salaam|good morning|good evening|kaise ho|who are you|kya haal hai)[.!?]*$/i.test(text);
    if (isGreeting) {
      const decision: IntentClassificationV113 = {
        intent: "CHAT",
        confidence: 0.99,
        reasoningLevel: 0,
        executionPath: "FAST",
        requiredCapabilities: ["FAST_CHAT"],
        riskLevel: "LOW",
        requiresConfirmation: false
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    const isMath = /^[\d\s+\-*/().%^=]+$/i.test(raw) || /^(what is|calculate|solve|batao)?\s*(\d+\s*[\+\-\*\/]\s*\d+)/i.test(raw);
    if (isMath && raw.length < 50) {
      const decision: IntentClassificationV113 = {
        intent: "QUESTION",
        confidence: 0.99,
        reasoningLevel: 0,
        executionPath: "FAST",
        requiredCapabilities: ["FAST_CHAT"],
        riskLevel: "LOW",
        requiresConfirmation: false
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    // Torch / Flashlight Device Command
    if (text.includes("torch") || text.includes("flashlight") || text.includes("light on") || text.includes("light off")) {
      const decision: IntentClassificationV113 = {
        intent: "DEVICE",
        confidence: 0.97,
        reasoningLevel: 0,
        executionPath: "FAST",
        requiredCapabilities: ["TOOL_USE"],
        riskLevel: "LOW",
        requiresConfirmation: false,
        primaryTool: "torch"
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    // 3. LEVEL 3 (Complex / Multi-step) — Complex workflow, research, multi-provider competition, architecture
    const isWorkflowOrTask =
      text.includes("workflow") ||
      text.includes("task graph") ||
      text.includes("multi-step") ||
      text.includes("dag") ||
      text.includes("autonomous plan") ||
      (text.includes("step 1") && text.includes("step 2"));

    const isResearch =
      text.includes("research") ||
      text.includes("latest news") ||
      text.includes("fact check") ||
      text.includes("gather sources") ||
      text.includes("compare evidence") ||
      text.includes("citations");

    if (isWorkflowOrTask) {
      const decision: IntentClassificationV113 = {
        intent: "TASK",
        confidence: 0.96,
        reasoningLevel: 3,
        executionPath: "DEEP",
        requiredCapabilities: ["DEEP_REASONING", "TOOL_USE"],
        riskLevel: "MEDIUM",
        requiresConfirmation: false,
        primaryTool: "run_task_graph"
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    if (isResearch) {
      const decision: IntentClassificationV113 = {
        intent: "RESEARCH",
        confidence: 0.95,
        reasoningLevel: 3,
        executionPath: "DEEP",
        requiredCapabilities: ["RESEARCH", "TOOL_USE"],
        riskLevel: "LOW",
        requiresConfirmation: false,
        primaryTool: "research"
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    // 4. LEVEL 2 (Deep) — Coding, Image Creation, Image Editing, Complex Reasoning, Critical System Commands
    const isImageGen =
      text.includes("generate image") ||
      text.includes("create image") ||
      text.includes("draw") ||
      text.includes("photo banao") ||
      text.includes("tasveer banao") ||
      text.includes("illustration") ||
      text.includes("wallpaper");

    if (isImageGen) {
      const decision: IntentClassificationV113 = {
        intent: "IMAGE_GENERATE",
        confidence: 0.95,
        reasoningLevel: 2,
        executionPath: "DEEP",
        requiredCapabilities: ["IMAGE"],
        riskLevel: "LOW",
        requiresConfirmation: false,
        primaryTool: "generate_image"
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    const isImageEdit =
      text.includes("edit image") ||
      text.includes("remove background") ||
      text.includes("change style") ||
      text.includes("hd enhance") ||
      text.includes("background change");

    if (isImageEdit) {
      const decision: IntentClassificationV113 = {
        intent: "IMAGE_EDIT",
        confidence: 0.95,
        reasoningLevel: 2,
        executionPath: "DEEP",
        requiredCapabilities: ["IMAGE"],
        riskLevel: "LOW",
        requiresConfirmation: false,
        primaryTool: "edit_image"
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    const isCode =
      text.includes("code") ||
      text.includes("function") ||
      text.includes("typescript") ||
      text.includes("javascript") ||
      text.includes("python") ||
      text.includes("debug") ||
      text.includes("refactor") ||
      text.includes("architecture");

    if (isCode) {
      const decision: IntentClassificationV113 = {
        intent: "CODE",
        confidence: 0.94,
        reasoningLevel: 2,
        executionPath: "DEEP",
        requiredCapabilities: ["CODE", "DEEP_REASONING"],
        riskLevel: "MEDIUM",
        requiresConfirmation: false,
        primaryTool: "generate_code"
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    // Memory operations
    const isMemory =
      text.includes("remember") ||
      text.includes("yaad rakho") ||
      text.includes("forget") ||
      text.includes("bhool jao") ||
      text.includes("my profile");

    if (isMemory) {
      const isDelete = text.includes("forget") || text.includes("bhool");
      const decision: IntentClassificationV113 = {
        intent: "MEMORY",
        confidence: 0.94,
        reasoningLevel: 1,
        executionPath: "FAST",
        requiredCapabilities: ["TOOL_USE"],
        riskLevel: isDelete ? "MEDIUM" : "LOW",
        requiresConfirmation: isDelete,
        confirmationReason: isDelete ? "Remove memory record permanently?" : undefined,
        primaryTool: isDelete ? "forget" : "remember"
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    // High/Critical system actions
    const isKillSwitch = text.includes("kill switch") || text.includes("emergency stop") || text.includes("factory reset");
    if (isKillSwitch) {
      const decision: IntentClassificationV113 = {
        intent: "SYSTEM",
        confidence: 0.99,
        reasoningLevel: 1,
        executionPath: "FAST",
        requiredCapabilities: ["FAST_CHAT"],
        riskLevel: "CRITICAL",
        requiresConfirmation: true,
        confirmationReason: "Emergency Kill Switch will halt autonomous systems immediately."
      };
      this.emitEvent(decision, t0);
      return decision;
    }

    // 5. LEVEL 1 (Normal) — Default conversational QA & explanations
    const decision: IntentClassificationV113 = {
      intent: "CHAT",
      confidence: 0.90,
      reasoningLevel: 1,
      executionPath: raw.length > 120 ? "DEEP" : "FAST",
      requiredCapabilities: ["FAST_CHAT"],
      riskLevel: "LOW",
      requiresConfirmation: false
    };

    this.emitEvent(decision, t0);
    return decision;
  }

  private emitEvent(decision: IntentClassificationV113, t0: number): void {
    const elapsedMs = Math.round((performance.now() - t0) * 100) / 100;
    v113EventBus.emit("INTENT_DETECTED", {
      decision,
      routingLatencyMs: elapsedMs
    });
  }
}

export const ultraFastRouter = UltraFastRouter.getInstance();
