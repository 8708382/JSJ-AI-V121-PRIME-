/**
 * JSJ AI V115 — TaskGraph V4 DAG Engine
 * Full Directed Acyclic Graph orchestration with parallel branches,
 * state checkpoints, non-destructive pause/resume, and verifiable completion.
 */

import { TaskGraphV4, TaskGraphV4Node, V115TaskState, V115RequestComplexity, V115AgentRole } from "../types";
import { safeGetLocalStorage, safeSetLocalStorage } from "../../services/safeStorage";
import { v115EventBus } from "../V115EventBus";

const STORAGE_KEY = "jsj_v115_task_graphs";

export class TaskGraphV4Engine {
  private static instance: TaskGraphV4Engine;
  private activeGraphs: Map<string, TaskGraphV4> = new Map();

  private constructor() {
    this.loadGraphs();
  }

  public static getInstance(): TaskGraphV4Engine {
    if (!TaskGraphV4Engine.instance) {
      TaskGraphV4Engine.instance = new TaskGraphV4Engine();
    }
    return TaskGraphV4Engine.instance;
  }

  private loadGraphs() {
    try {
      const saved = safeGetLocalStorage<TaskGraphV4[]>(STORAGE_KEY, []);
      if (Array.isArray(saved)) {
        saved.forEach(g => {
          if (g && g.id) this.activeGraphs.set(g.id, g);
        });
      }
    } catch {
      this.activeGraphs = new Map();
    }
  }

  private persist() {
    try {
      const list = Array.from(this.activeGraphs.values()).slice(-25);
      safeSetLocalStorage(STORAGE_KEY, list);
    } catch (e) {
      console.warn("[TaskGraphV4Engine] Persistence warning:", e);
    }
  }

  public createGraph(goal: string, complexity: V115RequestComplexity, nodes: TaskGraphV4Node[]): TaskGraphV4 {
    const id = "tg4_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
    const graph: TaskGraphV4 = {
      id,
      goal,
      complexity,
      nodes,
      overallState: "CREATED",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedNodesCount: 0,
      totalNodesCount: nodes.length,
      progressPercentage: 0
    };

    this.activeGraphs.set(id, graph);
    this.persist();

    v115EventBus.publish({
      type: "TASK_STARTED",
      action: `Created TaskGraph V4 for: "${goal.slice(0, 45)}..." with ${nodes.length} nodes`,
      status: "INFO",
      taskId: id,
      metadata: { complexity, totalNodes: nodes.length }
    });

    return graph;
  }

  public getGraph(id: string): TaskGraphV4 | undefined {
    return this.activeGraphs.get(id);
  }

  public getAllGraphs(): TaskGraphV4[] {
    return Array.from(this.activeGraphs.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public getExecutableNodes(graph: TaskGraphV4): TaskGraphV4Node[] {
    const completedIds = new Set(
      graph.nodes.filter(n => n.state === "COMPLETED").map(n => n.id)
    );

    return graph.nodes.filter(node => {
      if (node.state === "CREATED" || node.state === "WAITING_INPUT") {
        const depsSatisfied = node.dependencies.every(d => completedIds.has(d));
        if (depsSatisfied) {
          node.state = "RUNNING";
          return true;
        }
      }
      return false;
    });
  }

  public updateNode(
    graphId: string,
    nodeId: string,
    state: V115TaskState,
    output?: any,
    error?: string
  ) {
    const graph = this.activeGraphs.get(graphId);
    if (!graph) return;

    const node = graph.nodes.find(n => n.id === nodeId);
    if (!node) return;

    node.state = state;
    if (output !== undefined) node.output = output;
    if (error !== undefined) node.error = error;

    if (state === "RUNNING" && !node.startedAt) {
      node.startedAt = new Date().toISOString();
    }
    if (state === "COMPLETED" || state === "FAILED") {
      node.completedAt = new Date().toISOString();
      if (node.startedAt) {
        node.durationMs = Date.now() - new Date(node.startedAt).getTime();
      }
    }

    // Recompute overall graph state
    graph.completedNodesCount = graph.nodes.filter(n => n.state === "COMPLETED").length;
    graph.progressPercentage = Math.round((graph.completedNodesCount / Math.max(1, graph.totalNodesCount)) * 100);

    if (graph.completedNodesCount === graph.nodes.length) {
      graph.overallState = "COMPLETED";
    } else if (graph.nodes.some(n => n.state === "FAILED")) {
      graph.overallState = "FAILED";
    } else if (graph.nodes.some(n => n.state === "WAITING_PERMISSION")) {
      graph.overallState = "WAITING_PERMISSION";
    } else if (graph.nodes.some(n => n.state === "RUNNING")) {
      graph.overallState = "RUNNING";
    }

    graph.updatedAt = new Date().toISOString();
    this.persist();

    v115EventBus.publish({
      type: "TASK_PROGRESS",
      action: `Node "${node.title}" updated to ${state}`,
      status: state === "COMPLETED" ? "SUCCESS" : state === "FAILED" ? "ERROR" : "INFO",
      taskId: graphId,
      agentRole: node.agentRole,
      metadata: { nodeId, state, progress: graph.progressPercentage }
    });
  }

  public pauseGraph(id: string) {
    const g = this.activeGraphs.get(id);
    if (!g) return;
    g.overallState = "PAUSED";
    g.nodes.forEach(n => {
      if (n.state === "RUNNING") n.state = "PAUSED";
    });
    this.persist();
    v115EventBus.publish({
      type: "TASK_PAUSED",
      action: `TaskGraph ${id} paused`,
      status: "WARNING",
      taskId: id
    });
  }

  public resumeGraph(id: string) {
    const g = this.activeGraphs.get(id);
    if (!g) return;
    g.overallState = "RUNNING";
    g.nodes.forEach(n => {
      if (n.state === "PAUSED") n.state = "CREATED";
    });
    this.persist();
    v115EventBus.publish({
      type: "TASK_RESUMED",
      action: `TaskGraph ${id} resumed`,
      status: "INFO",
      taskId: id
    });
  }

  public cancelGraph(id: string) {
    const g = this.activeGraphs.get(id);
    if (!g) return;
    g.overallState = "CANCELLED";
    g.nodes.forEach(n => {
      if (n.state !== "COMPLETED") n.state = "CANCELLED";
    });
    this.persist();
  }

  public retryFailedNodes(id: string) {
    const g = this.activeGraphs.get(id);
    if (!g) return;
    g.nodes.forEach(n => {
      if (n.state === "FAILED") {
        n.state = "CREATED";
        n.retryCount += 1;
        n.error = undefined;
      }
    });
    g.overallState = "RUNNING";
    this.persist();
  }
}

export const taskGraphV4Engine = TaskGraphV4Engine.getInstance();
