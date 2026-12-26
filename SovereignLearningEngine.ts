import { LearnedStrategy } from "../../shared/types/v110_4";

export class SovereignLearningEngine {
  private static instance: SovereignLearningEngine;
  private strategies: LearnedStrategy[] = [];

  private constructor() {
    this.seedDefaultStrategies();
  }

  public static getInstance(): SovereignLearningEngine {
    if (!SovereignLearningEngine.instance) {
      SovereignLearningEngine.instance = new SovereignLearningEngine();
    }
    return SovereignLearningEngine.instance;
  }

  private seedDefaultStrategies() {
    this.strategies = [
      {
        id: "strat_coroutine_leak",
        taskType: "Android Coroutine Thread Exception",
        successfulPattern: "Wrap Dispatchers.IO calls in supervisorScope and cancel Job on lifecycle destroy",
        appliedCount: 19,
        successRate: 0.98,
        approvedByHuman: true,
        createdAt: Date.now() - 604800000,
        lastUsed: Date.now() - 3600000,
      },
      {
        id: "strat_token_rate_limit",
        taskType: "API Rate Limit 429 Mitigation",
        successfulPattern: "Fallback to Gemini 2.5 Flash with exponential backoff (250ms -> 1000ms -> 3000ms)",
        appliedCount: 42,
        successRate: 0.96,
        approvedByHuman: true,
        createdAt: Date.now() - 1209600000,
        lastUsed: Date.now() - 7200000,
      },
      {
        id: "strat_vector_hybrid_query",
        taskType: "Cross-Modal Memory Search",
        successfulPattern: "Perform BM25 keyword pre-filter before invoking heavy embedding cosine distance",
        appliedCount: 65,
        successRate: 0.99,
        approvedByHuman: true,
        createdAt: Date.now() - 1814400000,
        lastUsed: Date.now() - 14400000,
      },
      {
        id: "strat_screen_ocr_debounce",
        taskType: "Fast Viewport Stream Analysis",
        successfulPattern: "Debounce OCR calls by 300ms if viewport delta change is below 4% pixel variation",
        appliedCount: 8,
        successRate: 0.92,
        approvedByHuman: false, // Pending human verification!
        createdAt: Date.now() - 86400000,
        lastUsed: Date.now() - 1800000,
      },
    ];
  }

  public getStrategies(): LearnedStrategy[] {
    return [...this.strategies];
  }

  /**
   * Approves a learned strategy so it can be automatically applied to production workflows
   */
  public approveStrategy(id: string): { success: boolean; strategy?: LearnedStrategy } {
    const strat = this.strategies.find((s) => s.id === id);
    if (!strat) return { success: false };
    strat.approvedByHuman = true;
    console.log(`[SOVEREIGN LEARNING] Strategy ${id} verified and approved by operator.`);
    return { success: true, strategy: strat };
  }

  public recordNewPattern(taskType: string, successfulPattern: string): LearnedStrategy {
    const newStrat: LearnedStrategy = {
      id: `strat_${Date.now().toString(36)}`,
      taskType,
      successfulPattern,
      appliedCount: 1,
      successRate: 1.0,
      approvedByHuman: false, // Human-in-the-loop safety rule: Must be tested and approved first!
      createdAt: Date.now(),
      lastUsed: Date.now(),
    };
    this.strategies.unshift(newStrat);
    return newStrat;
  }
}
