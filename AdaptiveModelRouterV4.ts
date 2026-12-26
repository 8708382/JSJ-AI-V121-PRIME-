/**
 * JSJ AI V115 — Adaptive Model Router V4
 * Resilient multi-provider routing with CircuitBreaker V2, graceful fallback chains,
 * and optional multi-model consensus for high-stakes requests.
 */

import { V115RequestComplexity } from "../types";
import { CircuitBreakerV2 } from "./CircuitBreakerV2";
import { ProviderHealthManager } from "./ProviderHealthManager";
import { v115EventBus } from "../V115EventBus";

export interface ModelDecisionV4 {
  provider: "gemini" | "openai" | "claude" | "deepseek" | "offline";
  model: string;
  reasoningLevel: 0 | 1 | 2 | 3;
  fallbackChain: Array<{ provider: string; model: string }>;
  estimatedLatencyMs: number;
  useConsensus?: boolean;
}

export class AdaptiveModelRouterV4 {
  public static route(
    complexity: V115RequestComplexity,
    options?: {
      userPreferredModel?: string;
      forceConsensus?: boolean;
    }
  ): ModelDecisionV4 {
    const isGeminiOk = CircuitBreakerV2.isAllowed("gemini");
    const isOpenAIOk = CircuitBreakerV2.isAllowed("openai");

    let provider: "gemini" | "openai" | "claude" | "deepseek" | "offline" = "gemini";
    let model = "gemini-2.5-flash";
    let reasoningLevel: 0 | 1 | 2 | 3 = 1;
    let estimatedLatencyMs = 350;
    let useConsensus = false;

    if (options?.userPreferredModel) {
      const pref = options.userPreferredModel.toLowerCase();
      if (pref.includes("gpt") && isOpenAIOk) {
        provider = "openai";
        model = options.userPreferredModel;
      } else if (isGeminiOk) {
        provider = "gemini";
        model = options.userPreferredModel;
      } else {
        provider = "offline";
        model = "offline-sovereign-core";
      }
    } else {
      switch (complexity) {
        case "SIMPLE":
          provider = isGeminiOk ? "gemini" : "offline";
          model = "gemini-2.5-flash";
          reasoningLevel = 0;
          estimatedLatencyMs = 220;
          break;
        case "NORMAL":
        case "RESEARCH":
        case "CODING":
        case "VISION":
        case "IMAGE":
        case "DEVICE":
          provider = isGeminiOk ? "gemini" : (isOpenAIOk ? "openai" : "offline");
          model = provider === "openai" ? "gpt-4o-mini" : "gemini-2.5-flash";
          reasoningLevel = 1;
          estimatedLatencyMs = 450;
          break;
        case "COMPLEX":
        case "MULTI_STEP":
          provider = isGeminiOk ? "gemini" : (isOpenAIOk ? "openai" : "offline");
          model = provider === "openai" ? "gpt-4o" : "gemini-2.5-pro";
          reasoningLevel = 2;
          estimatedLatencyMs = 1100;
          break;
        case "AUTONOMOUS":
        case "CROSS_DOMAIN":
          provider = isGeminiOk ? "gemini" : (isOpenAIOk ? "openai" : "offline");
          model = provider === "openai" ? "gpt-4o" : "gemini-2.5-pro";
          reasoningLevel = 3;
          estimatedLatencyMs = 1600;
          if (options?.forceConsensus && isGeminiOk && isOpenAIOk) {
            useConsensus = true;
          }
          break;
      }
    }

    const fallbackChain: Array<{ provider: string; model: string }> = [];
    if (provider === "gemini") {
      if (isOpenAIOk) fallbackChain.push({ provider: "openai", model: "gpt-4o-mini" });
      fallbackChain.push({ provider: "offline", model: "offline-sovereign-core" });
    } else if (provider === "openai") {
      if (isGeminiOk) fallbackChain.push({ provider: "gemini", model: "gemini-2.5-flash" });
      fallbackChain.push({ provider: "offline", model: "offline-sovereign-core" });
    } else {
      fallbackChain.push({ provider: "offline", model: "offline-sovereign-core" });
    }

    v115EventBus.publish({
      type: "MODEL_SELECTED",
      action: `Adaptive Router V4 selected ${provider}:${model} (Reasoning L${reasoningLevel})`,
      status: "INFO",
      metadata: { complexity, provider, model, reasoningLevel, estimatedLatencyMs, useConsensus }
    });

    return {
      provider,
      model,
      reasoningLevel,
      fallbackChain,
      estimatedLatencyMs,
      useConsensus
    };
  }

  public static reportSuccess(provider: string, latencyMs?: number) {
    CircuitBreakerV2.recordSuccess(provider);
    if (latencyMs) {
      ProviderHealthManager.recordLatency(provider, latencyMs);
    }
  }

  public static reportFailure(provider: string, errorMsg: string) {
    CircuitBreakerV2.recordFailure(provider, errorMsg);
  }
}
