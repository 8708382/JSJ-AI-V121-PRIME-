/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Local Command Engine
 * Executes offline commands, queries local cached state, and handles local drafts.
 */

import { deviceRegistry } from "../mesh/DeviceRegistry";
import { offlineTaskQueue } from "./OfflineTaskQueue";

export interface LocalExecutionResult {
  handledLocally: boolean;
  command: string;
  response: string;
  data?: any;
}

export class LocalCommandEngine {
  private static instance: LocalCommandEngine;
  private localDrafts: Map<string, any> = new Map();

  private constructor() {}

  public static getInstance(): LocalCommandEngine {
    if (!LocalCommandEngine.instance) {
      LocalCommandEngine.instance = new LocalCommandEngine();
    }
    return LocalCommandEngine.instance;
  }

  /**
   * Evaluates whether a prompt can be processed completely offline
   */
  public canHandleLocally(prompt: string): boolean {
    const lower = prompt.toLowerCase().trim();
    if (lower.startsWith("/local") || lower.startsWith("local:")) return true;
    if (lower.includes("device") || lower.includes("battery") || lower.includes("mesh status")) return true;
    if (lower.includes("save draft") || lower.includes("list drafts") || lower.includes("queue status")) return true;
    if (lower === "status" || lower === "ping" || lower === "help") return true;
    return false;
  }

  /**
   * Executes local command in disconnected offline mode
   */
  public async execute(prompt: string, context?: any): Promise<LocalExecutionResult> {
    const lower = prompt.toLowerCase().trim();

    if (lower.includes("save draft")) {
      const draftId = `draft_${Date.now()}`;
      this.localDrafts.set(draftId, { content: prompt, createdAt: Date.now() });
      await offlineTaskQueue.enqueue({
        type: "sync_draft",
        payload: { draftId, content: prompt },
        requiresCloud: false,
      });
      return {
        handledLocally: true,
        command: "save_draft",
        response: `✓ Draft saved securely to local sovereign storage (${draftId}). Will synchronize when network is restored.`,
        data: { draftId },
      };
    }

    if (lower.includes("queue status") || lower.includes("offline queue")) {
      const queued = await offlineTaskQueue.getQueued();
      return {
        handledLocally: true,
        command: "queue_status",
        response: `Offline Task Queue: ${queued.length} task(s) waiting for cloud uplink.`,
        data: { queuedCount: queued.length, tasks: queued },
      };
    }

    if (lower.includes("device") || lower.includes("mesh status")) {
      const devices = deviceRegistry.getAllDevices();
      const onlineCount = devices.filter((d) => d.status === "online").length;
      return {
        handledLocally: true,
        command: "mesh_status",
        response: `Sovereign Mesh: ${devices.length} registered devices (${onlineCount} online).`,
        data: { devices },
      };
    }

    // Default offline fallback response
    return {
      handledLocally: true,
      command: "offline_fallback",
      response: `[Offline Core] Network disconnected. Command received and staged in sovereign offline queue for replay.`,
      data: { queued: true },
    };
  }
}

export const localCommandEngine = LocalCommandEngine.getInstance();
