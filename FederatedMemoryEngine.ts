/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Federated Memory Engine (Phase F)
 * Unified cross-device decentralized memory synchronization.
 */

import { MemoryVersion, MemoryConflictProposal, FederatedMergeResult } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { meshSecurity } from "../mesh/MeshSecurity";
import { deviceRegistry } from "../mesh/DeviceRegistry";
import { memoryVersionEngine } from "./MemoryVersionEngine";
import { memoryConflictResolver } from "./MemoryConflictResolver";
import { mergeEngine } from "./MergeEngine";

export class FederatedMemoryEngine {
  private static instance: FederatedMemoryEngine;
  private sharedMemories: Map<string, MemoryVersion> = new Map();
  private pendingConflicts: Map<string, MemoryConflictProposal> = new Map();

  private constructor() {
    this.seedDefaultMemories();
  }

  public static getInstance(): FederatedMemoryEngine {
    if (!FederatedMemoryEngine.instance) {
      FederatedMemoryEngine.instance = new FederatedMemoryEngine();
    }
    return FederatedMemoryEngine.instance;
  }

  private seedDefaultMemories(): void {
    const mem1 = memoryVersionEngine.createVersion(
      "mem-lang-pref",
      "dev-desktop-workstation",
      1,
      { key: "preferred_language", value: "Hinglish / Hindi-English Hybrid", category: "preference" },
      0.95
    );
    const mem2 = memoryVersionEngine.createVersion(
      "mem-theme",
      "dev-android-pixel9",
      1,
      { key: "ui_theme", value: "dark", category: "preference" },
      0.99
    );
    const mem3 = memoryVersionEngine.createVersion(
      "mem-deploy-mode",
      "dev-web-client-live",
      1,
      { key: "safe_deploy_policy", value: "5_gates_mandatory", category: "rule" },
      1.0
    );

    this.sharedMemories.set(mem1.content.key, mem1);
    this.sharedMemories.set(mem2.content.key, mem2);
    this.sharedMemories.set(mem3.content.key, mem3);
  }

  /**
   * Synchronizes an incoming memory version from a device
   */
  public async syncMemory(incoming: MemoryVersion): Promise<FederatedMergeResult> {
    meshSecurity.assertSystemActive();
    await deviceRegistry.verifyDevice(incoming.deviceId);

    EventIntelligenceBus.getInstance().publish(
      "memory.sync.started",
      "FederatedMemoryEngine",
      { deviceId: incoming.deviceId, key: incoming.content.key, version: incoming.version }
    );

    const existing = this.sharedMemories.get(incoming.content.key);

    // If memory doesn't exist yet, insert directly
    if (!existing) {
      this.sharedMemories.set(incoming.content.key, incoming);
      return {
        merged: true,
        version: incoming.version,
        finalHash: incoming.contentHash,
      };
    }

    // If identical hash, no conflict
    if (memoryVersionEngine.isIdentical(existing, incoming)) {
      return {
        merged: true,
        version: existing.version,
        finalHash: existing.contentHash,
      };
    }

    // Conflict detected: resolve
    const conflictProposal = memoryConflictResolver.resolveConflict(existing, incoming);

    if (conflictProposal.status === "pending_review") {
      this.pendingConflicts.set(conflictProposal.conflictId, conflictProposal);
      return {
        merged: false,
        version: existing.version,
        finalHash: existing.contentHash,
        resolvedConflict: conflictProposal,
      };
    }

    // Auto-resolve and merge
    const mergeResult = mergeEngine.applyMerge(existing, incoming, conflictProposal);
    const updatedVersion = memoryVersionEngine.createVersion(
      existing.memoryId,
      incoming.deviceId,
      mergeResult.version,
      {
        key: incoming.content.key,
        value: conflictProposal.resolvedValue,
        category: incoming.content.category,
      },
      Math.max(existing.confidence, incoming.confidence)
    );

    this.sharedMemories.set(incoming.content.key, updatedVersion);

    EventIntelligenceBus.getInstance().publish(
      "memory.merged",
      "FederatedMemoryEngine",
      {
        key: incoming.content.key,
        version: updatedVersion.version,
        resolvedBy: conflictProposal.strategy,
      }
    );

    return mergeResult;
  }

  public getMemory(key: string): MemoryVersion | undefined {
    return this.sharedMemories.get(key);
  }

  public getAllMemories(): MemoryVersion[] {
    return Array.from(this.sharedMemories.values());
  }

  public getPendingConflicts(): MemoryConflictProposal[] {
    return Array.from(this.pendingConflicts.values());
  }

  public approveConflictResolution(conflictId: string, chosenValue: any): FederatedMergeResult {
    meshSecurity.assertSystemActive();
    const proposal = this.pendingConflicts.get(conflictId);
    if (!proposal) {
      throw new Error(`Conflict [${conflictId}] not found.`);
    }

    proposal.status = "approved";
    proposal.resolvedValue = chosenValue;

    const existing = this.sharedMemories.get(proposal.key);
    const mergeResult = mergeEngine.applyMerge(existing, proposal.incomingVersion, proposal);

    const updated = memoryVersionEngine.createVersion(
      existing ? existing.memoryId : `mem-${proposal.key}`,
      "operator_manual",
      mergeResult.version,
      { key: proposal.key, value: chosenValue, category: proposal.sourceVersion.content.category }
    );

    this.sharedMemories.set(proposal.key, updated);
    this.pendingConflicts.delete(conflictId);

    EventIntelligenceBus.getInstance().publish(
      "memory.merged",
      "FederatedMemoryEngine",
      { key: proposal.key, version: updated.version, resolvedBy: "user_approval" }
    );

    return mergeResult;
  }

  /**
   * Phase 7: Chat Memory Integration
   * Analyzes conversation message & response, checks sensitivity, and synchronizes federated memory
   */
  public async process(
    userId: string,
    message: string,
    response: string,
    deviceId: string = "dev-web-client-live"
  ): Promise<FederatedMergeResult | null> {
    try {
      const lower = message.toLowerCase();

      // Sensitivity check: Never synchronize passwords, API secrets, tokens or credit cards
      const sensitivePatterns = [
        /password/i,
        /secret/i,
        /api[_-]?key/i,
        /bearer\s+[a-zA-Z0-9_\-\.]+/i,
        /private[_-]?key/i,
        /\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/, // credit card
      ];
      for (const pattern of sensitivePatterns) {
        if (pattern.test(message)) {
          return null;
        }
      }

      // Detect preference updates
      let extractedKey: string | null = null;
      let extractedValue: any = null;
      let category: "preference" | "fact" | "rule" | "context" = "preference";

      if (lower.includes("prefer") || lower.includes("pasand") || lower.includes("language")) {
        if (lower.includes("hindi") || lower.includes("hinglish")) {
          extractedKey = "preferred_language";
          extractedValue = lower.includes("hinglish") ? "Hinglish / Hindi-English Hybrid" : "Hindi";
        } else if (lower.includes("english")) {
          extractedKey = "preferred_language";
          extractedValue = "English";
        }
      } else if (lower.includes("theme") || lower.includes("dark mode") || lower.includes("light mode")) {
        extractedKey = "ui_theme";
        extractedValue = lower.includes("light") ? "light" : "dark";
      } else if (lower.includes("my name is") || lower.includes("mera naam")) {
        const match = message.match(/(?:my name is|mera naam)\s+([a-zA-Z0-9_\-]+)/i);
        if (match && match[1]) {
          extractedKey = "user_display_name";
          extractedValue = match[1];
          category = "fact";
        }
      }

      if (!extractedKey) {
        return null;
      }

      const existing = this.sharedMemories.get(extractedKey);
      const nextVersion = existing ? existing.version + 1 : 1;
      const memVersion = memoryVersionEngine.createVersion(
        existing ? existing.memoryId : `mem-${extractedKey}`,
        deviceId,
        nextVersion,
        { key: extractedKey, value: extractedValue, category },
        0.96
      );

      return await this.syncMemory(memVersion);
    } catch (e: any) {
      console.warn("[FederatedMemoryEngine.process] Non-critical memory sync issue:", e.message);
      return null;
    }
  }
}

export const federatedMemoryEngine = FederatedMemoryEngine.getInstance();
