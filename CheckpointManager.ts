/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Checkpoint Manager
 * Manages atomic execution snapshots for interrupted and continuous tasks.
 */

import crypto from "crypto";
import { TaskCheckpoint } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { meshSecurity } from "../mesh/MeshSecurity";

export class CheckpointManager {
  private static instance: CheckpointManager;
  private checkpoints: Map<string, TaskCheckpoint> = new Map();

  private constructor() {
    this.seedDefaultCheckpoints();
  }

  public static getInstance(): CheckpointManager {
    if (!CheckpointManager.instance) {
      CheckpointManager.instance = new CheckpointManager();
    }
    return CheckpointManager.instance;
  }

  private seedDefaultCheckpoints(): void {
    const cp: TaskCheckpoint = {
      id: "cp-continuous-01",
      taskId: "task-code-opt-1",
      timestamp: Date.now() - 1000 * 60 * 4,
      stepIndex: 3,
      totalSteps: 5,
      progressPercent: 68,
      serializedState: {
        lastAnalyzedFile: "src/components/chat/ChatMessagesList.tsx",
        benchmarksGenerated: true,
      },
      memoryContextSnapshot: {
        goal: "Optimize JSJ AI UI re-rendering overhead",
        targetScore: 99,
      },
      integrityHash: "46f827113e110b99147e8c005b8ef6c01192fa941829e1029c910248271a2810",
    };
    this.checkpoints.set(cp.id, cp);
  }

  public recordCheckpoint(
    taskId: string,
    stepIndex: number,
    totalSteps: number,
    progressPercent: number,
    state: Record<string, any>,
    context: Record<string, any>
  ): TaskCheckpoint {
    meshSecurity.assertSystemActive();
    const id = `cp-${taskId}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const timestamp = Date.now();
    const raw = {
      id,
      taskId,
      timestamp,
      stepIndex,
      totalSteps,
      progressPercent,
      serializedState: state,
      memoryContextSnapshot: context,
    };
    const integrityHash = meshSecurity.hashPayload(raw);
    const cp: TaskCheckpoint = { ...raw, integrityHash };
    this.checkpoints.set(id, cp);

    EventIntelligenceBus.getInstance().publish(
      "continuous.checkpoint.created",
      "CheckpointManager",
      { taskId, checkpointId: id, progressPercent }
    );

    return cp;
  }

  public getCheckpoint(id: string): TaskCheckpoint | undefined {
    return this.checkpoints.get(id);
  }
}

export const checkpointManager = CheckpointManager.getInstance();
