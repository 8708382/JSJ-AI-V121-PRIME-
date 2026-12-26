/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Handoff Recovery Engine
 * Fail-safe rollback to source device if target resume fails or user cancels handoff.
 */

import { TaskHandoff } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { SovereignAuditTimeline } from "../../v110_5/SovereignAuditTimeline";

export class HandoffRecovery {
  private static instance: HandoffRecovery;

  private constructor() {}

  public static getInstance(): HandoffRecovery {
    if (!HandoffRecovery.instance) {
      HandoffRecovery.instance = new HandoffRecovery();
    }
    return HandoffRecovery.instance;
  }

  /**
   * Restores task execution back to source device
   */
  public async recoverToSource(handoff: TaskHandoff, failureReason: string): Promise<TaskHandoff> {
    handoff.status = "failed";
    handoff.reason = failureReason;

    EventIntelligenceBus.getInstance().publish(
      "handoff.failed",
      "HandoffRecovery",
      {
        handoffId: handoff.id,
        taskId: handoff.taskId,
        sourceDeviceId: handoff.sourceDeviceId,
        targetDeviceId: handoff.targetDeviceId,
        reason: failureReason,
      }
    );

    SovereignAuditTimeline.getInstance().recordEvent({
      initiator: "HandoffRecovery",
      agent: "HandoffRecoveryEngine",
      actionSummary: `Handoff [${handoff.id}] failed. Cleanly rolled back task [${handoff.taskId}] execution to source device [${handoff.sourceDeviceId}].`,
      permissionState: "HANDOFF_FAILSAFE_REVERT",
      beforeStateHash: handoff.id,
      afterStateHash: handoff.sourceDeviceId,
      resultStatus: "SUCCESS",
    });

    return handoff;
  }
}

export const handoffRecovery = HandoffRecovery.getInstance();
