/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Task Recovery Engine
 * Automatically scans interrupted or paused tasks and validates safety criteria for resumption.
 */

import { ContinuousTask } from "../../../shared/types/v110_6";
import { meshSecurity } from "../mesh/MeshSecurity";
import { deviceRegistry } from "../mesh/DeviceRegistry";
import { checkpointManager } from "./CheckpointManager";

export class TaskRecoveryEngine {
  private static instance: TaskRecoveryEngine;

  private constructor() {}

  public static getInstance(): TaskRecoveryEngine {
    if (!TaskRecoveryEngine.instance) {
      TaskRecoveryEngine.instance = new TaskRecoveryEngine();
    }
    return TaskRecoveryEngine.instance;
  }

  /**
   * Asserts whether a task is eligible for safe resumption
   */
  public async validateResumeEligibility(task: ContinuousTask, targetDeviceId: string): Promise<{ eligible: boolean; reason?: string }> {
    // 1. Kill Switch
    meshSecurity.assertSystemActive();

    // 2. Checkpoint validation
    if (!task.checkpointId) {
      return { eligible: false, reason: "No execution checkpoint associated with task." };
    }
    const checkpoint = checkpointManager.getCheckpoint(task.checkpointId);
    if (!checkpoint) {
      return { eligible: false, reason: `Checkpoint [${task.checkpointId}] missing from store.` };
    }

    // 3. Target device validation
    const device = await deviceRegistry.verifyDevice(targetDeviceId);
    if (device.status === "offline") {
      return { eligible: false, reason: `Target execution device [${device.name}] is offline.` };
    }
    if (!device.trusted) {
      return { eligible: false, reason: `Target execution device [${device.name}] is untrusted.` };
    }

    return { eligible: true };
  }
}

export const taskRecoveryEngine = TaskRecoveryEngine.getInstance();
