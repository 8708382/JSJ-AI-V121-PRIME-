/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Shared World State Engine (Phase B)
 * Cross-device synchronized global state with version-aware optimistic concurrency
 * and conflict detection.
 */

import { SharedWorldState, WorldStateSyncResult } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { SovereignAuditTimeline } from "../../v110_5/SovereignAuditTimeline";
import { WorldStateEngine } from "../../v110_5/WorldStateEngine";
import { meshSecurity } from "./MeshSecurity";

export class SharedWorldStateEngine {
  private static instance: SharedWorldStateEngine;
  private stateStore: Map<string, SharedWorldState> = new Map();

  private constructor() {
    this.seedDefaultState();
  }

  public static getInstance(): SharedWorldStateEngine {
    if (!SharedWorldStateEngine.instance) {
      SharedWorldStateEngine.instance = new SharedWorldStateEngine();
    }
    return SharedWorldStateEngine.instance;
  }

  private seedDefaultState(): void {
    const defaultUserId = "usr_sovereign_01";
    this.stateStore.set(defaultUserId, {
      userId: defaultUserId,
      activeTasks: ["task-code-opt-1", "task-mesh-sync-01"],
      pendingApprovals: ["cs-v110-opt-1"],
      activeWorkflows: ["wf-sovereign-continuous-deploy"],
      connectedDevices: ["dev-android-pixel9", "dev-desktop-workstation", "dev-web-client-live"],
      runningAgents: ["CognitiveSupervisor", "CriticAgent", "TaskHandoffCoordinator"],
      version: 1,
      updatedAt: Date.now(),
      networkStatus: "online",
      activeRoute: "desktop",
    });
  }

  /**
   * Retrieves current shared world state for user
   */
  public async get(userId: string = "usr_sovereign_01"): Promise<SharedWorldState> {
    let state = this.stateStore.get(userId);
    if (!state) {
      state = {
        userId,
        activeTasks: [],
        pendingApprovals: [],
        activeWorkflows: [],
        connectedDevices: [],
        runningAgents: [],
        version: 1,
        updatedAt: Date.now(),
        networkStatus: "online",
      };
      this.stateStore.set(userId, state);
    }
    return { ...state };
  }

  /**
   * Optimistic version-aware update flow
   */
  public async updateWorldState(incoming: SharedWorldState): Promise<WorldStateSyncResult> {
    meshSecurity.assertSystemActive();
    const current = await this.get(incoming.userId);

    // Conflict detection: incoming version must be strictly greater than current version
    if (incoming.version <= current.version) {
      EventIntelligenceBus.getInstance().publish(
        "world_state.conflict",
        "SharedWorldStateEngine",
        {
          userId: incoming.userId,
          incomingVersion: incoming.version,
          currentVersion: current.version,
        }
      );

      return {
        status: "conflict",
        version: current.version,
        current,
        conflictDetails: {
          incomingVersion: incoming.version,
          currentVersion: current.version,
          conflictingFields: ["version", "activeTasks", "connectedDevices"],
        },
      };
    }

    // Accept valid update
    const updatedState: SharedWorldState = {
      ...incoming,
      updatedAt: Date.now(),
    };
    this.stateStore.set(incoming.userId, updatedState);

    // Sync with V110.5 WorldStateEngine
    try {
      const v110World = WorldStateEngine.getInstance();
      v110World.updateSystemHealth({
        status: "healthy",
      });
    } catch {}

    EventIntelligenceBus.getInstance().publish(
      "world_state.updated",
      "SharedWorldStateEngine",
      {
        userId: incoming.userId,
        newVersion: updatedState.version,
        tasksCount: updatedState.activeTasks.length,
        devicesCount: updatedState.connectedDevices.length,
      }
    );

    SovereignAuditTimeline.getInstance().recordEvent({
      initiator: incoming.userId,
      agent: "SharedWorldStateEngine",
      actionSummary: `Synchronized SharedWorldState to v${updatedState.version} across mesh`,
      permissionState: "WORLD_STATE_SYNC",
      beforeStateHash: `v${current.version}`,
      afterStateHash: `v${updatedState.version}`,
      resultStatus: "SUCCESS",
    });

    return {
      status: "synced",
      version: updatedState.version,
      current: updatedState,
    };
  }

  /**
   * Increments version and pushes incremental state update
   */
  public async patch(userId: string, patchData: Partial<SharedWorldState>): Promise<SharedWorldState> {
    meshSecurity.assertSystemActive();
    const current = await this.get(userId);
    const updated: SharedWorldState = {
      ...current,
      ...patchData,
      version: current.version + 1,
      updatedAt: Date.now(),
    };
    this.stateStore.set(userId, updated);

    EventIntelligenceBus.getInstance().publish(
      "world_state.updated",
      "SharedWorldStateEngine",
      { userId, newVersion: updated.version }
    );

    return updated;
  }
}

export const sharedWorldStateEngine = SharedWorldStateEngine.getInstance();
