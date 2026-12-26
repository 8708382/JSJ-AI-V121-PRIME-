import { ModelProfile, ModelTier } from "../../shared/types/v110_3";

export class DynamicModelRouter {
  private static instance: DynamicModelRouter;

  private models: ModelProfile[] = [
    {
      id: "gemini-2.5-flash",
      name: "Gemini 2.5 Flash",
      provider: "gemini",
      tier: "fast",
      costPer1kTokens: 0.015,
      speedMs: 280,
      qualityScore: 88,
      availability: 0.999,
      contextWindow: 1000000,
      supportsVision: true,
      supportsTools: true,
    },
    {
      id: "gemini-2.5-pro",
      name: "Gemini 2.5 Pro (Deep Reasoning)",
      provider: "gemini",
      tier: "reasoning",
      costPer1kTokens: 0.125,
      speedMs: 780,
      qualityScore: 97,
      availability: 0.998,
      contextWindow: 2000000,
      supportsVision: true,
      supportsTools: true,
    },
    {
      id: "gemini-3.7-flash",
      name: "Gemini 3.7 Flash (Hybrid Agentic)",
      provider: "gemini",
      tier: "coding",
      costPer1kTokens: 0.05,
      speedMs: 380,
      qualityScore: 95,
      availability: 0.999,
      contextWindow: 1000000,
      supportsVision: true,
      supportsTools: true,
    },
    {
      id: "gemini-2.5-flash-vision",
      name: "Gemini 2.5 Flash Vision & Screen OCR",
      provider: "gemini",
      tier: "vision",
      costPer1kTokens: 0.025,
      speedMs: 340,
      qualityScore: 92,
      availability: 0.999,
      contextWindow: 1000000,
      supportsVision: true,
      supportsTools: true,
    },
    {
      id: "imagen-3.0",
      name: "Imagen 3.0 Multimodal Studio",
      provider: "gemini",
      tier: "image",
      costPer1kTokens: 0.3,
      speedMs: 1400,
      qualityScore: 96,
      availability: 0.995,
      contextWindow: 4096,
      supportsVision: false,
      supportsTools: false,
    }
  ];

  public static getInstance(): DynamicModelRouter {
    if (!DynamicModelRouter.instance) {
      DynamicModelRouter.instance = new DynamicModelRouter();
    }
    return DynamicModelRouter.instance;
  }

  public getModels(): ModelProfile[] {
    return [...this.models];
  }

  /**
   * Selection Score Formula:
   * Score = (Quality / 100) * (1000 / SpeedMs) * (1 / (Cost + 0.01)) * Availability
   */
  public calculateModelScore(model: ModelProfile): number {
    const qualityWeight = model.qualityScore / 100;
    const speedWeight = Math.min(3, 1000 / Math.max(100, model.speedMs));
    const costWeight = 1 / (model.costPer1kTokens * 10 + 0.1);
    const availabilityWeight = model.availability;
    return Math.round(qualityWeight * speedWeight * costWeight * availabilityWeight * 100);
  }

  /**
   * Route user intent / task requirement to optimal model & fallback
   */
  public routeModel(taskType: string, complexity: "simple" | "moderate" | "complex" | "extreme"): {
    primary: ModelProfile;
    fallback: ModelProfile;
    score: number;
    decisionReason: string;
  } {
    const normalized = taskType.toLowerCase();

    // 1. Image Generation
    if (normalized.includes("image") || normalized.includes("logo") || normalized.includes("banner")) {
      const primary = this.models.find(m => m.tier === "image") || this.models[0];
      const fallback = this.models.find(m => m.tier === "vision") || this.models[0];
      return {
        primary,
        fallback,
        score: this.calculateModelScore(primary),
        decisionReason: "Task involves graphic synthesis; routed to high-resolution generative image model."
      };
    }

    // 2. Vision / Screen / OCR
    if (normalized.includes("screen") || normalized.includes("vision") || normalized.includes("screenshot") || normalized.includes("ocr")) {
      const primary = this.models.find(m => m.tier === "vision") || this.models[0];
      const fallback = this.models.find(m => m.tier === "fast") || this.models[0];
      return {
        primary,
        fallback,
        score: this.calculateModelScore(primary),
        decisionReason: "Visual input detected; routed to high-speed spatial multimodal vision pipeline."
      };
    }

    // 3. Coding
    if (normalized.includes("code") || normalized.includes("program") || normalized.includes("typescript") || normalized.includes("bug")) {
      const primary = this.models.find(m => m.tier === "coding") || this.models[1];
      const fallback = this.models.find(m => m.tier === "reasoning") || this.models[0];
      return {
        primary,
        fallback,
        score: this.calculateModelScore(primary),
        decisionReason: "Software architecture and syntax task; routed to agentic coding-specialized model."
      };
    }

    // 4. Complex Reasoning vs Simple
    if (complexity === "complex" || complexity === "extreme" || normalized.includes("strategy") || normalized.includes("mission")) {
      const primary = this.models.find(m => m.tier === "reasoning") || this.models[0];
      const fallback = this.models.find(m => m.tier === "fast") || this.models[1];
      return {
        primary,
        fallback,
        score: this.calculateModelScore(primary),
        decisionReason: "Multi-tiered causal reasoning requires extended deliberation context."
      };
    }

    // 5. Default fast execution
    const primary = this.models.find(m => m.tier === "fast") || this.models[0];
    const fallback = this.models.find(m => m.tier === "reasoning") || this.models[1];
    return {
      primary,
      fallback,
      score: this.calculateModelScore(primary),
      decisionReason: "Simple intent; prioritized sub-300ms latency and minimal token expenditure."
    };
  }
}
