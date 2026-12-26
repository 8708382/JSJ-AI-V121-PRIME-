import { OrchestratedTask, OrchestratedTaskStep } from "./types";
import { eventBus } from "./EventBus";

export class TaskOrchestrator {
  private static instance: TaskOrchestrator;
  private tasks: Map<string, OrchestratedTask> = new Map();

  private constructor() {}

  public static getInstance(): TaskOrchestrator {
    if (!TaskOrchestrator.instance) {
      TaskOrchestrator.instance = new TaskOrchestrator();
    }
    return TaskOrchestrator.instance;
  }

  /**
   * Deconstructs a goal into structured sequential steps
   */
  public createTask(goal: string): OrchestratedTask {
    const taskId = `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const steps: OrchestratedTaskStep[] = this.decomposeGoalIntoSteps(goal);

    const task: OrchestratedTask = {
      id: taskId,
      title: goal.length > 50 ? goal.slice(0, 47) + "..." : goal,
      goal,
      progressPercent: 0,
      currentStepIndex: 0,
      steps,
      status: "idle",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.tasks.set(taskId, task);
    return task;
  }

  private decomposeGoalIntoSteps(goal: string): OrchestratedTaskStep[] {
    const lower = goal.toLowerCase();

    // 1. YouTube Video / Content Creation pipeline
    if (lower.includes("youtube") || lower.includes("video") || lower.includes("script")) {
      return [
        {
          id: "step_1",
          stepNumber: 1,
          title: "Generate Video Narrative Script",
          description: "Write compelling structured script with hook, body, and call-to-action.",
          status: "pending",
          retries: 0
        },
        {
          id: "step_2",
          stepNumber: 2,
          title: "Synthesize Visual Scene Prompts",
          description: "Generate high-fidelity image prompts for each key scene in the script.",
          status: "pending",
          retries: 0
        },
        {
          id: "step_3",
          stepNumber: 3,
          title: "Craft High-CTR Thumbnail Prompt",
          description: "Generate eye-catching thumbnail visual concept and title typography.",
          status: "pending",
          retries: 0
        }
      ];
    }

    // 2. Coding / Software Development pipeline
    if (lower.includes("code") || lower.includes("app") || lower.includes("feature") || lower.includes("build")) {
      return [
        {
          id: "step_1",
          stepNumber: 1,
          title: "System Design & Architecture Plan",
          description: "Define modules, state flow, and interface contracts.",
          status: "pending",
          retries: 0
        },
        {
          id: "step_2",
          stepNumber: 2,
          title: "Write Modular Implementation Code",
          description: "Implement core business logic with clean TypeScript types.",
          status: "pending",
          retries: 0
        },
        {
          id: "step_3",
          stepNumber: 3,
          title: "Verify Test Scenarios & Edge Cases",
          description: "Inspect runtime security, error boundaries, and defensive fallbacks.",
          status: "pending",
          retries: 0
        }
      ];
    }

    // Standard 3-Step Universal Pipeline
    return [
      {
        id: "step_1",
        stepNumber: 1,
        title: "Analyze Objectives & Gather Context",
        description: "Deconstruct requirements and prepare targeted domain parameters.",
        status: "pending",
        retries: 0
      },
      {
        id: "step_2",
        stepNumber: 2,
        title: "Execute Primary Generation & Synthesis",
        description: "Generate core deliverable according to specified requirements.",
        status: "pending",
        retries: 0
      },
      {
        id: "step_3",
        stepNumber: 3,
        title: "Quality Review & Final Polish",
        description: "Validate results, optimize formatting, and deliver final output.",
        status: "pending",
        retries: 0
      }
    ];
  }

  /**
   * Executes the task sequentially with progress callbacks
   */
  public async executeTask(
    taskId: string, 
    stepExecutor: (step: OrchestratedTaskStep, task: OrchestratedTask) => Promise<string>,
    onProgress?: (task: OrchestratedTask) => void
  ): Promise<OrchestratedTask> {
    const task = this.tasks.get(taskId);
    if (!task) throw new Error(`Task ${taskId} not found.`);

    task.status = "running";
    eventBus.emit("TASK_STARTED", task);
    onProgress?.(task);

    for (let i = 0; i < task.steps.length; i++) {
      const currentTaskStatus: string = this.tasks.get(taskId)?.status || "";
      if (currentTaskStatus === "paused" || currentTaskStatus === "failed") break;

      task.currentStepIndex = i;
      const step = task.steps[i];
      step.status = "running";
      onProgress?.(task);

      try {
        const output = await stepExecutor(step, task);
        step.output = output;
        step.status = "completed";
      } catch (err: any) {
        step.status = "failed";
        step.error = err?.message || String(err);
        task.status = "failed";
        eventBus.emit("TASK_PROGRESS", task);
        onProgress?.(task);
        return task;
      }

      task.progressPercent = Math.round(((i + 1) / task.steps.length) * 100);
      task.updatedAt = new Date().toISOString();
      eventBus.emit("TASK_PROGRESS", task);
      onProgress?.(task);
    }

    const allDone = task.steps.every(s => s.status === "completed");
    task.status = allDone ? "completed" : "failed";
    eventBus.emit("TASK_COMPLETED", task);
    onProgress?.(task);

    return task;
  }

  public cancelTask(taskId: string): OrchestratedTask | undefined {
    const task = this.tasks.get(taskId);
    if (task) {
      task.status = "paused";
      task.updatedAt = new Date().toISOString();
      eventBus.emit("TASK_PROGRESS", task);
    }
    return task;
  }

  public retryStep(taskId: string, stepIndex: number): void {
    const task = this.tasks.get(taskId);
    if (task && task.steps[stepIndex]) {
      task.steps[stepIndex].status = "pending";
      task.steps[stepIndex].retries += 1;
      task.steps[stepIndex].error = undefined;
      task.status = "idle";
      eventBus.emit("TASK_PROGRESS", task);
    }
  }

  public getTask(id: string): OrchestratedTask | undefined {
    return this.tasks.get(id);
  }

  public getAllTasks(): OrchestratedTask[] {
    return Array.from(this.tasks.values());
  }
}

export const taskOrchestrator = TaskOrchestrator.getInstance();
