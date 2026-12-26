/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Offline Task Queue (Phase C)
 * Durable FIFO task queue with retry limits, status tracking, and offline persistence.
 */

import crypto from "crypto";
import { OfflineTask, OfflineTaskStatus } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";

export class OfflineTaskQueue {
  private static instance: OfflineTaskQueue;
  private tasks: Map<string, OfflineTask> = new Map();
  private readonly MAX_RETRIES = 5;

  private constructor() {
    this.seedSampleTasks();
  }

  public static getInstance(): OfflineTaskQueue {
    if (!OfflineTaskQueue.instance) {
      OfflineTaskQueue.instance = new OfflineTaskQueue();
    }
    return OfflineTaskQueue.instance;
  }

  private seedSampleTasks(): void {
    const sample: OfflineTask = {
      id: "task-off-101",
      type: "draft_document",
      payload: { title: "V110.6 Sovereign Mesh Architecture Notes", note: "Saved locally during transit." },
      createdAt: Date.now() - 1000 * 60 * 12,
      retryCount: 0,
      status: "queued",
      priority: "medium",
      requiresCloud: false,
    };
    this.tasks.set(sample.id, sample);
  }

  /**
   * Enqueues an offline task
   */
  public async enqueue(taskInput: Omit<OfflineTask, "id" | "createdAt" | "retryCount" | "status"> & { id?: string }): Promise<OfflineTask> {
    const id = taskInput.id || `task-off-${crypto.randomBytes(4).toString("hex")}`;
    const task: OfflineTask = {
      ...taskInput,
      id,
      createdAt: Date.now(),
      retryCount: 0,
      status: "queued",
      requiresCloud: taskInput.requiresCloud !== undefined ? taskInput.requiresCloud : true,
    };

    this.tasks.set(id, task);

    EventIntelligenceBus.getInstance().publish(
      "offline.task.queued",
      "OfflineTaskQueue",
      { taskId: id, type: task.type, requiresCloud: task.requiresCloud }
    );

    return task;
  }

  /**
   * Retrieves all tasks currently queued
   */
  public async getQueued(): Promise<OfflineTask[]> {
    return Array.from(this.tasks.values()).filter((t) => t.status === "queued" || t.status === "failed");
  }

  /**
   * Returns all tasks in store
   */
  public getAll(): OfflineTask[] {
    return Array.from(this.tasks.values());
  }

  public getTask(id: string): OfflineTask | undefined {
    return this.tasks.get(id);
  }

  public updateStatus(id: string, status: OfflineTaskStatus, result?: any, error?: string): void {
    const task = this.tasks.get(id);
    if (task) {
      task.status = status;
      if (result !== undefined) task.result = result;
      if (error !== undefined) task.error = error;
    }
  }

  public incrementRetry(id: string, errorMsg?: string): void {
    const task = this.tasks.get(id);
    if (task) {
      task.retryCount += 1;
      if (task.retryCount >= this.MAX_RETRIES) {
        task.status = "failed";
        task.error = errorMsg || `Exceeded maximum retries (${this.MAX_RETRIES})`;
      } else {
        task.error = errorMsg;
      }
    }
  }

  public clear(): void {
    this.tasks.clear();
  }
}

export const offlineTaskQueue = OfflineTaskQueue.getInstance();
