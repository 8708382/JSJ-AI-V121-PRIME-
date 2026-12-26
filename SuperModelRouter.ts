/**
 * JSJ AI V112 — SuperModelRouter
 * Dynamic multi-provider model selection with real telemetry, adaptive latency tracking, and fallback tiers.
 * Supported: Gemini, OpenAI, Claude, DeepSeek, and Custom API providers.
 */

import { 
  V112IntentType, 
  ExecutionPath, 
  ModelProviderStats, 
  SuperModelRoutingDecision 
} from "./types";
import { eventBusV112 } from "./EventBusV112";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";

const STATS_STORAGE_KEY = "jsj_v112_provider_stats";

export class SuperModelRouter {
  private static instance: SuperModelRouter;
  private stats: Map<string, ModelProviderStats> = new Map();

  private constructor() {
    this.initStats();
  }

  public static getInstance(): SuperModelRouter {
    if (!SuperModelRouter.instance) {
      SuperModelRouter.instance = new SuperModelRouter();
    }
    return SuperModelRouter.instance;
  }

  private initStats(): void {
    const saved = safeGetLocalStorage<Record<string, ModelProviderStats>>(STATS_STORAGE_KEY, {});
    const defaultProviders = [
      { id: "gemini", model: "gemini-2.5-flash", latency: 280 },
      { id: "gemini-pro", model: "gemini-2.5-pro", latency: 650 },
      { id: "openai-mini", model: "gpt-4o-mini", latency: 310 },
      { id: "openai", model: "gpt-4o", latency: 720 },
      { id: "deepseek-chat", model: "deepseek-chat", latency: 450 },
      { id: "deepseek-reasoner", model: "deepseek-reasoner", latency: 890 }
    ];

    for (const p of defaultProviders) {
      if (saved[p.model]) {
        this.stats.set(p.model, saved[p.model]);
      } else {
        this.stats.set(p.model, {
          providerId: p.id,
          model: p.model,
          successCount: 10,
          errorCount: 0,
          successRate: 1.0,
          averageLatencyMs: p.latency,
          lastLatencyMs: p.latency,
          rateLimited: false,
          available: true,
          consecutiveErrors: 0,
          lastTestedAt: new Date().toISOString()
        });
      }
    }
  }

  private persistStats(): void {
    const obj: Record<string, ModelProviderStats> = {};
    this.stats.forEach((val, key) => {
      obj[key] = val;
    });
    safeSetLocalStorage(STATS_STORAGE_KEY, obj);
  }

  /**
   * Records telemetry for a provider model execution
   */
  public recordExecution(model: string, latencyMs: number, success: boolean, isRateLimit: boolean = false): void {
    let stat = this.stats.get(model);
    if (!stat) {
      stat = {
        providerId: model.includes("gemini") ? "gemini" : model.includes("gpt") ? "openai" : "custom",
        model,
        successCount: 0,
        errorCount: 0,
        successRate: 1.0,
        averageLatencyMs: latencyMs,
        lastLatencyMs: latencyMs,
        rateLimited: false,
        available: true,
        consecutiveErrors: 0
      };
      this.stats.set(model, stat);
    }

    stat.lastLatencyMs = latencyMs;
    stat.lastTestedAt = new Date().toISOString();

    if (success) {
      stat.successCount++;
      stat.consecutiveErrors = 0;
      stat.rateLimited = false;
      stat.available = true;
      // Exponential moving average for latency
      stat.averageLatencyMs = Math.round((stat.averageLatencyMs * 0.7) + (latencyMs * 0.3));
    } else {
      stat.errorCount++;
      stat.consecutiveErrors++;
      if (isRateLimit) {
        stat.rateLimited = true;
      }
      if (stat.consecutiveErrors >= 3) {
        stat.available = false;
      }
    }

    const total = stat.successCount + stat.errorCount;
    stat.successRate = total > 0 ? Number((stat.successCount / total).toFixed(2)) : 1.0;
    this.persistStats();
  }

  /**
   * Evaluates intent, execution path, requirements, and live provider stats to select optimal model
   */
  public selectRoute(params: {
    intent: V112IntentType;
    executionPath: ExecutionPath;
    hasVisionInput?: boolean;
    preferredProvider?: string;
    preferredModel?: string;
  }): SuperModelRoutingDecision {
    const { intent, executionPath, hasVisionInput, preferredProvider, preferredModel } = params;

    // 1. User manual override if explicitly set and available
    if (preferredModel && this.stats.get(preferredModel)?.available !== false) {
      const pId = preferredProvider || (preferredModel.includes("gemini") ? "gemini" : "openai");
      const dec: SuperModelRoutingDecision = {
        selectedProvider: pId,
        selectedModel: preferredModel,
        fallbackProvider: pId === "gemini" ? "openai" : "gemini",
        fallbackModel: pId === "gemini" ? "gpt-4o-mini" : "gemini-2.5-flash",
        reason: "User configured model preference",
        executionPath,
        estimatedLatencyMs: this.stats.get(preferredModel)?.averageLatencyMs || 300
      };
      eventBusV112.emit("MODEL_SELECTED", dec);
      return dec;
    }

    // 2. Vision Task: Must select vision capable model
    if (hasVisionInput || intent === "VISION") {
      const dec: SuperModelRoutingDecision = {
        selectedProvider: "gemini",
        selectedModel: "gemini-2.5-flash",
        fallbackProvider: "openai",
        fallbackModel: "gpt-4o-mini",
        reason: "Vision multimodal analysis requested; routing to high-fidelity multimodal vision engine",
        executionPath: "FAST",
        estimatedLatencyMs: 380
      };
      eventBusV112.emit("MODEL_SELECTED", dec);
      return dec;
    }

    // 3. Fast Path: Greetings, short queries, basic calculations, device toggles
    if (executionPath === "FAST") {
      // Check latency between Gemini Flash vs GPT-4o-mini
      const geminiFlashStats = this.stats.get("gemini-2.5-flash");
      const gptMiniStats = this.stats.get("gpt-4o-mini");

      let selectedModel = "gemini-2.5-flash";
      let selectedProvider = "gemini";
      let reason = "Fast-path execution: lowest latency multimodal model selected";

      if (
        gptMiniStats?.available && 
        gptMiniStats.averageLatencyMs < (geminiFlashStats?.averageLatencyMs ?? 999) &&
        !gptMiniStats.rateLimited
      ) {
        selectedModel = "gpt-4o-mini";
        selectedProvider = "openai";
        reason = `Adaptive speed routing: OpenAI GPT-4o-mini currently faster (${gptMiniStats.averageLatencyMs}ms vs ${geminiFlashStats?.averageLatencyMs}ms)`;
      }

      const dec: SuperModelRoutingDecision = {
        selectedProvider,
        selectedModel,
        fallbackProvider: selectedProvider === "gemini" ? "openai" : "gemini",
        fallbackModel: selectedProvider === "gemini" ? "gpt-4o-mini" : "gemini-2.5-flash",
        reason,
        executionPath: "FAST",
        estimatedLatencyMs: this.stats.get(selectedModel)?.averageLatencyMs || 250
      };
      eventBusV112.emit("MODEL_SELECTED", dec);
      return dec;
    }

    // 4. Deep Path: Complex Reasoning, Deep Coding, Architecture, Multi-step Planning
    if (intent === "REASONING" || intent === "CODE" || intent === "TASK" || intent === "RESEARCH") {
      const deepseekStat = this.stats.get("deepseek-reasoner");
      const geminiProStat = this.stats.get("gemini-2.5-pro");

      let selectedModel = "gemini-2.5-pro";
      let selectedProvider = "gemini";
      let reason = "Deep path: high-reasoning capability model with extended context window";

      if (deepseekStat?.available && !deepseekStat.rateLimited && intent === "REASONING") {
        // DeepSeek reasoner available
        selectedModel = "deepseek-reasoner";
        selectedProvider = "deepseek";
        reason = "Deep path: specialized reasoning model selected for STEM/logic task";
      }

      const dec: SuperModelRoutingDecision = {
        selectedProvider,
        selectedModel,
        fallbackProvider: "gemini",
        fallbackModel: "gemini-2.5-flash",
        reason,
        executionPath: "DEEP",
        estimatedLatencyMs: this.stats.get(selectedModel)?.averageLatencyMs || 650
      };
      eventBusV112.emit("MODEL_SELECTED", dec);
      return dec;
    }

    // Default fallback
    const defaultDec: SuperModelRoutingDecision = {
      selectedProvider: "gemini",
      selectedModel: "gemini-2.5-flash",
      fallbackProvider: "openai",
      fallbackModel: "gpt-4o-mini",
      reason: "Standard routing default",
      executionPath: "FAST",
      estimatedLatencyMs: 300
    };
    eventBusV112.emit("MODEL_SELECTED", defaultDec);
    return defaultDec;
  }

  public getAllStats(): ModelProviderStats[] {
    return Array.from(this.stats.values());
  }
}

export const superModelRouter = SuperModelRouter.getInstance();
