/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Autonomous Task Engine
 * Multi-step goal planner, independent task graph, executor, and verifier.
 * Example: "JSJ, is image ko HD karo, background remove karo aur save karo"
 */

import { V118SubTask, V118WorkflowPlan } from "./types/hardening";
import { DeviceEventBus } from "../v117/DeviceEventBus";

export class V118AutonomousTaskEngine {
  private static instance: V118AutonomousTaskEngine;
  private workflows: Map<string, V118WorkflowPlan> = new Map();
  private eventBus: DeviceEventBus;

  private constructor() {
    this.eventBus = DeviceEventBus.getInstance();
  }

  public static getInstance(): V118AutonomousTaskEngine {
    if (!V118AutonomousTaskEngine.instance) {
      V118AutonomousTaskEngine.instance = new V118AutonomousTaskEngine();
    }
    return V118AutonomousTaskEngine.instance;
  }

  /**
   * Evaluates if user goal implies a multi-step workflow.
   */
  public isMultiStepGoal(goal: string): boolean {
    const g = (goal || "").toLowerCase();
    const hasMultipleActions =
      (g.includes("aur") || g.includes("and") || g.includes("then") || g.includes("phir")) &&
      ((g.includes("image") || g.includes("photo") || g.includes("hd") || g.includes("bg") || g.includes("background") || g.includes("save") || g.includes("share") || g.includes("call") || g.includes("torch")));
    return hasMultipleActions;
  }

  /**
   * Plans a structured workflow graph from user goal.
   */
  public planWorkflow(userGoal: string): V118WorkflowPlan {
    const workflowId = `wf_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const lower = userGoal.toLowerCase();
    const tasks: V118SubTask[] = [];

    // Check for Image processing pipeline
    if (lower.includes("image") || lower.includes("photo") || lower.includes("pic")) {
      tasks.push({
        id: "task_1",
        name: "Load Active Image",
        action: "IMAGE_LOAD",
        status: "PENDING"
      });

      if (lower.includes("hd") || lower.includes("enhance") || lower.includes("quality")) {
        tasks.push({
          id: "task_2",
          name: "HD Neural Enhancement",
          action: "IMAGE_ENHANCE_HD",
          status: "PENDING"
        });
      }

      if (lower.includes("background") || lower.includes("bg") || lower.includes("remove")) {
        tasks.push({
          id: `task_${tasks.length + 1}`,
          name: "Background Removal",
          action: "IMAGE_REMOVE_BG",
          status: "PENDING"
        });
      }

      if (lower.includes("moon") || lower.includes("add") || lower.includes("cinematic") || lower.includes("sky")) {
        tasks.push({
          id: `task_${tasks.length + 1}`,
          name: "Generative Modification",
          action: "IMAGE_EDIT_ELEMENTS",
          status: "PENDING"
        });
      }

      tasks.push({
        id: `task_${tasks.length + 1}`,
        name: "Validate Visual Fidelity",
        action: "VALIDATE_OUTPUT",
        status: "PENDING"
      });

      if (lower.includes("save") || lower.includes("download") || lower.includes("gallery")) {
        tasks.push({
          id: `task_${tasks.length + 1}`,
          name: "Save to Local Gallery & IndexedDB",
          action: "SAVE_OUTPUT",
          status: "PENDING"
        });
      }
    } else {
      // General multi-step action breakdown
      const parts = userGoal.split(/(?:aur|and|then|phir|,)/i).map(p => p.trim()).filter(Boolean);
      parts.forEach((p, idx) => {
        tasks.push({
          id: `task_${idx + 1}`,
          name: p.substring(0, 30),
          action: `STEP_${idx + 1}`,
          status: "PENDING"
        });
      });
    }

    const plan: V118WorkflowPlan = {
      workflowId,
      userGoal,
      tasks: tasks.length > 0 ? tasks : [
        { id: "task_1", name: "Execute Goal", action: "SINGLE_STEP", status: "PENDING" }
      ],
      status: "PLANNING",
      createdAt: new Date().toISOString()
    };

    this.workflows.set(workflowId, plan);
    return plan;
  }

  /**
   * Executes tasks in sequence with strict failure barriers
   */
  public async executeWorkflow(
    workflowId: string,
    stepHandler: (subTask: V118SubTask) => Promise<{ success: boolean; result?: any; error?: string }>
  ): Promise<{ plan: V118WorkflowPlan; summary: string }> {
    const plan = this.workflows.get(workflowId);
    if (!plan) throw new Error("Workflow not found: " + workflowId);

    plan.status = "RUNNING";
    let failedTask: V118SubTask | null = null;

    for (const task of plan.tasks) {
      task.status = "RUNNING";
      try {
        const res = await stepHandler(task);
        if (res.success) {
          task.status = "SUCCESS";
          task.result = res.result;
        } else {
          task.status = "FAILED";
          task.error = res.error || "Step failed";
          failedTask = task;
          break;
        }
      } catch (e: any) {
        task.status = "FAILED";
        task.error = e.message || "Exception during step";
        failedTask = task;
        break;
      }
    }

    plan.completedAt = new Date().toISOString();

    if (failedTask) {
      // Mark subsequent tasks as SKIPPED
      let markSkipped = false;
      for (const t of plan.tasks) {
        if (markSkipped && t.status === "PENDING") {
          t.status = "SKIPPED";
        }
        if (t.id === failedTask.id) markSkipped = true;
      }
      plan.status = "PARTIAL_FAILURE";

      const summary = `⚠️ Workflow stopped at [${failedTask.name}]: ${failedTask.error}. Dependent tasks skipped.`;
      return { plan, summary };
    }

    plan.status = "COMPLETED";
    const completedCount = plan.tasks.length;
    const summary = `✅ Multi-step workflow completed successfully (${completedCount}/${completedCount} steps verified).`;
    return { plan, summary };
  }

  public getWorkflow(workflowId: string): V118WorkflowPlan | undefined {
    return this.workflows.get(workflowId);
  }
}
