/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Memory Version Engine
 * Tracks cryptographic content hashes and version counters for federated memory nodes.
 */

import { MemoryVersion } from "../../../shared/types/v110_6";
import { meshSecurity } from "../mesh/MeshSecurity";

export class MemoryVersionEngine {
  private static instance: MemoryVersionEngine;

  private constructor() {}

  public static getInstance(): MemoryVersionEngine {
    if (!MemoryVersionEngine.instance) {
      MemoryVersionEngine.instance = new MemoryVersionEngine();
    }
    return MemoryVersionEngine.instance;
  }

  /**
   * Builds a versioned memory snapshot with computed content hash
   */
  public createVersion(
    memoryId: string,
    deviceId: string,
    version: number,
    content: { key: string; value: any; category: "preference" | "fact" | "rule" | "context" },
    confidence: number = 0.95
  ): MemoryVersion {
    const contentHash = meshSecurity.hashPayload({ memoryId, key: content.key, value: content.value });
    return {
      memoryId,
      deviceId,
      version,
      contentHash,
      updatedAt: Date.now(),
      confidence,
      content,
    };
  }

  /**
   * Compares two memory versions to detect equality or drift
   */
  public isIdentical(a: MemoryVersion, b: MemoryVersion): boolean {
    return a.contentHash === b.contentHash;
  }
}

export const memoryVersionEngine = MemoryVersionEngine.getInstance();
