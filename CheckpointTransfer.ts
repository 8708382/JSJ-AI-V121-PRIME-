/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Checkpoint Transfer Engine
 * Generates cryptographically verifiable execution checkpoints with SHA-256 integrity hashes.
 */

import crypto from "crypto";
import { TaskCheckpoint } from "../../../shared/types/v110_6";
import { meshSecurity } from "../mesh/MeshSecurity";

export class CheckpointTransfer {
  private static instance: CheckpointTransfer;
  private checkpoints: Map<string, TaskCheckpoint> = new Map();

  private constructor() {
    this.seedDefaultCheckpoints();
  }

  public static getInstance(): CheckpointTransfer {
    if (!CheckpointTransfer.instance) {
      CheckpointTransfer.instance = new CheckpointTransfer();
    }
    return CheckpointTransfer.instance;
  }

  private seedDefaultCheckpoints(): void {
    const cp: TaskCheckpoint = {
      id: "chk-opt-v110-step3",
      taskId: "task-code-opt-1",
      timestamp: Date.now() - 1000 * 60 * 5,
      stepIndex: 3,
      totalSteps: 5,
      progressPercent: 68,
      serializedState: {
        currentModule: "src/components/chat/ChatMessagesList.tsx",
        renderOptimized: true,
        testsPassed: 4,
      },
      memoryContextSnapshot: {
        activeSessionId: "session_master_01",
        userIntent: "Optimize UI re-rendering overhead by 45%",
      },
      integrityHash: "a89cf129e84b71d99ef87b0a884e1b8c199042b93478d103982e01a88b8e0102",
    };
    this.checkpoints.set(cp.id, cp);
  }

  /**
   * Creates a tamper-evident task checkpoint
   */
  public createCheckpoint(
    taskId: string,
    stepIndex: number,
    totalSteps: number,
    progressPercent: number,
    serializedState: Record<string, any>,
    memoryContextSnapshot: Record<string, any>
  ): TaskCheckpoint {
    meshSecurity.assertSystemActive();
    const id = `chk-${taskId}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const timestamp = Date.now();

    const rawPayload = {
      id,
      taskId,
      timestamp,
      stepIndex,
      totalSteps,
      progressPercent,
      serializedState,
      memoryContextSnapshot,
    };

    const integrityHash = meshSecurity.hashPayload(rawPayload);

    const checkpoint: TaskCheckpoint = {
      ...rawPayload,
      integrityHash,
    };

    this.checkpoints.set(id, checkpoint);
    return checkpoint;
  }

  /**
   * Verifies checkpoint integrity hash
   */
  public verifyIntegrity(checkpoint: TaskCheckpoint): boolean {
    const { integrityHash, ...raw } = checkpoint;
    const computed = meshSecurity.hashPayload(raw);
    return computed === integrityHash;
  }

  public getCheckpoint(id: string): TaskCheckpoint | undefined {
    return this.checkpoints.get(id);
  }
}

export const checkpointTransfer = CheckpointTransfer.getInstance();
