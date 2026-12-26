/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Resume Coordinator
 * Coordinates atomic task restoration and state replay onto execution devices.
 */

import { ContinuousTask, TaskResumeResult } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { SovereignAuditTimeline } from "../../v110_5/SovereignAuditTimeline";
import { meshSecurity } from "../mesh/MeshSecurity";
import { checkpointManager } from "./CheckpointManager";
import { taskRecoveryEngine } from "./TaskRecoveryEngine";

export class ResumeCoordinator {
  private static instance: ResumeCoordinator;

  private constructor() {}

  public static getInstance(): ResumeCoordinator {
    if (!ResumeCoordinator.instance) {
      ResumeCoordinator.instance = new ResumeCoordinator();
    }
    return ResumeCoordinator.instance;
  }

  /**
   * Resumes an interrupted or handoff task
   */
  public async resumeTask(task: ContinuousTask, targetDeviceId: string): Promise<TaskResumeResult> {
    meshSecurity.assertSystemActive();

    EventIntelligenceBus.getInstance().publish(
      "continuous.recovery.started",
      "ResumeCoordinator",
      { taskId: task.taskId, targetDeviceId }
    );

    const validation = await taskRecoveryEngine.validateResumeEligibility(task, targetDeviceId);
    if (!validation.eligible) {
      throw new Error(`Task resumption rejected: ${validation.reason}`);
    }

    const checkpoint = checkpointManager.getCheckpoint(task.checkpointId!)!;

    // Replay state onto device
    task.executionDeviceId = targetDeviceId;
    task.status = "running";
    task.lastCheckpointAt = Date.now();
    task.executionHistory.push(
      `Resumed on ${targetDeviceId} at step ${checkpoint.stepIndex}/${checkpoint.totalSteps} (${checkpoint.progressPercent}%)`
    );

    EventIntelligenceBus.getInstance().publish(
      "continuous.task.resumed",
      "ResumeCoordinator",
      {
        taskId: task.taskId,
        targetDeviceId,
        checkpointId: checkpoint.id,
        progressPercent: checkpoint.progressPercent,
      }
    );

    SovereignAuditTimeline.getInstance().recordEvent({
      initiator: targetDeviceId,
      agent: "ResumeCoordinator",
      actionSummary: `Resumed continuous task [${task.title}] from checkpoint [${checkpoint.id}]`,
      permissionState: "TASK_RESUMED",
      beforeStateHash: "paused",
      afterStateHash: checkpoint.integrityHash,
      resultStatus: "SUCCESS",
    });

    return {
      success: true,
      taskId: task.taskId,
      resumedOnDeviceId: targetDeviceId,
      resumedFromCheckpointId: checkpoint.id,
      newStatus: "running",
      message: `Task resumed cleanly at ${checkpoint.progressPercent}% completion.`,
    };
  }
}

export const resumeCoordinator = ResumeCoordinator.getInstance();
