import { SimulationPlan, SimulationStep, RiskLevel } from "../../shared/types/v110_4";

export class SimulationEngine {
  private static instance: SimulationEngine;
  private plans: SimulationPlan[] = [];

  private constructor() {
    this.seedDefaultSimulations();
  }

  public static getInstance(): SimulationEngine {
    if (!SimulationEngine.instance) {
      SimulationEngine.instance = new SimulationEngine();
    }
    return SimulationEngine.instance;
  }

  private seedDefaultSimulations() {
    this.plans.push({
      id: "SIM_PLAN_001",
      taskDescription: "Refactor Memory Store to use Vector Hybrid Knowledge Graph",
      createdAt: Date.now() - 3600000,
      overallRisk: "MEDIUM",
      steps: [
        {
          stepNumber: 1,
          actionName: "Inspect Schema & Memory Records",
          target: "src/memory/MemoryStore.ts",
          predictedOutcome: "Loads 450 existing episodic memory objects into staging buffer without mutation.",
          risk: "LOW",
          reversible: true,
        },
        {
          stepNumber: 2,
          actionName: "Construct Graph Relation Edges",
          target: "KnowledgeGraphMemory.ts",
          predictedOutcome: "Derives 120 bidirectional relational edges between user entities and system capabilities.",
          risk: "LOW",
          reversible: true,
        },
        {
          stepNumber: 3,
          actionName: "Migrate State & Checkpoint",
          target: "src/db/sqlite_local.db",
          predictedOutcome: "Writes snapshot to disk and links indices. Requires ~12MB storage allocation.",
          risk: "MEDIUM",
          reversible: true,
        },
        {
          stepNumber: 4,
          actionName: "Hot Reload Memory Engine",
          target: "Kernel Subsystem",
          predictedOutcome: "Restarts in-memory cache daemon. Latency drops from 45ms to 12ms.",
          risk: "MEDIUM",
          reversible: true,
        },
      ],
      projectedStateDiff: [
        "+ Added: 120 KnowledgeGraph Nodes",
        "+ Added: 45 Relationship Edges",
        "~ Modified: Memory Cache Lookup Index (O(n) -> O(1))",
        "~ Memory footprint: +1.2MB RAM",
      ],
      status: "simulated",
    });
  }

  public getPlans(): SimulationPlan[] {
    return [...this.plans];
  }

  public getPlan(id: string): SimulationPlan | undefined {
    return this.plans.find((p) => p.id === id);
  }

  /**
   * Generates a step-by-step Dry-Run prediction of executing any arbitrary task
   */
  public simulateTask(taskDescription: string): SimulationPlan {
    const isDangerous =
      /delete|rm|drop|format|token|secret|root|kill/i.test(taskDescription);
    const isHeavy =
      /refactor|build|compile|migrate|sync|all/i.test(taskDescription);

    let overallRisk: RiskLevel = "LOW";
    if (isDangerous) overallRisk = "HIGH";
    else if (isHeavy) overallRisk = "MEDIUM";

    const steps: SimulationStep[] = [
      {
        stepNumber: 1,
        actionName: "Dry-Run Static Analysis & Permission Verification",
        target: "Sovereign Permission Vault",
        predictedOutcome: "Validates required capability tokens and verifies caller agent sandbox.",
        risk: "LOW",
        reversible: true,
      },
      {
        stepNumber: 2,
        actionName: "Simulate Execution In Virtual Workspace",
        target: "Virtual Memory Sandbox",
        predictedOutcome: `Forecasts system state mutations for query: "${taskDescription.substring(0, 40)}..."`,
        risk: isHeavy ? "MEDIUM" : "LOW",
        reversible: true,
      },
      {
        stepNumber: 3,
        actionName: "Dependency Conflict & Rollback Check",
        target: "Self-Healing Verification Bridge",
        predictedOutcome: "Checks if changes can be cleanly reversed in event of runtime exception.",
        risk: "LOW",
        reversible: true,
      },
      {
        stepNumber: 4,
        actionName: isDangerous ? "Execute Privileged Changes With Confirmation" : "Commit Operations To Working State",
        target: "System Core",
        predictedOutcome: isDangerous
          ? "Modifies sensitive configuration under monitored sandbox guardrails."
          : "Applies requested state updates smoothly.",
        risk: overallRisk,
        reversible: !isDangerous,
      },
    ];

    const projectedStateDiff: string[] = [
      `+ Projected Tasks Scheduled: 1`,
      `~ Estimated Token Cost: ~340 tokens`,
      `~ Rollback Snapshot: AUTO_SNAP_${Date.now().toString(36).toUpperCase()}`,
      `✓ Reversible Safety Score: ${isDangerous ? "70%" : "98%"}`,
    ];

    const plan: SimulationPlan = {
      id: `SIM_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      taskDescription,
      createdAt: Date.now(),
      overallRisk,
      steps,
      projectedStateDiff,
      status: "simulated",
    };

    this.plans.unshift(plan);
    return plan;
  }

  public updatePlanStatus(id: string, status: "executed" | "cancelled" | "modified"): SimulationPlan | null {
    const plan = this.plans.find((p) => p.id === id);
    if (!plan) return null;
    plan.status = status;
    return plan;
  }
}
