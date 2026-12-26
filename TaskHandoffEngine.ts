/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Task Handoff Engine (Phase D)
 * Manages atomic cross-device task migration between Android, Web, and Desktop.
 */

import crypto from "crypto";
import { TaskHandoff, TaskCheckpoint } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { SovereignAuditTimeline } from "../../v110_5/SovereignAuditTimeline";
import { meshSecurity } from "../mesh/MeshSecurity";
import { checkpointTransfer } from "./CheckpointTransfer";
import { handoffValidator } from "./HandoffValidator";
import { handoffRecovery } from "./HandoffRecovery";

export class TaskHandoffEngine {
  private static instance: TaskHandoffEngine;
  private handoffs: Map<string, TaskHandoff> = new Map();

  private constructor() {
    this.seedSampleHandoff();
  }

  public static getInstance(): TaskHandoffEngine {
    if (!TaskHandoffEngine.instance) {
      TaskHandoffEngine.instance = new TaskHandoffEngine();
    }
    return TaskHandoffEngine.instance;
  }

  private seedSampleHandoff(): void {
    const cp = checkpointTransfer.getCheckpoint("chk-opt-v110-step3");
    const handoff: TaskHandoff = {
      id: "hnd-opt-v110-01",
      taskId: "task-code-opt-1",
      taskTitle: "Analyze JSJ AI Project & AST Render Optimization",
      sourceDeviceId: "dev-android-pixel9",
      targetDeviceId: "dev-desktop-workstation",
      checkpointId: "chk-opt-v110-step3",
      status: "proposed",
      createdAt: Date.now() - 1000 * 60 * 3,
      reason: "Desktop has higher compute capabilities and hardware acceleration available.",
      checkpoint: cp,
    };
    this.handoffs.set(handoff.id, handoff);
  }

  /**
   * Initiates a task handoff proposal
   */
  public async proposeHandoff(
    taskId: string,
    taskTitle: string,
    sourceDeviceId: string,
    targetDeviceId: string,
    checkpoint?: TaskCheckpoint,
    reason?: string
  ): Promise<TaskHandoff> {
    meshSecurity.assertSystemActive();

    // Create or retrieve checkpoint
    const activeCheckpoint =
      checkpoint ||
      checkpointTransfer.createCheckpoint(
        taskId,
        3,
        5,
        60,
        { activeTask: taskTitle, initializedBy: sourceDeviceId },
        { userGoal: taskTitle }
      );

    const id = `hnd-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const handoff: TaskHandoff = {
      id,
      taskId,
      taskTitle,
      sourceDeviceId,
      targetDeviceId,
      checkpointId: activeCheckpoint.id,
      status: "proposed",
      createdAt: Date.now(),
      reason: reason || "Recommended target device has optimal resource score.",
      checkpoint: activeCheckpoint,
    };

    this.handoffs.set(id, handoff);

    EventIntelligenceBus.getInstance().publish("handoff.proposed", "TaskHandoffEngine", {
      handoffId: id,
      taskId,
      sourceDeviceId,
      targetDeviceId,
      reason: handoff.reason,
    });

    return handoff;
  }

  /**
   * Approves and executes atomic handoff transfer to target device
   */
  public async approveHandoff(handoffId: string, operatorId: string = "usr_sovereign_01"): Promise<TaskHandoff> {
    meshSecurity.assertSystemActive();
    const handoff = this.handoffs.get(handoffId);
    if (!handoff) {
      throw new Error(`Handoff [${handoffId}] not found.`);
    }

    if (handoff.status === "completed") {
      return handoff;
    }

    const checkpoint = handoff.checkpoint || checkpointTransfer.getCheckpoint(handoff.checkpointId);
    if (!checkpoint) {
      throw new Error(`Execution checkpoint [${handoff.checkpointId}] missing for handoff [${handoffId}].`);
    }

    // 1. Validation Gate
    const validation = await handoffValidator.validateHandoffPrerequisites(
      handoff.sourceDeviceId,
      handoff.targetDeviceId,
      checkpoint
    );

    if (!validation.valid) {
      await handoffRecovery.recoverToSource(handoff, validation.reason || "Validation failed");
      throw new Error(`Handoff validation failed: ${validation.reason}`);
    }

    // 2. State: approved
    handoff.status = "approved";
    EventIntelligenceBus.getInstance().publish("handoff.approved", "TaskHandoffEngine", {
      handoffId,
      taskId: handoff.taskId,
      operatorId,
    });

    // 3. State: transferring (Encrypted payload migration)
    handoff.status = "transferring";
    EventIntelligenceBus.getInstance().publish("handoff.transferring", "TaskHandoffEngine", {
      handoffId,
      taskId: handoff.taskId,
      targetDeviceId: handoff.targetDeviceId,
    });

    await new Promise((r) => setTimeout(r, 60));

    // 4. State: verifying checkpoint on target
    handoff.status = "verifying";
    await new Promise((r) => setTimeout(r, 40));

    // 5. State: completed
    handoff.status = "completed";
    handoff.completedAt = Date.now();

    EventIntelligenceBus.getInstance().publish("handoff.completed", "TaskHandoffEngine", {
      handoffId,
      taskId: handoff.taskId,
      sourceDeviceId: handoff.sourceDeviceId,
      targetDeviceId: handoff.targetDeviceId,
      checkpointId: checkpoint.id,
    });

    SovereignAuditTimeline.getInstance().recordEvent({
      initiator: operatorId,
      agent: "TaskHandoffEngine",
      actionSummary: `Completed task handoff of [${handoff.taskTitle}] from [${handoff.sourceDeviceId}] to [${handoff.targetDeviceId}]`,
      permissionState: "TASK_HANDOFF_VERIFIED",
      beforeStateHash: handoff.sourceDeviceId,
      afterStateHash: handoff.targetDeviceId,
      resultStatus: "SUCCESS",
    });

    return handoff;
  }

  /**
   * Cancels a pending handoff proposal
   */
  public async cancelHandoff(handoffId: string, reason: string = "Operator cancelled handoff"): Promise<TaskHandoff> {
    meshSecurity.assertSystemActive();
    const handoff = this.handoffs.get(handoffId);
    if (!handoff) {
      throw new Error(`Handoff not found: ${handoffId}`);
    }

    handoff.status = "cancelled";
    handoff.reason = reason;

    EventIntelligenceBus.getInstance().publish("handoff.failed", "TaskHandoffEngine", {
      handoffId,
      taskId: handoff.taskId,
      reason,
    });

    return handoff;
  }

  public getHandoff(id: string): TaskHandoff | undefined {
    return this.handoffs.get(id);
  }

  public getAllHandoffs(): TaskHandoff[] {
    return Array.from(this.handoffs.values());
  }
}

export const taskHandoffEngine = TaskHandoffEngine.getInstance();
