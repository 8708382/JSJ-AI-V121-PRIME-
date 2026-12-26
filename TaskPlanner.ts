import { Task, TaskStep } from "../shared/types/jsj";

export class TaskPlanner {
  private static instance: TaskPlanner;

  private constructor() {}

  public static getInstance(): TaskPlanner {
    if (!TaskPlanner.instance) {
      TaskPlanner.instance = new TaskPlanner();
    }
    return TaskPlanner.instance;
  }

  /**
   * Deconstructs a high level objective into sequential specialist agent steps
   */
  public async createPlan(prompt: string, userId: string = "user_sohil"): Promise<Task> {
    const taskId = "TASK-" + Math.floor(11000 + Math.random() * 900);
    const lower = prompt.toLowerCase();

    const steps: TaskStep[] = [];

    if (lower.includes("app") || lower.includes("improve") || lower.includes("code") || lower.includes("plan")) {
      steps.push({
        id: "step_1",
        taskId,
        title: "Analyze Architecture & Identify Bottlenecks",
        agent: "research",
        status: "completed",
        input: { target: prompt },
        output: { detectedOptimizations: ["Refactor Telecom Service", "Add Memory Ranker", "Implement SSE Stream"] },
        retryCount: 0,
        startedAt: new Date().toISOString(),
        completedAt: new Date().toISOString()
      });

      steps.push({
        id: "step_2",
        taskId,
        title: "Synthesize Specialized Agent Logic & Modules",
        agent: "coding",
        status: "running",
        input: { components: ["TaskStore", "ActionEngine", "Orchestrator"] },
        retryCount: 0,
        startedAt: new Date().toISOString()
      });

      steps.push({
        id: "step_3",
        taskId,
        title: "Execute Permission & Risk Tier Sanity Checks",
        agent: "device",
        status: "pending",
        input: { checkTiers: true },
        retryCount: 0
      });

      steps.push({
        id: "step_4",
        taskId,
        title: "Validate Autonomous Execution Output",
        agent: "business",
        status: "pending",
        input: { criteria: "Strict V110.1 Specs" },
        retryCount: 0
      });
    } else {
      steps.push({
        id: "step_1",
        taskId,
        title: "Formulate Strategy & Context Gathering",
        agent: "research",
        status: "completed",
        input: { objective: prompt },
        output: { status: "Strategy formulated" },
        retryCount: 0,
        startedAt: new Date().toISOString(),
        completedAt: new Date().toISOString()
      });

      steps.push({
        id: "step_2",
        taskId,
        title: "Execute Specialist Agent Actions",
        agent: "coding",
        status: "running",
        input: { task: prompt },
        retryCount: 0,
        startedAt: new Date().toISOString()
      });

      steps.push({
        id: "step_3",
        taskId,
        title: "Synthesize Final Deliverable & Report",
        agent: "business",
        status: "pending",
        input: { format: "executive" },
        retryCount: 0
      });
    }

    const task: Task = {
      id: taskId,
      userId,
      title: prompt.length > 50 ? prompt.substring(0, 48) + "..." : prompt,
      description: `Autonomous plan for: "${prompt}"`,
      status: "running",
      progress: 25,
      currentStepIndex: 1,
      steps,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    return task;
  }
}
