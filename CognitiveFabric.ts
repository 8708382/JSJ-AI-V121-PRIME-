/**
 * JSJ AI V115 — Cognitive Fabric
 * Houses ReasoningController, DecisionEngine, ConfidenceEngine, and ResponseSynthesisEngine.
 */

import { V115RequestComplexity, V115AgentRole } from "../types";

export interface CognitiveDecision {
  actionType: "DIRECT_ANSWER" | "DEEP_REASONING" | "TOOL_EXECUTION" | "DAG_WORKFLOW";
  primaryAgent: V115AgentRole;
  participatingAgents: V115AgentRole[];
  confidenceScore: number; // 0.0 to 1.0
  reasoningSteps: string[];
}

export class CognitiveFabric {
  public static decide(
    complexity: V115RequestComplexity,
    isFastPath: boolean,
    hasImageRef: boolean
  ): CognitiveDecision {
    if (isFastPath) {
      return {
        actionType: "DIRECT_ANSWER",
        primaryAgent: "CHAT_AGENT",
        participatingAgents: ["CHAT_AGENT"],
        confidenceScore: 0.98,
        reasoningSteps: ["Fast Path triggered: immediate conversational synthesis."]
      };
    }

    if (hasImageRef || complexity === "IMAGE") {
      return {
        actionType: "TOOL_EXECUTION",
        primaryAgent: "IMAGE_AGENT",
        participatingAgents: ["IMAGE_AGENT", "QUALITY_CONTROL_AGENT", "VERIFICATION_AGENT"],
        confidenceScore: 0.94,
        reasoningSteps: [
          "Active image reference detected.",
          "Route to Image Studio Agent with contextual mask/prompt.",
          "Execute canvas operation and verify result."
        ]
      };
    }

    if (complexity === "RESEARCH") {
      return {
        actionType: "DAG_WORKFLOW",
        primaryAgent: "RESEARCH_AGENT",
        participatingAgents: ["RESEARCH_AGENT", "EVIDENCE_AGENT", "QUALITY_CONTROL_AGENT", "VERIFICATION_AGENT"],
        confidenceScore: 0.92,
        reasoningSteps: [
          "Retrieve verified web sources.",
          "Build EvidenceGraph with Fact/Inference/Opinion mapping.",
          "Synthesize grounded response."
        ]
      };
    }

    if (complexity === "CODING") {
      return {
        actionType: "TOOL_EXECUTION",
        primaryAgent: "CODE_AGENT",
        participatingAgents: ["CODE_AGENT", "QUALITY_CONTROL_AGENT", "VERIFICATION_AGENT"],
        confidenceScore: 0.95,
        reasoningSteps: [
          "Inspect language requirements and dependencies.",
          "Synthesize clean, self-contained implementation.",
          "Perform AST validation and lint checks."
        ]
      };
    }

    if (complexity === "CROSS_DOMAIN" || complexity === "AUTONOMOUS") {
      return {
        actionType: "DAG_WORKFLOW",
        primaryAgent: "CROSS_DOMAIN_AGENT",
        participatingAgents: [
          "PLANNING_AGENT",
          "RESEARCH_AGENT",
          "CODE_AGENT",
          "IMAGE_AGENT",
          "QUALITY_CONTROL_AGENT",
          "VERIFICATION_AGENT"
        ],
        confidenceScore: 0.89,
        reasoningSteps: [
          "Cross-domain synergy needed.",
          "Plan TaskGraph V4 execution DAG.",
          "Execute parallel research/code/image branches.",
          "Perform evidence check and quality review."
        ]
      };
    }

    // Default cognitive reasoning
    return {
      actionType: "DEEP_REASONING",
      primaryAgent: "REASONING_AGENT",
      participatingAgents: ["REASONING_AGENT", "CHAT_AGENT", "VERIFICATION_AGENT"],
      confidenceScore: 0.93,
      reasoningSteps: [
        "Deconstruct user question into core premises.",
        "Formulate analytical response with structured hierarchy.",
        "Verify absence of hallucinations."
      ]
    };
  }

  public static synthesizeResponse(
    rawText: string,
    confidence: number,
    isHinglishOrHindi: boolean
  ): string {
    // Quality check and conversational closing
    let cleaned = rawText.trim();
    if (cleaned.length === 0) {
      return isHinglishOrHindi
        ? "Maaf kijiye, main is request ko poori tarah process nahi kar paya. Kripya dobara try karein."
        : "I was unable to complete this request. Please try again.";
    }
    return cleaned;
  }
}
