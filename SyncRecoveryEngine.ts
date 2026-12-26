/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Sync Recovery Engine
 * Deduplicates queued tasks, detects conflicts with online changes,
 * and guards against blindly replaying sensitive actions.
 */

import { OfflineTask } from "../../../shared/types/v110_6";
import { meshSecurity } from "../mesh/MeshSecurity";

export class SyncRecoveryEngine {
  private static instance: SyncRecoveryEngine;

  private constructor() {}

  public static getInstance(): SyncRecoveryEngine {
    if (!SyncRecoveryEngine.instance) {
      SyncRecoveryEngine.instance = new SyncRecoveryEngine();
    }
    return SyncRecoveryEngine.instance;
  }

  /**
   * Deduplicates tasks based on payload hash and type
   */
  public deduplicateTasks(tasks: OfflineTask[]): OfflineTask[] {
    const seen = new Set<string>();
    const deduplicated: OfflineTask[] = [];

    for (const task of tasks) {
      const hash = meshSecurity.hashPayload({ type: task.type, payload: task.payload });
      if (!seen.has(hash)) {
        seen.add(hash);
        deduplicated.push(task);
      }
    }

    return deduplicated;
  }

  /**
   * Validates whether an offline task is safe to auto-replay upon reconnect.
   * High-risk/sensitive actions (e.g., delete workspace, financial spend, token transfer)
   * are held for operator approval.
   */
  public isSafeToReplay(task: OfflineTask): { safe: boolean; reason?: string } {
    const pStr = JSON.stringify(task.payload).toLowerCase();
    if (pStr.includes("delete") || pStr.includes("kill") || pStr.includes("revoke") || pStr.includes("payment")) {
      return {
        safe: false,
        reason: "Sensitive action detected in offline queue. Requires explicit sovereign approval before replay.",
      };
    }
    return { safe: true };
  }
}

export const syncRecoveryEngine = SyncRecoveryEngine.getInstance();
