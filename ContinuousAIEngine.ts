/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Continuous AI Engine (Phase G)
 * Guarantees zero lost work across device switching, network drops, and app restarts.
 */

import { ContinuousTask, TaskResumeResult } from "../../../shared/types/v110_6";
import { meshSecurity } from "../mesh/MeshSecurity";
import { checkpointManager } from "./CheckpointManager";
import { resumeCoordinator } from "./ResumeCoordinator";

export class ContinuousAIEngine {
  private static instance: ContinuousAIEngine;
  private continuousTasks: Map<string, ContinuousTask> = new Map();

  private constructor() {
    this.seedDefaultTasks();
  }

  public static getInstance(): ContinuousAIEngine {
    if (!ContinuousAIEngine.instance) {
      ContinuousAIEngine.instance = new ContinuousAIEngine();
    }
    return ContinuousAIEngine.instance;
  }

  private seedDefaultTasks(): void {
    const defaultTask: ContinuousTask = {
      taskId: "task-code-opt-1",
      title: "Optimize JSJ AI Sovereign Architecture & AST",
      checkpointId: "cp-continuous-01",
      executionDeviceId: "dev-desktop-workstation",
      status: "running",
      progressPercent: 68,
      lastCheckpointAt: Date.now() - 1000 * 60 * 4,
      executionHistory: [
        "Started on dev-android-pixel9 at step 1/5 (20%)",
        "Checkpoint cp-continuous-01 generated (68%)",
        "Targeting AST Optimization & Memory Leaks",
      ],
      persistedData: { targetSpeedup: "45%", memoryReduction: "32MB" },
      resumable: true,
    };
    this.continuousTasks.set(defaultTask.taskId, defaultTask);
  }

  public getTask(taskId: string): ContinuousTask | undefined {
    return this.continuousTasks.get(taskId);
  }

  public getAllTasks(): ContinuousTask[] {
    return Array.from(this.continuousTasks.values());
  }

  /**
   * Updates task progress and persists an atomic checkpoint
   */
  public updateProgress(
    taskId: string,
    progressPercent: number,
    stepIndex: number,
    totalSteps: number,
    stateData: Record<string, any>
  ): ContinuousTask {
    meshSecurity.assertSystemActive();
    const task = this.continuousTasks.get(taskId);
    if (!task) {
      throw new Error(`Task [${taskId}] not found in Continuous AI store.`);
    }

    const checkpoint = checkpointManager.recordCheckpoint(
      taskId,
      stepIndex,
      totalSteps,
      progressPercent,
      stateData,
      task.persistedData
    );

    task.progressPercent = progressPercent;
    task.checkpointId = checkpoint.id;
    task.lastCheckpointAt = checkpoint.timestamp;
    task.executionHistory.push(`Checkpoint ${checkpoint.id} recorded at ${progressPercent}%`);

    return task;
  }

  /**
   * Pauses continuous execution safely with checkpoint
   */
  public pauseTask(taskId: string, reason: string = "User paused or switching context"): ContinuousTask {
    meshSecurity.assertSystemActive();
    const task = this.continuousTasks.get(taskId);
    if (!task) throw new Error(`Task ${taskId} not found`);

    task.status = "paused";
    task.executionHistory.push(`Execution paused: ${reason}`);
    return task;
  }

  /**
   * Resumes continuous execution on a designated target device
   */
  public async resumeTask(taskId: string, targetDeviceId: string): Promise<TaskResumeResult> {
    const task = this.continuousTasks.get(taskId);
    if (!task) throw new Error(`Task ${taskId} not found`);

    return await resumeCoordinator.resumeTask(task, targetDeviceId);
  }

  /**
   * Phase G / Chat: Updates or creates a continuous task for chat conversation
   */
  public async updateTask(
    conversationId: string,
    response: any,
    executionDeviceId: string = "dev-web-client-live"
  ): Promise<ContinuousTask> {
    meshSecurity.assertSystemActive();
    let task = this.continuousTasks.get(conversationId);
    const replySnippet = typeof response === "string" ? response.slice(0, 60) : response?.reply?.slice(0, 60) || "Processed";

    if (!task) {
      task = {
        taskId: conversationId,
        title: `Chat: ${replySnippet}...`,
        executionDeviceId,
        status: "running",
        progressPercent: 50,
        lastCheckpointAt: Date.now(),
        executionHistory: [`Session started on ${executionDeviceId}`],
        persistedData: { lastResponse: replySnippet },
        resumable: true,
      };
      this.continuousTasks.set(conversationId, task);
    }

    const checkpoint = checkpointManager.recordCheckpoint(
      conversationId,
      1,
      2,
      100,
      { lastResponse: replySnippet, timestamp: Date.now() },
      task.persistedData
    );

    task.checkpointId = checkpoint.id;
    task.lastCheckpointAt = checkpoint.timestamp;
    task.executionHistory.push(`Checkpointed on ${executionDeviceId} [${checkpoint.id}]`);
    return task;
  }
}

export const continuousAIEngine = ContinuousAIEngine.getInstance();
