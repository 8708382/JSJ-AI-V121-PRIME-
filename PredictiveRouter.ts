/**
 * JSJ AI V115 — Predictive Router & Fast Path Classifier
 * Classifies incoming intents with sub-millisecond heuristics and chooses
 * the minimal reliable execution pathway.
 */

import { V115RequestComplexity } from "../types";
import { RoutingTelemetry } from "./RoutingTelemetry";
import { v115EventBus } from "../V115EventBus";

export class PredictiveRouter {
  public static classify(input: string): {
    complexity: V115RequestComplexity;
    isFastPath: boolean;
    latencyMs: number;
    recommendedModel: string;
    targetAgents: string[];
  } {
    const t0 = performance.now();
    const text = input.trim();
    const words = text.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const lower = text.toLowerCase();

    let complexity: V115RequestComplexity = "NORMAL";
    let isFastPath = false;
    let recommendedModel = "gemini-2.5-flash";
    let targetAgents: string[] = ["CHAT_AGENT"];

    // 1. FAST PATH CHECK: Math, basic definitions, greetings, simple queries
    const isMathOrSimple = /^(hi|hello|hey|namaste|hlo|kaise ho|what is \d+[\+\-\*\/]\d+|\d+[\+\-\*\/]\d+|time|who are you|kya haal hai)$/i.test(lower);
    if (wordCount <= 4 && (isMathOrSimple || /^\d+\s*[\+\-\*\/]\s*\d+$/.test(lower))) {
      complexity = "SIMPLE";
      isFastPath = true;
      recommendedModel = "gemini-2.5-flash";
      targetAgents = ["CHAT_AGENT"];
    }
    // 2. CROSS-DOMAIN WORKFLOWS
    else if (
      (/research|find|search|jaankari/i.test(lower) && /code|script|build|program|banao/i.test(lower)) ||
      (/research|analysis/i.test(lower) && /image|photo|visual|picture|chart/i.test(lower)) ||
      (/vision|screenshot|photo/i.test(lower) && /code|fix|refactor/i.test(lower))
    ) {
      complexity = "CROSS_DOMAIN";
      recommendedModel = "gemini-2.5-pro";
      targetAgents = ["PLANNING_AGENT", "RESEARCH_AGENT", "CODE_AGENT", "CROSS_DOMAIN_AGENT", "QUALITY_CONTROL_AGENT"];
    }
    // 3. FULL AUTONOMOUS MULTI-STAGE
    else if (
      /build\s+a\s+complete|architect\s+a|end\s+to\s+end|comprehensive\s+report|autonomous|plan\s+and\s+execute/i.test(lower) ||
      (wordCount > 25 && /and\s+then|after\s+that|phir\s+uske\s+baad/i.test(lower))
    ) {
      complexity = "AUTONOMOUS";
      recommendedModel = "gemini-2.5-pro";
      targetAgents = ["PLANNING_AGENT", "TASK_AGENT", "RESEARCH_AGENT", "CODE_AGENT", "QUALITY_CONTROL_AGENT", "VERIFICATION_AGENT"];
    }
    // 4. MULTI-STEP
    else if (
      /step\s+by\s+step|compare\s+and\s+contrast|plan\s+this|test\s+and\s+fix|pehle.*phir/i.test(lower) ||
      wordCount > 18
    ) {
      complexity = "MULTI_STEP";
      recommendedModel = "gemini-2.5-flash";
      targetAgents = ["PLANNING_AGENT", "TASK_AGENT", "REASONING_AGENT", "VERIFICATION_AGENT"];
    }
    // 5. CODING
    else if (
      /write\s+code|function|debug|fix\s+bug|typescript|javascript|python|kotlin|react|css|sql|api\s+route|regex/i.test(lower)
    ) {
      complexity = "CODING";
      recommendedModel = "gemini-2.5-flash";
      targetAgents = ["CODE_AGENT", "VERIFICATION_AGENT"];
    }
    // 6. RESEARCH & WEB
    else if (
      /research|search\s+for|latest\s+news|find\s+sources|citations|compare\s+competitors|batao\s+search\s+karke/i.test(lower)
    ) {
      complexity = "RESEARCH";
      recommendedModel = "gemini-2.5-flash";
      targetAgents = ["RESEARCH_AGENT", "EVIDENCE_AGENT", "VERIFICATION_AGENT"];
    }
    // 7. VISION / SCREENSHOT
    else if (
      /look\s+at\s+this|analyze\s+image|in\s+this\s+screenshot|photo\s+me\s+kya\s+hai|describe\s+image/i.test(lower)
    ) {
      complexity = "VISION";
      recommendedModel = "gemini-2.5-flash";
      targetAgents = ["VISION_AGENT", "REASONING_AGENT"];
    }
    // 8. IMAGE GENERATION / EDITING
    else if (
      /generate\s+image|create\s+image|draw|illustration|isme\s+moon\s+add\s+karo|background\s+hatao|hd\s+karo|photo\s+banao/i.test(lower)
    ) {
      complexity = "IMAGE";
      recommendedModel = "gemini-2.5-flash";
      targetAgents = ["IMAGE_AGENT", "VERIFICATION_AGENT"];
    }
    // 9. DEVICE / ANDROID
    else if (
      /torch\s+on|torch\s+off|camera\s+open|battery\s+status|notification|device\s+info|flashlight/i.test(lower)
    ) {
      complexity = "DEVICE";
      recommendedModel = "gemini-2.5-flash";
      targetAgents = ["DEVICE_AGENT", "SECURITY_AGENT"];
    }
    // 10. COMPLEX COGNITIVE
    else if (
      wordCount > 10 ||
      /explain\s+in\s+depth|why\s+does|how\s+exactly|kaise\s+kaam\s+karta\s+hai/i.test(lower)
    ) {
      complexity = "COMPLEX";
      recommendedModel = "gemini-2.5-pro";
      targetAgents = ["REASONING_AGENT", "VERIFICATION_AGENT"];
    }

    const latencyMs = Math.round((performance.now() - t0) * 100) / 100;

    RoutingTelemetry.record({
      complexity,
      selectedProvider: "gemini",
      selectedModel: recommendedModel,
      decisionLatencyMs: latencyMs,
      circuitTripped: false
    });

    v115EventBus.publish({
      type: "INTENT_DETECTED",
      action: `Predictive router classified prompt as '${complexity}' in ${latencyMs}ms (${isFastPath ? "FAST PATH" : "SWARM"})`,
      status: "INFO",
      metadata: { complexity, isFastPath, latencyMs, targetAgents }
    });

    return {
      complexity,
      isFastPath,
      latencyMs,
      recommendedModel,
      targetAgents
    };
  }
}
