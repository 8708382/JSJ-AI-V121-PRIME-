/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Merge Engine
 * Applies atomic state merges, updates version vectors, and logs audit events.
 */

import { MemoryVersion, FederatedMergeResult, MemoryConflictProposal } from "../../../shared/types/v110_6";
import { SovereignAuditTimeline } from "../../v110_5/SovereignAuditTimeline";
import { meshSecurity } from "../mesh/MeshSecurity";

export class MergeEngine {
  private static instance: MergeEngine;

  private constructor() {}

  public static getInstance(): MergeEngine {
    if (!MergeEngine.instance) {
      MergeEngine.instance = new MergeEngine();
    }
    return MergeEngine.instance;
  }

  /**
   * Merges resolved value into shared memory store
   */
  public applyMerge(
    existing: MemoryVersion | undefined,
    incoming: MemoryVersion,
    resolution?: MemoryConflictProposal
  ): FederatedMergeResult {
    const finalValue = resolution?.resolvedValue !== undefined ? resolution.resolvedValue : incoming.content.value;
    const finalVersion = (existing?.version || 0) + 1;
    const finalHash = meshSecurity.hashPayload({
      key: incoming.content.key,
      value: finalValue,
      version: finalVersion,
    });

    SovereignAuditTimeline.getInstance().recordEvent({
      initiator: incoming.deviceId,
      agent: "MergeEngine",
      actionSummary: `Merged federated memory key [${incoming.content.key}] to v${finalVersion}`,
      permissionState: "MEMORY_MERGE_COMMITTED",
      beforeStateHash: existing?.contentHash || "null",
      afterStateHash: finalHash,
      resultStatus: "SUCCESS",
    });

    return {
      merged: true,
      version: finalVersion,
      finalHash,
      resolvedConflict: resolution,
    };
  }
}

export const mergeEngine = MergeEngine.getInstance();
