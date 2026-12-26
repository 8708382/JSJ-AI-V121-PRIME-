/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Reconnect Engine
 * Orchestrates controlled resynchronization when network transitions back to ONLINE.
 */

import { OfflineSyncSummary, OfflineTask } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { SovereignAuditTimeline } from "../../v110_5/SovereignAuditTimeline";
import { meshSecurity } from "../mesh/MeshSecurity";
import { deviceRegistry } from "../mesh/DeviceRegistry";
import { offlineTaskQueue } from "./OfflineTaskQueue";
import { syncRecoveryEngine } from "./SyncRecoveryEngine";
import { offlineRouter } from "./OfflineRouter";

export class ReconnectEngine {
  private static instance: ReconnectEngine;
  private isSyncing: boolean = false;

  private constructor() {}

  public static getInstance(): ReconnectEngine {
    if (!ReconnectEngine.instance) {
      ReconnectEngine.instance = new ReconnectEngine();
    }
    return ReconnectEngine.instance;
  }

  /**
   * Called when network connection is restored
   */
  public async handleReconnect(deviceId: string = "dev-android-pixel9"): Promise<OfflineSyncSummary> {
    meshSecurity.assertSystemActive();
    offlineRouter.setOnline(true);

    if (this.isSyncing) {
      throw new Error("Synchronization cycle already in progress.");
    }

    this.isSyncing = true;
    EventIntelligenceBus.getInstance().publish(
      "offline.sync.started",
      "ReconnectEngine",
      { deviceId, timestamp: Date.now() }
    );

    try {
      // 1. Validate device trust
      const device = await deviceRegistry.verifyDevice(deviceId);

      // 2. Fetch queued tasks
      const rawTasks = await offlineTaskQueue.getQueued();

      // 3. Deduplicate
      const deduplicated = syncRecoveryEngine.deduplicateTasks(rawTasks);

      let syncedCount = 0;
      let failedCount = 0;
      let conflictsResolved = 0;
      const processedTasks: OfflineTask[] = [];

      for (const task of deduplicated) {
        // 4. Validate safety against blind replay of sensitive actions
        const safety = syncRecoveryEngine.isSafeToReplay(task);
        if (!safety.safe) {
          offlineTaskQueue.updateStatus(task.id, "failed", null, safety.reason);
          failedCount++;
          conflictsResolved++;
          processedTasks.push(task);
          continue;
        }

        // 5. Controlled replay execution
        try {
          // Mark syncing
          offlineTaskQueue.updateStatus(task.id, "syncing");
          // Simulated synchronous execution/cloud processing
          await new Promise((r) => setTimeout(r, 40));

          offlineTaskQueue.updateStatus(task.id, "completed", { syncedAt: Date.now() });
          syncedCount++;
          processedTasks.push(task);
        } catch (err: any) {
          offlineTaskQueue.incrementRetry(task.id, err.message);
          failedCount++;
          processedTasks.push(task);
        }
      }

      const summary: OfflineSyncSummary = {
        processed: deduplicated.length,
        synced: syncedCount,
        failed: failedCount,
        conflictsResolved,
        tasks: processedTasks,
      };

      EventIntelligenceBus.getInstance().publish(
        "offline.sync.completed",
        "ReconnectEngine",
        {
          deviceId,
          processed: summary.processed,
          synced: summary.synced,
          failed: summary.failed,
        }
      );

      SovereignAuditTimeline.getInstance().recordEvent({
        initiator: device.name,
        agent: "ReconnectEngine",
        actionSummary: `Processed reconnect sync: ${syncedCount} tasks synced, ${failedCount} held/failed`,
        permissionState: "OFFLINE_SYNC_REPLAY",
        beforeStateHash: `queued:${rawTasks.length}`,
        afterStateHash: `synced:${syncedCount}`,
        resultStatus: "SUCCESS",
      });

      return summary;
    } catch (err: any) {
      EventIntelligenceBus.getInstance().publish(
        "offline.sync.failed",
        "ReconnectEngine",
        { deviceId, error: err.message }
      );
      throw err;
    } finally {
      this.isSyncing = false;
    }
  }
}

export const reconnectEngine = ReconnectEngine.getInstance();
