/**
 * JSJ AI V112 — Intent Engine
 * Dual-speed intent classification, capability extraction, and risk assessment.
 */

import { 
  V112IntentType, 
  ExecutionPath, 
  RiskLevel, 
  IntentClassificationResult 
} from "./types";
import { eventBusV112 } from "./EventBusV112";

export class IntentEngine {
  private static instance: IntentEngine;

  private constructor() {}

  public static getInstance(): IntentEngine {
    if (!IntentEngine.instance) {
      IntentEngine.instance = new IntentEngine();
    }
    return IntentEngine.instance;
  }

  /**
   * Classify user prompt into intent, confidence, riskLevel, and executionPath
   */
  public classify(prompt: string, context?: { hasImage?: boolean; activeTaskId?: string }): IntentClassificationResult {
    const raw = (prompt || "").trim();
    const lower = raw.toLowerCase();

    // Emits classification event
    eventBusV112.emit("COGNITION_STARTED", { promptLength: raw.length });

    // 1. DEVICE CONTROL INTENTS
    if (this.isDeviceCommand(lower)) {
      const isTorch = lower.includes("torch") || lower.includes("flashlight");
      const isPhone = lower.includes("call") || lower.includes("dial") || lower.includes("phone");
      const isNotification = lower.includes("notify") || lower.includes("notification") || lower.includes("alert");
      const isContact = lower.includes("contact");

      const result: IntentClassificationResult = {
        intent: "DEVICE",
        confidence: 0.94,
        requiredCapabilities: ["device_bridge"],
        riskLevel: isPhone ? "MEDIUM" : "LOW",
        executionPath: "FAST", // Simple hardware toggle is fast path
        primaryTool: isTorch ? "torch" : isPhone ? "phone" : isNotification ? "notification" : "contacts",
        extractedParams: {
          action: isTorch ? (lower.includes("off") || lower.includes("band") ? "off" : "on") : undefined,
          target: isPhone ? this.extractPhoneNumber(raw) : undefined
        }
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 2. IMAGE EDIT INTENT (Continuity awareness)
    if (
      (context?.hasImage && (lower.includes("edit") || lower.includes("filter") || lower.includes("background") || lower.includes("iska") || lower.includes("isko") || lower.includes("change color"))) ||
      lower.includes("image edit") || lower.includes("photo edit") || lower.includes("background change") || lower.includes("remove background")
    ) {
      const result: IntentClassificationResult = {
        intent: "IMAGE_EDIT",
        confidence: 0.92,
        requiredCapabilities: ["image_studio", "vision"],
        riskLevel: "LOW",
        executionPath: "DEEP",
        primaryTool: "image_studio_edit",
        extractedParams: {
          prompt: raw,
          operation: lower.includes("background") ? "BACKGROUND_REMOVE" : "OBJECT_MODIFY"
        }
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 3. IMAGE GENERATION INTENT
    if (
      lower.startsWith("create image") || lower.startsWith("generate image") || 
      lower.startsWith("draw ") || lower.includes("image banao") || lower.includes("photo banao") ||
      lower.includes("tasveer banao") || lower.includes("picture banao") || lower.includes("wallpaper")
    ) {
      const result: IntentClassificationResult = {
        intent: "IMAGE_GENERATE",
        confidence: 0.96,
        requiredCapabilities: ["image_studio"],
        riskLevel: "LOW",
        executionPath: "FAST", // Image generation triggers direct tool
        primaryTool: "image_studio_generate",
        extractedParams: { prompt: raw.replace(/^(create image|generate image|image banao|photo banao)\s*:?/i, "").trim() }
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 4. VISION ANALYSIS INTENT
    if (context?.hasImage || lower.includes("what is in this image") || lower.includes("analyze photo") || lower.includes("ye kya hai") || lower.includes("photo me kya")) {
      const result: IntentClassificationResult = {
        intent: "VISION",
        confidence: 0.91,
        requiredCapabilities: ["vision"],
        riskLevel: "LOW",
        executionPath: "FAST",
        primaryTool: "vision_engine"
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 5. MEMORY QUERY / STORE INTENTS
    if (
      lower.includes("yaad hai") || lower.includes("remember") || lower.includes("yaad rakh") || 
      lower.includes("kya tha") || lower.includes("forget") || lower.includes("bhul jao") ||
      lower.includes("recall") || lower.includes("saved notes")
    ) {
      const isForget = lower.includes("forget") || lower.includes("bhul");
      const result: IntentClassificationResult = {
        intent: "MEMORY",
        confidence: 0.93,
        requiredCapabilities: ["memory_brain"],
        riskLevel: isForget ? "MEDIUM" : "LOW",
        executionPath: "FAST",
        primaryTool: isForget ? "memory_forget" : lower.includes("yaad rakh") || lower.includes("remember this") ? "memory_store" : "memory_recall"
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 6. RESEARCH & WEB EXPLORATION INTENTS
    if (
      lower.includes("latest news") || lower.includes("internet par") || lower.includes("search web") ||
      lower.includes("google search") || lower.includes("research on") || lower.includes("aaj ki khabar") ||
      lower.includes("stock price") || lower.includes("weather in") || lower.includes("kya chal raha hai")
    ) {
      const result: IntentClassificationResult = {
        intent: "RESEARCH",
        confidence: 0.92,
        requiredCapabilities: ["web_search", "verification"],
        riskLevel: "LOW",
        executionPath: "DEEP", // Research usually involves multi-source verification
        primaryTool: "web_search"
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 7. MULTI-STEP TASK / AUTONOMOUS TASKGRAPH
    if (
      lower.includes("comparison table") || lower.includes("plan a ") || lower.includes("banao step by step") ||
      lower.includes("multi-step") || lower.includes("workflow") || lower.includes("roadmap") ||
      (lower.includes("research") && lower.includes("table")) || lower.includes("autonomous task")
    ) {
      const result: IntentClassificationResult = {
        intent: "TASK",
        confidence: 0.95,
        requiredCapabilities: ["task_graph", "web_search", "verification"],
        riskLevel: "LOW",
        executionPath: "DEEP",
        primaryTool: "task_graph_engine"
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 8. CODE INTELLIGENCE INTENTS
    if (
      lower.includes("function") || lower.includes("code") || lower.includes("typescript") || 
      lower.includes("javascript") || lower.includes("python") || lower.includes("bug") ||
      lower.includes("refactor") || lower.includes("debug") || lower.includes("api endpoint") ||
      lower.includes("class ") || lower.includes("component") || lower.includes("sql query")
    ) {
      const isHighComplexity = lower.includes("architecture") || lower.includes("refactor entire") || lower.includes("full stack") || lower.includes("debug error");
      const result: IntentClassificationResult = {
        intent: "CODE",
        confidence: 0.94,
        requiredCapabilities: ["code_agent", "verification"],
        riskLevel: "LOW",
        executionPath: isHighComplexity ? "DEEP" : "FAST",
        primaryTool: "code_agent"
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 9. COMPLEX REASONING
    if (
      lower.includes("why ") || lower.includes("analyze ") || lower.includes("compare ") ||
      lower.includes("pros and cons") || lower.includes("explain in detail") || lower.includes("derive ") ||
      lower.includes("solve equation") || lower.includes("proof")
    ) {
      const result: IntentClassificationResult = {
        intent: "REASONING",
        confidence: 0.89,
        requiredCapabilities: ["reasoning_engine"],
        riskLevel: "LOW",
        executionPath: "DEEP"
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 10. SYSTEM & SETTINGS
    if (lower.includes("settings") || lower.includes("api key") || lower.includes("system status") || lower.includes("kill switch") || lower.includes("diagnostics")) {
      const isKillSwitch = lower.includes("kill switch") || lower.includes("factory reset");
      const result: IntentClassificationResult = {
        intent: isKillSwitch ? "SYSTEM" : "SETTINGS",
        confidence: 0.95,
        requiredCapabilities: ["system_diagnostics"],
        riskLevel: isKillSwitch ? "HIGH" : "LOW",
        executionPath: "FAST",
        requiresConfirmation: isKillSwitch,
        confirmationReason: isKillSwitch ? "Activating Kill Switch will freeze all autonomous execution loops immediately." : undefined
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 11. GREETINGS & SHORT CONVERSATION (FAST PATH)
    if (
      /^(hi|hello|hey|namaste|kem cho|good morning|good evening|kaise ho|who are you|kya haal hai|sup|yo)[.!?]?$/i.test(lower) ||
      raw.length < 25 && !raw.includes("?")
    ) {
      const result: IntentClassificationResult = {
        intent: "CHAT",
        confidence: 0.98,
        requiredCapabilities: ["fast_chat"],
        riskLevel: "LOW",
        executionPath: "FAST"
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // 12. BASIC QUESTIONS & CALCULATIONS
    if (this.isSimpleMath(lower) || (lower.startsWith("what is ") && raw.length < 50)) {
      const result: IntentClassificationResult = {
        intent: "QUESTION",
        confidence: 0.91,
        requiredCapabilities: ["computation"],
        riskLevel: "LOW",
        executionPath: "FAST"
      };
      eventBusV112.emit("INTENT_DETECTED", result);
      return result;
    }

    // DEFAULT SAFE INTERPRETATION
    const defaultResult: IntentClassificationResult = {
      intent: raw.endsWith("?") ? "QUESTION" : "CHAT",
      confidence: 0.75,
      requiredCapabilities: ["general_chat"],
      riskLevel: "LOW",
      executionPath: raw.length > 200 ? "DEEP" : "FAST"
    };

    eventBusV112.emit("INTENT_DETECTED", defaultResult);
    return defaultResult;
  }

  private isDeviceCommand(text: string): boolean {
    return (
      text.includes("torch") ||
      text.includes("flashlight") ||
      text.includes("phone call") ||
      text.includes("dial ") ||
      text.includes("send notification") ||
      text.includes("pick contact") ||
      text.includes("battery level") ||
      text.includes("device info")
    );
  }

  private extractPhoneNumber(text: string): string | undefined {
    const match = text.match(/(\+?\d{1,4}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?[\d]{3}[-.\s]?[\d]{4,6}/);
    return match ? match[0].trim() : undefined;
  }

  private isSimpleMath(text: string): boolean {
    return /^[\d\s\+\-\*\/\^\(\)\.x]+$/.test(text) || /\b(calculate|sum|add|multiply|divide|square root of)\b/i.test(text);
  }
}

export const intentEngine = IntentEngine.getInstance();
