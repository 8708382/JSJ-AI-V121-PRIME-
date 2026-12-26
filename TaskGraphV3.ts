/**
 * JSJ AI V114 — TaskGraph V3 DAG Engine
 * Full Directed Acyclic Graph execution with concurrency control,
 * checkpoint persistence, and automatic recovery.
 */

import { TaskGraphV3, TaskGraphV3Node, TaskV3State } from "./types";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";
import { v114EventBus } from "./V114EventBus";

const STORAGE_KEY = "jsj_v114_task_graphs";

export class TaskGraphV3Manager {
  private activeGraphs: Map<string, TaskGraphV3> = new Map();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const saved = safeGetLocalStorage<TaskGraphV3[]>(STORAGE_KEY, []);
      if (Array.isArray(saved)) {
        saved.forEach(g => {
          if (g && g.id) {
            this.activeGraphs.set(g.id, g);
          }
        });
      }
    } catch {
      this.activeGraphs = new Map();
    }
  }

  public saveGraph(graph: TaskGraphV3) {
    graph.updatedAt = new Date().toISOString();
    this.activeGraphs.set(graph.id, graph);
    try {
      const arr = Array.from(this.activeGraphs.values()).slice(-20); // Keep last 20 graphs
      safeSetLocalStorage(STORAGE_KEY, arr);
    } catch (e) {
      console.warn("[TaskGraphV3] Storage save warning:", e);
    }
  }

  public getGraph(id: string): TaskGraphV3 | undefined {
    return this.activeGraphs.get(id);
  }

  public getAllGraphs(): TaskGraphV3[] {
    return Array.from(this.activeGraphs.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  /**
   * Return nodes that are READY to execute:
   * - State is READY or WAITING_DEPS whose dependencies have all COMPLETED.
   */
  public getExecutableNodes(graph: TaskGraphV3): TaskGraphV3Node[] {
    const completedNodeIds = new Set(
      graph.nodes.filter(n => n.state === "COMPLETED").map(n => n.id)
    );

    return graph.nodes.filter(node => {
      if (node.state === "READY") return true;
      if (node.state === "WAITING_DEPS") {
        const allDepsDone = node.dependencies.every(depId => completedNodeIds.has(depId));
        if (allDepsDone) {
          node.state = "READY";
          return true;
        }
      }
      return false;
    });
  }

  public updateNodeState(
    graphId: string,
    nodeId: string,
    state: TaskV3State,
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

    // Recalculate graph state
    graph.completedNodesCount = graph.nodes.filter(n => n.state === "COMPLETED").length;
    if (graph.completedNodesCount === graph.nodes.length) {
      graph.overallState = "COMPLETED";
    } else if (graph.nodes.some(n => n.state === "FAILED")) {
      graph.overallState = "FAILED";
    } else if (graph.nodes.some(n => n.state === "RUNNING")) {
      graph.overallState = "RUNNING";
    } else if (graph.nodes.some(n => n.state === "WAITING_APPROVAL")) {
      graph.overallState = "WAITING_APPROVAL";
    }

    this.saveGraph(graph);

    v114EventBus.publish({
      type: "TASK_UPDATED",
      action: `Node "${node.title}" is now ${state}`,
      status: state === "COMPLETED" ? "SUCCESS" : state === "FAILED" ? "ERROR" : "INFO",
      taskId: graph.id,
      agentRole: node.agentRole,
      metadata: { nodeId, state, error }
    });
  }

  public pauseGraph(graphId: string) {
    const graph = this.activeGraphs.get(graphId);
    if (!graph) return;
    graph.overallState = "PAUSED";
    graph.nodes.forEach(n => {
      if (n.state === "RUNNING" || n.state === "READY") {
        n.state = "PAUSED";
      }
    });
    this.saveGraph(graph);
    v114EventBus.publish({
      type: "TASK_PAUSED",
      action: `Task Graph ${graphId} paused`,
      status: "WARNING",
      taskId: graphId
    });
  }

  public resumeGraph(graphId: string) {
    const graph = this.activeGraphs.get(graphId);
    if (!graph) return;
    graph.overallState = "RUNNING";
    graph.nodes.forEach(n => {
      if (n.state === "PAUSED") {
        n.state = "READY";
      }
    });
    this.saveGraph(graph);
    v114EventBus.publish({
      type: "TASK_RESUMED",
      action: `Task Graph ${graphId} resumed`,
      status: "INFO",
      taskId: graphId
    });
  }

  public cancelGraph(graphId: string) {
    const graph = this.activeGraphs.get(graphId);
    if (!graph) return;
    graph.overallState = "CANCELLED";
    graph.nodes.forEach(n => {
      if (n.state !== "COMPLETED") {
        n.state = "CANCELLED";
      }
    });
    this.saveGraph(graph);
    v114EventBus.publish({
      type: "TASK_CANCELLED",
      action: `Task Graph ${graphId} cancelled`,
      status: "WARNING",
      taskId: graphId
    });
  }

  public retryFailedNodes(graphId: string) {
    const graph = this.activeGraphs.get(graphId);
    if (!graph) return;
    graph.nodes.forEach(n => {
      if (n.state === "FAILED" && n.retryCount < n.maxRetries) {
        n.state = "READY";
        n.retryCount += 1;
        n.error = undefined;
      }
    });
    graph.overallState = "RUNNING";
    this.saveGraph(graph);
    v114EventBus.publish({
      type: "AGENT_RETRY",
      action: `Retrying failed nodes in Task Graph ${graphId}`,
      status: "INFO",
      taskId: graphId
    });
  }
}

export const taskGraphV3Manager = new TaskGraphV3Manager();
