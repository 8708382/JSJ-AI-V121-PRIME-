import { AutonomousGoal } from "../typesv40";

export class ObjectiveManager {
  private activeGoals: AutonomousGoal[] = [];

  constructor() {
    this.activeGoals = [
      {
        id: "goal_1",
        title: "Automate SaaS metrics compilation & database synchronization",
        status: "completed",
        progress: 100,
        steps: [
          { id: "step_1_1", description: "Fetch metrics from API route", status: "completed", assignedAgent: "ResearchAgent", result: "Retrieved metrics" },
          { id: "step_1_2", description: "Verify DB schema constraints", status: "completed", assignedAgent: "CodingAgent", result: "Schema verified (PG v15 compatible)" }
        ]
      }
    ];
  }

  public getGoals(): AutonomousGoal[] {
    return this.activeGoals;
  }

  public registerGoal(title: string, steps: { description: string; assignedAgent: string }[]): AutonomousGoal {
    const newGoal: AutonomousGoal = {
      id: `goal_${Date.now()}`,
      title,
      status: "idle",
      progress: 0,
      steps: steps.map((s, idx) => ({
        id: `step_${idx + 1}`,
        description: s.description,
        status: "pending",
        assignedAgent: s.assignedAgent
      }))
    };
    this.activeGoals.push(newGoal);
    return newGoal;
  }

  public updateStepStatus(goalId: string, stepId: string, status: "pending" | "running" | "completed" | "failed", result?: string) {
    const goal = this.activeGoals.find(g => g.id === goalId);
    if (!goal) return;

    const step = goal.steps.find(s => s.id === stepId);
    if (step) {
      step.status = status;
      if (result) step.result = result;
    }

    // Recalculate progress
    const completedCount = goal.steps.filter(s => s.status === "completed").length;
    goal.progress = Math.round((completedCount / goal.steps.length) * 100);

    if (goal.steps.some(s => s.status === "failed")) {
      goal.status = "failed";
    } else if (goal.progress === 100) {
      goal.status = "completed";
    } else {
      goal.status = "running";
    }
  }
}
