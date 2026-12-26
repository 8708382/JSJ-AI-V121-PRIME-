import { MetaRoutingDecision } from "../../shared/types/v110_3";
import { ActionRiskLevel } from "../../shared/types/jsj";
import { DynamicModelRouter } from "./DynamicModelRouter";

export class MetaOrchestrator {
  private static instance: MetaOrchestrator;

  public static getInstance(): MetaOrchestrator {
    if (!MetaOrchestrator.instance) {
      MetaOrchestrator.instance = new MetaOrchestrator();
    }
    return MetaOrchestrator.instance;
  }

  /**
   * Evaluates user goal across 3 dimensions:
   * Complexity, Risk, and Cost, then produces an optimized execution blueprint.
   */
  public evaluateAndPlan(goal: string, estimatedTimeBudgetSec: number = 30): MetaRoutingDecision {
    const text = goal.toLowerCase();

    // 1. Determine Task Complexity
    let complexity: "simple" | "moderate" | "complex" | "extreme" = "simple";
    const wordCount = goal.split(/\s+/).length;
    const isMultiStep = text.includes("and") || text.includes("phir") || text.includes("aur") || text.includes(",") || text.includes("then");

    if (text.includes("world's best") || text.includes("architecture") || text.includes("mission") || wordCount > 25) {
      complexity = "extreme";
    } else if (isMultiStep || text.includes("audit") || text.includes("database") || text.includes("sync")) {
      complexity = "complex";
    } else if (text.includes("analyze") || text.includes("research") || wordCount > 10) {
      complexity = "moderate";
    }

    // 2. Determine Risk
    let estimatedRisk: ActionRiskLevel = "low";
    if (text.includes("delete") || text.includes("wipe") || text.includes("drop") || text.includes("format")) {
      estimatedRisk = "critical";
    } else if (text.includes("send sms") || text.includes("dial") || text.includes("payment") || text.includes("modify setting")) {
      estimatedRisk = "high";
    } else if (text.includes("torch") || text.includes("install") || text.includes("write")) {
      estimatedRisk = "medium";
    }

    // 3. Select Model through Model Router 2.0
    const router = DynamicModelRouter.getInstance();
    const routed = router.routeModel(goal, complexity);

    // 4. Select Primary & Support Agents through Agents Router
    let primaryAgent = "system";
    const supportAgents: string[] = [];

    if (text.includes("code") || text.includes("bug") || text.includes("typescript") || text.includes("api")) {
      primaryAgent = "coding";
      supportAgents.push("system", "research");
    } else if (text.includes("image") || text.includes("logo") || text.includes("design")) {
      primaryAgent = "image";
      supportAgents.push("system");
    } else if (text.includes("torch") || text.includes("battery") || text.includes("phone") || text.includes("wifi")) {
      primaryAgent = "device";
      supportAgents.push("system");
    } else if (text.includes("research") || text.includes("market") || text.includes("search")) {
      primaryAgent = "research";
      supportAgents.push("business");
    } else if (text.includes("business") || text.includes("revenue") || text.includes("cost") || text.includes("strategy")) {
      primaryAgent = "business";
      supportAgents.push("research");
    } else {
      primaryAgent = "system";
      supportAgents.push("research");
    }

    // 5. Tools & Execution Mode (Sequential vs Parallel DAG)
    let executionMode: "sequential" | "parallel_dag" | "hybrid" = "sequential";
    let subTasksCount = 1;

    if (complexity === "extreme" || complexity === "complex") {
      executionMode = "parallel_dag";
      subTasksCount = Math.min(5, Math.max(2, Math.floor(wordCount / 6)));
    } else if (isMultiStep) {
      executionMode = "hybrid";
      subTasksCount = 2;
    }

    // Cost estimation (in USD cents)
    const estimatedCostCents = Math.round((routed.primary.costPer1kTokens * (complexity === "extreme" ? 15 : complexity === "complex" ? 6 : 2)) * 100) / 100;

    return {
      taskComplexity: complexity,
      estimatedRisk,
      estimatedCostCents,
      executionMode,
      selectedModel: routed.primary,
      fallbackModel: routed.fallback,
      primaryAgent,
      supportAgents,
      subTasksCount,
      rationale: `Meta-Orchestrator evaluated complexity as [${complexity.toUpperCase()}] and risk as [${estimatedRisk.toUpperCase()}]. Dispatched ${primaryAgent.toUpperCase()} agent with ${routed.primary.name} in ${executionMode} execution mode.`
    };
  }
}
