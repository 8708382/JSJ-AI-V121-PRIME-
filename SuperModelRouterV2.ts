/**
 * JSJ AI V113 — SuperModelRouterV2
 * Capability-driven multi-provider AI model routing engine.
 * Dispatches queries to Gemini, OpenAI, Claude, DeepSeek, and Offline Fallback.
 */

import {
  AIModelCapability,
  ProviderConfigV2,
  RoutingDecisionV2,
  ReasoningLevel,
  ExecutionPathV113
} from "./types";
import { v113EventBus } from "./V113EventBus";

export class SuperModelRouterV2 {
  private static instance: SuperModelRouterV2;
  private providers: Map<string, ProviderConfigV2> = new Map();

  private constructor() {
    this.initProviders();
  }

  public static getInstance(): SuperModelRouterV2 {
    if (!SuperModelRouterV2.instance) {
      SuperModelRouterV2.instance = new SuperModelRouterV2();
    }
    return SuperModelRouterV2.instance;
  }

  private initProviders() {
    this.providers.set("gemini", {
      id: "gemini",
      name: "Google Gemini 2.5",
      capabilities: ["FAST_CHAT", "DEEP_REASONING", "CODE", "VISION", "MULTIMODAL", "RESEARCH", "LONG_CONTEXT", "TOOL_USE"],
      available: true,
      priority: 1,
      averageLatencyMs: 140,
      successRate: 0.99,
      rateLimited: false,
      consecutiveErrors: 0
    });

    this.providers.set("openai", {
      id: "openai",
      name: "OpenAI GPT-4o",
      capabilities: ["FAST_CHAT", "DEEP_REASONING", "CODE", "VISION", "MULTIMODAL", "TOOL_USE"],
      available: true,
      priority: 2,
      averageLatencyMs: 420,
      successRate: 0.96,
      rateLimited: false,
      consecutiveErrors: 0
    });

    this.providers.set("claude", {
      id: "claude",
      name: "Anthropic Claude 3.5 Sonnet",
      capabilities: ["DEEP_REASONING", "CODE", "VISION", "LONG_CONTEXT", "RESEARCH"],
      available: true,
      priority: 3,
      averageLatencyMs: 650,
      successRate: 0.95,
      rateLimited: false,
      consecutiveErrors: 0
    });

    this.providers.set("deepseek", {
      id: "deepseek",
      name: "DeepSeek Reasoner R1",
      capabilities: ["DEEP_REASONING", "CODE"],
      available: true,
      priority: 4,
      averageLatencyMs: 780,
      successRate: 0.94,
      rateLimited: false,
      consecutiveErrors: 0
    });

    this.providers.set("offline", {
      id: "offline",
      name: "Sovereign Offline Intelligence",
      capabilities: ["FAST_CHAT", "CODE", "TOOL_USE"],
      available: true,
      priority: 10,
      averageLatencyMs: 5,
      successRate: 1.0,
      rateLimited: false,
      consecutiveErrors: 0
    });
  }

  public getProviders(): ProviderConfigV2[] {
    return Array.from(this.providers.values());
  }

  /**
   * Decide best model and fallback based on required capability and reasoning depth
   */
  public route(
    capability: AIModelCapability,
    level: ReasoningLevel,
    isOffline: boolean = false
  ): RoutingDecisionV2 {
    if (isOffline) {
      return {
        selectedProvider: "offline",
        selectedModel: "sovereign-local-core",
        reasoningLevel: level,
        executionPath: "FAST",
        estimatedLatencyMs: 5,
        rationale: "Network disconnected: Local offline rule engine engaged."
      };
    }

    if (level === 0) {
      // Instant / Fast path -> Gemini Flash or cached model
      return {
        selectedProvider: "gemini",
        selectedModel: "gemini-2.5-flash",
        fallbackProvider: "openai",
        fallbackModel: "gpt-4o-mini",
        reasoningLevel: 0,
        executionPath: "FAST",
        estimatedLatencyMs: 120,
        rationale: "Level 0 Instant Path: Directed to sub-150ms Gemini 2.5 Flash."
      };
    }

    if (level === 1) {
      // Normal QA
      return {
        selectedProvider: "gemini",
        selectedModel: "gemini-2.5-flash",
        fallbackProvider: "openai",
        fallbackModel: "gpt-4o-mini",
        reasoningLevel: 1,
        executionPath: "FAST",
        estimatedLatencyMs: 160,
        rationale: "Level 1 Standard: Ultra-efficient Flash model for rapid conversational QA."
      };
    }

    if (level === 2) {
      // Deep reasoning / code / vision
      if (capability === "VISION" || capability === "MULTIMODAL") {
        return {
          selectedProvider: "gemini",
          selectedModel: "gemini-2.5-flash",
          fallbackProvider: "openai",
          fallbackModel: "gpt-4o",
          reasoningLevel: 2,
          executionPath: "DEEP",
          estimatedLatencyMs: 380,
          rationale: "Multimodal Vision task routed to high-resolution Gemini Flash Vision."
        };
      }

      return {
        selectedProvider: "gemini",
        selectedModel: "gemini-2.5-pro",
        fallbackProvider: "openai",
        fallbackModel: "gpt-4o",
        reasoningLevel: 2,
        executionPath: "DEEP",
        estimatedLatencyMs: 420,
        rationale: "Level 2 Deep Path: High-capacity reasoning model selected."
      };
    }

    // Level 3 — Complex / DAG / Research / Architecture
    return {
      selectedProvider: "gemini",
      selectedModel: "gemini-2.5-pro",
      fallbackProvider: "claude",
      fallbackModel: "claude-3-5-sonnet",
      reasoningLevel: 3,
      executionPath: "DEEP",
      estimatedLatencyMs: 650,
      rationale: "Level 3 Multi-step Complex: Frontier reasoning model with deep chain verification."
    };
  }

  public recordSuccess(providerId: string, latencyMs: number): void {
    const prov = this.providers.get(providerId);
    if (!prov) return;
    prov.consecutiveErrors = 0;
    prov.rateLimited = false;
    prov.averageLatencyMs = Math.round((prov.averageLatencyMs * 0.8) + (latencyMs * 0.2));
    prov.successRate = Math.min(1.0, prov.successRate + 0.01);
  }

  public recordError(providerId: string, isRateLimit: boolean = false): void {
    const prov = this.providers.get(providerId);
    if (!prov) return;
    prov.consecutiveErrors++;
    if (isRateLimit) prov.rateLimited = true;
    prov.successRate = Math.max(0.1, prov.successRate - 0.05);

    v113EventBus.emit("PROVIDER_FAILED", {
      providerId,
      consecutiveErrors: prov.consecutiveErrors,
      rateLimited: prov.rateLimited
    });
  }
}

export const superModelRouterV2 = SuperModelRouterV2.getInstance();
