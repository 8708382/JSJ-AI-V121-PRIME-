import { Task, TaskStep, TaskStatus } from "../shared/types/jsj";
import { EventStream } from "./EventStream";

export class TaskStore {
  private static instance: TaskStore;
  private tasks: Map<string, Task> = new Map();

  private constructor() {
    this.seedInitialTasks();
  }

  public static getInstance(): TaskStore {
    if (!TaskStore.instance) {
      TaskStore.instance = new TaskStore();
    }
    return TaskStore.instance;
  }

  private seedInitialTasks() {
    const task1: Task = {
      id: "TASK-11042",
      userId: "user_sohil",
      title: "Refactor Kotlin Dispatcher & Telecom Bridge",
      description: "Automated multi-agent pipeline upgrading Android background services and risk analyzer",
      status: "running",
      progress: 68,
      currentStepIndex: 2,
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      updatedAt: new Date().toISOString(),
      steps: [
        {
          id: "step_1",
          taskId: "TASK-11042",
          title: "Audit AndroidManifest and Service Lifecycle",
          agent: "research",
          status: "completed",
          input: { target: "AndroidManifest.xml" },
          output: { permissionsFound: 14, backgroundServiceValid: true },
          retryCount: 0,
          startedAt: new Date(Date.now() - 3500000).toISOString(),
          completedAt: new Date(Date.now() - 3400000).toISOString()
        },
        {
          id: "step_2",
          taskId: "TASK-11042",
          title: "Synthesize ConnectionService in JSJTelephonyBridge.kt",
          agent: "coding",
          status: "completed",
          input: { package: "com.jsj.ai.telecom" },
          output: { filesCreated: ["JSJTelephonyBridge.kt"], syntaxChecked: true },
          retryCount: 0,
          startedAt: new Date(Date.now() - 3300000).toISOString(),
          completedAt: new Date(Date.now() - 3100000).toISOString()
        },
        {
          id: "step_3",
          taskId: "TASK-11042",
          title: "Implement Permission Engine Allowlist Verification",
          agent: "coding",
          status: "running",
          input: { riskTiers: ["low", "medium", "high", "critical"] },
          retryCount: 0,
          startedAt: new Date(Date.now() - 200000).toISOString()
        },
        {
          id: "step_4",
          taskId: "TASK-11042",
          title: "Execute Telecom Loopback & Latency Validation",
          agent: "device",
          status: "pending",
          input: { loopbackPort: 8088 },
          retryCount: 0
        },
        {
          id: "step_5",
          taskId: "TASK-11042",
          title: "Generate Sovereign V110.1 Diagnostic Report",
          agent: "business",
          status: "pending",
          input: { format: "markdown" },
          retryCount: 0
        }
      ]
    };

    const task2: Task = {
      id: "TASK-11043",
      userId: "user_sohil",
      title: "Memory 2.0 Semantic Context Indexing",
      description: "Recalculate importance and confidence weights across all stored user memory blocks",
      status: "completed",
      progress: 100,
      currentStepIndex: 3,
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      updatedAt: new Date(Date.now() - 3600000).toISOString(),
      resultReport: {
        summary: "100% of user memory blocks successfully indexed into 4 partitions with encrypted hash.",
        metrics: { executionTimeMs: 1420, tokensUsed: 890, accuracyScore: 99.4 },
        artifacts: ["MemoryRanker.ts", "SemanticCache.bin"]
      },
      steps: [
        {
          id: "m_step_1",
          taskId: "TASK-11043",
          title: "Scan 4 Vault Partitions",
          agent: "memory",
          status: "completed",
          input: { partitions: ["profile", "project", "conversation", "custom"] },
          output: { blocksCount: 4 },
          retryCount: 0
        },
        {
          id: "m_step_2",
          taskId: "TASK-11043",
          title: "Rank Relevance * Importance * Confidence * Recency",
          agent: "research",
          status: "completed",
          input: { formula: "R*I*C*Recency" },
          output: { indexed: true },
          retryCount: 0
        }
      ]
    };

    this.tasks.set(task1.id, task1);
    this.tasks.set(task2.id, task2);
  }

  public getAll(): Task[] {
    return Array.from(this.tasks.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public getActive(): Task[] {
    return this.getAll().filter(t => 
      t.status === "running" || t.status === "planning" || t.status === "queued" || t.status === "awaiting_confirmation" || t.status === "paused"
    );
  }

  public getById(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  public save(task: Task): Task {
    task.updatedAt = new Date().toISOString();
    this.tasks.set(task.id, task);
    return task;
  }

  public saveCheckpoint(params: { taskId: string; stepId: string; result?: any; status?: TaskStep["status"] }): Task | null {
    const task = this.tasks.get(params.taskId);
    if (!task) return null;

    const step = task.steps.find(s => s.id === params.stepId);
    if (step) {
      if (params.result !== undefined) step.output = params.result;
      if (params.status) step.status = params.status;
      if (params.status === "completed") step.completedAt = new Date().toISOString();
      if (params.status === "running" && !step.startedAt) step.startedAt = new Date().toISOString();
    }

    const completedSteps = task.steps.filter(s => s.status === "completed").length;
    task.progress = Math.round((completedSteps / Math.max(1, task.steps.length)) * 100);
    task.updatedAt = new Date().toISOString();

    EventStream.getInstance().emit({
      type: "task.progress",
      payload: { taskId: task.id, progress: task.progress, stepId: params.stepId }
    });

    return task;
  }

  public pause(id: string): Task | null {
    const task = this.tasks.get(id);
    if (!task) return null;
    task.status = "paused";
    task.updatedAt = new Date().toISOString();
    EventStream.getInstance().emit({
      type: "task.paused",
      payload: { taskId: task.id }
    });
    return task;
  }

  public resume(id: string): Task | null {
    const task = this.tasks.get(id);
    if (!task) return null;
    task.status = "running";
    task.updatedAt = new Date().toISOString();
    EventStream.getInstance().emit({
      type: "task.resumed",
      payload: { taskId: task.id }
    });
    return task;
  }

  public cancel(id: string): Task | null {
    const task = this.tasks.get(id);
    if (!task) return null;
    task.status = "cancelled";
    task.updatedAt = new Date().toISOString();
    EventStream.getInstance().emit({
      type: "task.cancelled",
      payload: { taskId: task.id }
    });
    return task;
  }
}
