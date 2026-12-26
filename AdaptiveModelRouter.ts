/**
 * JSJ AI V114 — Adaptive Model Router V3
 * Intelligent model selection based on task complexity, provider health,
 * latency budgets, circuit breaking, and automated fallbacks.
 */

import { RequestComplexity } from "./types";
import { v114EventBus } from "./V114EventBus";

export interface ModelRouteDecision {
  provider: "gemini" | "openai" | "offline";
  model: string;
  reasoningLevel: 0 | 1 | 2 | 3;
  fallbackChain: Array<{ provider: "gemini" | "openai" | "offline"; model: string }>;
  estimatedLatencyMs: number;
}

interface ProviderHealthTracker {
  failureCount: number;
  lastFailureTime: number;
  isCircuitBroken: boolean;
}

export class AdaptiveModelRouter {
  private static health: Record<string, ProviderHealthTracker> = {
    gemini: { failureCount: 0, lastFailureTime: 0, isCircuitBroken: false },
    openai: { failureCount: 0, lastFailureTime: 0, isCircuitBroken: false }
  };

  private static CIRCUIT_BREAKER_TIMEOUT_MS = 60000; // 1 min cooloff
  private static MAX_FAILURES_BEFORE_TRIP = 3;

  public static route(complexity: RequestComplexity, preferredModel?: string): ModelRouteDecision {
    const isGeminiAvailable = !this.isCircuitBroken("gemini");
    const isOpenAIAvailable = !this.isCircuitBroken("openai");

    let provider: "gemini" | "openai" | "offline" = "gemini";
    let model = "gemini-2.5-flash";
    let reasoningLevel: 0 | 1 | 2 | 3 = 1;
    let estimatedLatencyMs = 450;

    if (preferredModel) {
      if (preferredModel.includes("gpt")) {
        provider = isOpenAIAvailable ? "openai" : "gemini";
        model = preferredModel;
      } else {
        provider = isGeminiAvailable ? "gemini" : "offline";
        model = preferredModel;
      }
    } else {
      switch (complexity) {
        case "SIMPLE":
          provider = isGeminiAvailable ? "gemini" : "offline";
          model = "gemini-2.5-flash";
          reasoningLevel = 0;
          estimatedLatencyMs = 300;
          break;
        case "NORMAL":
          provider = isGeminiAvailable ? "gemini" : "offline";
          model = "gemini-2.5-flash";
          reasoningLevel = 1;
          estimatedLatencyMs = 500;
          break;
        case "COMPLEX":
          provider = isGeminiAvailable ? "gemini" : isOpenAIAvailable ? "openai" : "offline";
          model = isGeminiAvailable ? "gemini-2.5-pro" : "gpt-4o";
          reasoningLevel = 2;
          estimatedLatencyMs = 1200;
          break;
        case "MULTI_STEP":
        case "AUTONOMOUS":
          provider = isGeminiAvailable ? "gemini" : isOpenAIAvailable ? "openai" : "offline";
          model = isGeminiAvailable ? "gemini-2.5-pro" : "gpt-4o";
          reasoningLevel = 3;
          estimatedLatencyMs = 1800;
          break;
      }
    }

    const fallbackChain: Array<{ provider: "gemini" | "openai" | "offline"; model: string }> = [];
    if (provider === "gemini") {
      fallbackChain.push({ provider: "openai", model: "gpt-4o-mini" });
      fallbackChain.push({ provider: "offline", model: "offline-sovereign-core" });
    } else if (provider === "openai") {
      fallbackChain.push({ provider: "gemini", model: "gemini-2.5-flash" });
      fallbackChain.push({ provider: "offline", model: "offline-sovereign-core" });
    } else {
      fallbackChain.push({ provider: "offline", model: "offline-sovereign-core" });
    }

    v114EventBus.publish({
      type: "MODEL_SELECTED",
      action: `Routed to ${provider}:${model} (Reasoning L${reasoningLevel})`,
      status: "INFO",
      metadata: { complexity, provider, model, reasoningLevel, estimatedLatencyMs }
    });

    return {
      provider,
      model,
      reasoningLevel,
      fallbackChain,
      estimatedLatencyMs
    };
  }

  public static recordSuccess(provider: "gemini" | "openai" | "offline") {
    if (provider === "offline") return;
    const tracker = this.health[provider];
    if (tracker) {
      tracker.failureCount = 0;
      tracker.isCircuitBroken = false;
    }
  }

  public static recordFailure(provider: "gemini" | "openai" | "offline") {
    if (provider === "offline") return;
    const tracker = this.health[provider];
    if (tracker) {
      tracker.failureCount += 1;
      tracker.lastFailureTime = Date.now();
      if (tracker.failureCount >= this.MAX_FAILURES_BEFORE_TRIP) {
        tracker.isCircuitBroken = true;
        v114EventBus.publish({
          type: "MODEL_FAILED",
          action: `Circuit breaker tripped for provider ${provider}! Failing over to secondary.`,
          status: "WARNING",
          metadata: { provider, failures: tracker.failureCount }
        });
      }
    }
  }

  private static isCircuitBroken(provider: "gemini" | "openai"): boolean {
    const tracker = this.health[provider];
    if (!tracker) return false;
    if (!tracker.isCircuitBroken) return false;

    // Check if cooldown elapsed
    if (Date.now() - tracker.lastFailureTime > this.CIRCUIT_BREAKER_TIMEOUT_MS) {
      tracker.isCircuitBroken = false;
      tracker.failureCount = 0;
      return false;
    }
    return true;
  }
}
