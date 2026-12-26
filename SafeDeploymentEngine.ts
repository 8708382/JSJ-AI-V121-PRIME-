/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.5 — Safe Change Deployment Engine
 * Strict Lifecycle: Review → Approval → Snapshot → Apply → Test → Verify → Rollback Ready
 */

import { EmergencyKillSwitch } from "../v110_4/EmergencyKillSwitch";
import { changeSetStore } from "./ChangeSetStore";
import { snapshotManager } from "./SnapshotManager";
import { diffExecutor } from "./DiffExecutor";
import { autonomousTestingLab } from "./AutonomousTestingLab";
import { SovereignAuditTimeline } from "./SovereignAuditTimeline";
import { EventIntelligenceBus } from "./EventIntelligenceBus";
import { deploymentHealthMonitor } from "./DeploymentHealthMonitor";
import { canaryDeploymentEngine } from "./CanaryDeploymentEngine";

export class SafeDeploymentEngine {
  private static instance: SafeDeploymentEngine;

  private constructor() {}

  public static getInstance(): SafeDeploymentEngine {
    if (!SafeDeploymentEngine.instance) {
      SafeDeploymentEngine.instance = new SafeDeploymentEngine();
    }
    return SafeDeploymentEngine.instance;
  }

  public async deploy(changeSetId: string, userId: string): Promise<{
    success: boolean;
    status: string;
    snapshotId?: string;
    tests?: any;
    reason?: string;
    canaryMetrics?: any;
  }> {
    const eventBus = EventIntelligenceBus.getInstance();
    const auditTimeline = SovereignAuditTimeline.getInstance();

    // 1. Kill switch check
    EmergencyKillSwitch.getInstance().assertSystemActive();

    // 2. Load approved change set
    const changeSet = await changeSetStore.get(changeSetId);
    if (!changeSet) {
      throw new Error(`Change set '${changeSetId}' not found.`);
    }

    if (changeSet.status !== "approved") {
      throw new Error(
        `Change set '${changeSetId}' is not in approved state (current: '${changeSet.status}'). Must pass Approval Security first.`
      );
    }

    // Optional: Canary Deployment Mode (Feature 2)
    let canaryResult = null;
    if (changeSet.canaryModeEnabled) {
      canaryResult = await canaryDeploymentEngine.evaluateCanary(changeSet, changeSet.canaryTrafficPercent || 10);
      if (!canaryResult.passed) {
        return {
          success: false,
          status: "failed",
          reason: `Canary deployment failed: ${canaryResult.details}`,
          canaryMetrics: canaryResult,
        };
      }
    }

    eventBus.publish("task.updated", "SafeDeploymentEngine", {
      type: "deployment.started",
      changeSetId,
    });

    // 3. Create rollback snapshot
    const snapshot = await snapshotManager.create({
      changeSetId,
      userId,
    });

    eventBus.publish("task.updated", "SafeDeploymentEngine", {
      type: "deployment.snapshot.created",
      changeSetId,
      snapshotId: snapshot.id,
    });

    await changeSetStore.update(changeSetId, {
      status: "applying",
      snapshotId: snapshot.id,
    });

    try {
      // 4. Apply only approved changes
      await diffExecutor.apply(changeSet.changes);

      // 5. Verification state
      await changeSetStore.update(changeSetId, {
        status: "verifying",
        appliedAt: new Date(),
      });

      eventBus.publish("task.updated", "SafeDeploymentEngine", {
        type: "deployment.testing",
        changeSetId,
      });

      // 6. Post-deployment testing (5 Gates)
      const testResult = await autonomousTestingLab.run({
        changeSetId,
        mode: "post_apply",
      });

      // 7. Success
      if (testResult.passed) {
        await changeSetStore.update(changeSetId, {
          status: "completed",
        });

        auditTimeline.appendRecord(
          userId,
          "SafeDeploymentEngine",
          `Deployment completed successfully for ${changeSetId}. Verified with 5/5 gates passed.`,
          "DEPLOYMENT_COMPLETED",
          "SUCCESS"
        );

        eventBus.publish("task.updated", "SafeDeploymentEngine", {
          type: "deployment.completed",
          changeSetId,
          snapshotId: snapshot.id,
          testScore: testResult.score,
        });

        // Feature 3: Activate Deployment Health Monitor
        deploymentHealthMonitor.startObservation(
          changeSetId,
          snapshot.id,
          async (reason: string) => {
            console.warn(`[Auto-Rollback Triggered by Health Monitor]: ${reason}`);
            await this.rollback(changeSetId, snapshot.id, reason);
          }
        );

        return {
          success: true,
          status: "completed",
          snapshotId: snapshot.id,
          tests: testResult,
          canaryMetrics: canaryResult,
        };
      }

      // 8. Test failed → automatic rollback
      await this.rollback(
        changeSetId,
        snapshot.id,
        "post_deployment_test_failed"
      );

      return {
        success: false,
        status: "rolled_back",
        reason: "Post deployment tests failed. Automatically restored from snapshot.",
      };
    } catch (error: any) {
      // Unexpected error → automatic rollback
      console.error("[SafeDeploymentEngine Error]:", error);
      await this.rollback(
        changeSetId,
        snapshot.id,
        `deployment_error: ${error.message}`
      );

      throw error;
    }
  }

  public async rollback(
    changeSetId: string,
    snapshotId: string,
    reason: string
  ): Promise<{ success: boolean; changeSetId: string; snapshotId: string; reason: string }> {
    const eventBus = EventIntelligenceBus.getInstance();
    const auditTimeline = SovereignAuditTimeline.getInstance();

    await snapshotManager.restore(snapshotId);

    await changeSetStore.update(changeSetId, {
      status: "rolled_back",
      rolledBackAt: new Date(),
    });

    auditTimeline.appendRecord(
      "SafeDeploymentEngine",
      "RollbackManager",
      `Rolled back ChangeSet ${changeSetId} to snapshot ${snapshotId}. Reason: ${reason}`,
      "DEPLOYMENT_ROLLED_BACK",
      "REVERTED"
    );

    eventBus.publish("task.updated", "SafeDeploymentEngine", {
      type: "deployment.rollback",
      changeSetId,
      snapshotId,
      reason,
    });

    return {
      success: true,
      changeSetId,
      snapshotId,
      reason,
    };
  }
}

export const safeDeploymentEngine = SafeDeploymentEngine.getInstance();
