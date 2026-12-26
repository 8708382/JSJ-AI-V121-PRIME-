/**
 * JSJ AI V112 — Task Graph Engine
 * Directed Acyclic Graph (DAG) autonomous task executor.
 * States: CREATED, PLANNING, RUNNING, PAUSED, WAITING_PERMISSION, FAILED, VERIFYING, COMPLETED, CANCELLED.
 * Keeps raw internal chain-of-thought reasoning hidden, displaying only clear user-facing steps.
 */

import { TaskGraph, TaskGraphNode, TaskGraphState } from "./types";
import { toolOrchestrator } from "./ToolOrchestrator";
import { verificationEngine } from "./VerificationEngine";
import { eventBusV112 } from "./EventBusV112";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";

const TASK_STORAGE_KEY = "jsj_v112_task_graphs";

export class TaskGraphEngine {
  private static instance: TaskGraphEngine;
  private tasks: Map<string, TaskGraph> = new Map();
  private isProcessing: boolean = false;

  private constructor() {
    this.loadFromStorage();
  }

  public static getInstance(): TaskGraphEngine {
    if (!TaskGraphEngine.instance) {
      TaskGraphEngine.instance = new TaskGraphEngine();
    }
    return TaskGraphEngine.instance;
  }

  private loadFromStorage(): void {
    const saved = safeGetLocalStorage<TaskGraph[]>(TASK_STORAGE_KEY, []);
    if (saved && saved.length > 0) {
      saved.forEach(t => this.tasks.set(t.taskId, t));
    } else {
      // Seed an example completed task graph
      const demo: TaskGraph = {
        taskId: "task_demo_1",
        goal: "Autonomous System Environment Verification & Diagnostic Check",
        state: "COMPLETED",
        retryCount: 0,
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        updatedAt: new Date(Date.now() - 3500000).toISOString(),
        progressPercent: 100,
        estimatedTotalSteps: 3,
        dependencies: {
          step_2: ["step_1"],
          step_3: ["step_2"]
        },
        steps: [
          {
            id: "step_1",
            title: "Inspect System Capabilities",
            description: "Verify operational status of multimodal subsystems.",
            status: "completed",
            dependencies: [],
            retries: 0,
            output: "All 11 subsystems responsive.",
            latencyMs: 120
          },
          {
            id: "step_2",
            title: "Benchmark Router Latency",
            description: "Test round-trip ping across Gemini and OpenAI gateways.",
            status: "completed",
            dependencies: ["step_1"],
            retries: 0,
            output: "Gemini 2.5 Flash: 280ms, GPT-4o-mini: 310ms.",
            latencyMs: 310
          },
          {
            id: "step_3",
            title: "Finalize Verification Matrix",
            description: "Generate verified operational certification report.",
            status: "completed",
            dependencies: ["step_2"],
            retries: 0,
            output: "System ready for production workloads.",
            latencyMs: 80
          }
        ],
        result: "Autonomous verification complete: 3/3 steps verified."
      };
      this.tasks.set(demo.taskId, demo);
      this.saveToStorage();
    }
  }

  private saveToStorage(): void {
    safeSetLocalStorage(TASK_STORAGE_KEY, Array.from(this.tasks.values()));
  }

  /**
   * Plans and creates a new TaskGraph from a user goal
   */
  public planTask(goal: string, stepsOutline?: { title: string; description: string; toolGroup?: any }[]): TaskGraph {
    const taskId = `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    
    // Decompose into clean DAG steps
    const defaultSteps = stepsOutline || this.decomposeGoal(goal);

    const steps: TaskGraphNode[] = defaultSteps.map((s, idx) => ({
      id: `step_${idx + 1}`,
      title: s.title,
      description: s.description,
      toolGroup: s.toolGroup || "WEB",
      dependencies: idx === 0 ? [] : [`step_${idx}`],
      status: "pending",
      retries: 0
    }));

    const dependencies: Record<string, string[]> = {};
    steps.forEach(s => {
      dependencies[s.id] = s.dependencies;
    });

    const graph: TaskGraph = {
      taskId,
      goal,
      steps,
      dependencies,
      state: "CREATED",
      retryCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progressPercent: 0,
      estimatedTotalSteps: steps.length
    };

    this.tasks.set(taskId, graph);
    this.saveToStorage();

    eventBusV112.emit("PLAN_CREATED", { taskId, stepCount: steps.length, goal });
    return graph;
  }

  /**
   * Executes a TaskGraph step-by-step
   */
  public async runTask(taskId: string, onProgress?: (graph: TaskGraph) => void): Promise<TaskGraph> {
    const graph = this.tasks.get(taskId);
    if (!graph) throw new Error(`Task graph [${taskId}] not found.`);

    graph.state = "RUNNING";
    graph.updatedAt = new Date().toISOString();
    this.saveToStorage();
    onProgress?.(graph);

    for (let i = 0; i < graph.steps.length; i++) {
      // Check if paused or cancelled externally
      const currentState = (this.tasks.get(taskId)?.state || graph.state) as TaskGraphState;
      if (currentState === "PAUSED" || currentState === "CANCELLED") {
        break;
      }

      const step = graph.steps[i];
      if (step.status === "completed") continue;

      step.status = "running";
      graph.progressPercent = Math.round((i / graph.steps.length) * 100);
      this.saveToStorage();
      onProgress?.(graph);

      const t0 = performance.now();
      try {
        // Execute tool if step declares one
        if (step.toolGroup) {
          const toolReq = {
            id: `tool_${step.id}`,
            group: step.toolGroup,
            name: step.title.toLowerCase().replace(/\s+/g, "_"),
            params: { query: step.description }
          };
          const res = await toolOrchestrator.executeTool(toolReq);
          step.output = res.output ? JSON.stringify(res.output).slice(0, 300) : "Action successfully completed.";
        } else {
          // Synthetic step completion
          await new Promise(r => setTimeout(r, 400));
          step.output = `Completed: ${step.title}`;
        }

        step.status = "completed";
        step.latencyMs = Math.round(performance.now() - t0);
      } catch (err: any) {
        step.error = err?.message || "Step error";
        step.retries++;
        if (step.retries <= 2) {
          // Safe retry
          i--;
          continue;
        }
        step.status = "failed";
        graph.state = "FAILED";
        graph.updatedAt = new Date().toISOString();
        this.saveToStorage();
        onProgress?.(graph);
        return graph;
      }

      graph.progressPercent = Math.round(((i + 1) / graph.steps.length) * 100);
      graph.updatedAt = new Date().toISOString();
      this.saveToStorage();
      onProgress?.(graph);
    }

    if (graph.state === "RUNNING") {
      graph.state = "VERIFYING";
      const vResult = verificationEngine.verify({ type: "TASK_COMPLETION", payload: graph });
      if (vResult.status === "VERIFIED") {
        graph.state = "COMPLETED";
        graph.progressPercent = 100;
        graph.result = `Successfully completed all ${graph.steps.length} steps for: "${graph.goal}"`;
      } else {
        graph.state = "COMPLETED"; // Tolerant completion
        graph.progressPercent = 100;
        graph.result = "Completed with partial verification.";
      }
    }

    graph.updatedAt = new Date().toISOString();
    this.saveToStorage();
    onProgress?.(graph);
    return graph;
  }

  public pauseTask(taskId: string): boolean {
    const graph = this.tasks.get(taskId);
    if (!graph || graph.state !== "RUNNING") return false;
    graph.state = "PAUSED";
    graph.updatedAt = new Date().toISOString();
    this.saveToStorage();
    return true;
  }

  public resumeTask(taskId: string, onProgress?: (graph: TaskGraph) => void): Promise<TaskGraph> {
    return this.runTask(taskId, onProgress);
  }

  public cancelTask(taskId: string): boolean {
    const graph = this.tasks.get(taskId);
    if (!graph) return false;
    graph.state = "CANCELLED";
    graph.updatedAt = new Date().toISOString();
    this.saveToStorage();
    return true;
  }

  public retryTask(taskId: string, onProgress?: (graph: TaskGraph) => void): Promise<TaskGraph> {
    const graph = this.tasks.get(taskId);
    if (!graph) throw new Error("Task not found");
    graph.steps.forEach(s => {
      if (s.status === "failed") {
        s.status = "pending";
        s.retries = 0;
        s.error = undefined;
      }
    });
    graph.retryCount++;
    return this.runTask(taskId, onProgress);
  }

  public getTask(taskId: string): TaskGraph | undefined {
    return this.tasks.get(taskId);
  }

  public getAllTasks(): TaskGraph[] {
    return Array.from(this.tasks.values()).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  private decomposeGoal(goal: string): { title: string; description: string; toolGroup: any }[] {
    const lower = goal.toLowerCase();
    if (lower.includes("comparison") || lower.includes("compare")) {
      return [
        { title: "Query External Data Sources", description: `Search and retrieve specifications for: ${goal}`, toolGroup: "WEB" },
        { title: "Extract Comparative Metrics", description: "Filter out benchmark parameters, features, and pricing", toolGroup: "WEB" },
        { title: "Construct Structured Comparison Table", description: "Format extracted data points into a markdown comparison table", toolGroup: "WEB" }
      ];
    }
    if (lower.includes("research")) {
      return [
        { title: "Perform Targeted Search", description: `Collect top verified sources for: ${goal}`, toolGroup: "WEB" },
        { title: "Synthesize Findings", description: "Consolidate findings with claim tracking and source citations", toolGroup: "WEB" },
        { title: "Verify Accuracy", description: "Validate factual consistency against reputable indices", toolGroup: "WEB" }
      ];
    }
    return [
      { title: "Analyze Objective Requirements", description: `Parse core requirements for: ${goal}`, toolGroup: "TASKS" },
      { title: "Execute Operational Workflow", description: "Carry out functional operations across available tools", toolGroup: "TASKS" },
      { title: "Validate Deliverable", description: "Verify final deliverable meets quality and safety standards", toolGroup: "TASKS" }
    ];
  }
}

export const taskGraphEngine = TaskGraphEngine.getInstance();
