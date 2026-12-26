/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Memory Conflict Resolver
 * Detects divergent device memories, generates merge proposals,
 * and eliminates silent overwriting of conflicting user preferences.
 */

import crypto from "crypto";
import { MemoryVersion, MemoryConflictProposal } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";

export class MemoryConflictResolver {
  private static instance: MemoryConflictResolver;

  private constructor() {}

  public static getInstance(): MemoryConflictResolver {
    if (!MemoryConflictResolver.instance) {
      MemoryConflictResolver.instance = new MemoryConflictResolver();
    }
    return MemoryConflictResolver.instance;
  }

  /**
   * Evaluates two conflicting memory versions for the same key
   */
  public resolveConflict(existing: MemoryVersion, incoming: MemoryVersion): MemoryConflictProposal {
    const conflictId = `cnf-mem-${crypto.randomBytes(4).toString("hex")}`;

    // 1. Confidence differential check
    if (Math.abs(incoming.confidence - existing.confidence) >= 0.15) {
      const winner = incoming.confidence > existing.confidence ? incoming : existing;
      const proposal: MemoryConflictProposal = {
        conflictId,
        key: incoming.content.key,
        sourceVersion: existing,
        incomingVersion: incoming,
        strategy: "highest_confidence",
        resolvedValue: winner.content.value,
        status: "auto_resolved",
      };

      EventIntelligenceBus.getInstance().publish("memory.conflict", "MemoryConflictResolver", {
        conflictId,
        key: incoming.content.key,
        resolution: "highest_confidence",
        winnerDeviceId: winner.deviceId,
      });

      return proposal;
    }

    // 2. Timestamp differential check (if updated more than 1 minute apart)
    if (Math.abs(incoming.updatedAt - existing.updatedAt) > 60 * 1000) {
      const newer = incoming.updatedAt > existing.updatedAt ? incoming : existing;
      const proposal: MemoryConflictProposal = {
        conflictId,
        key: incoming.content.key,
        sourceVersion: existing,
        incomingVersion: incoming,
        strategy: "latest_timestamp",
        resolvedValue: newer.content.value,
        status: "auto_resolved",
      };

      EventIntelligenceBus.getInstance().publish("memory.conflict", "MemoryConflictResolver", {
        conflictId,
        key: incoming.content.key,
        resolution: "latest_timestamp",
        winnerDeviceId: newer.deviceId,
      });

      return proposal;
    }

    // 3. User approval required for tight contradictory values (e.g. Hindi vs Hinglish)
    const proposal: MemoryConflictProposal = {
      conflictId,
      key: incoming.content.key,
      sourceVersion: existing,
      incomingVersion: incoming,
      strategy: "user_approval_required",
      resolvedValue: incoming.content.value, // default candidate
      status: "pending_review",
    };

    EventIntelligenceBus.getInstance().publish("memory.conflict", "MemoryConflictResolver", {
      conflictId,
      key: incoming.content.key,
      status: "pending_review",
      sourceValue: existing.content.value,
      incomingValue: incoming.content.value,
    });

    return proposal;
  }
}

export const memoryConflictResolver = MemoryConflictResolver.getInstance();
