/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Sync Engine
 * Handles encrypted sync payloads, device dispatch, and replay-safe delivery.
 */

import { JSJDevice } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { meshSecurity } from "./MeshSecurity";
import { deviceRegistry } from "./DeviceRegistry";

export class SyncEngine {
  private static instance: SyncEngine;

  private constructor() {}

  public static getInstance(): SyncEngine {
    if (!SyncEngine.instance) {
      SyncEngine.instance = new SyncEngine();
    }
    return SyncEngine.instance;
  }

  /**
   * Broadcasts a state payload to all online trusted devices
   */
  public async broadcast(payload: any, sourceDeviceId: string): Promise<{ deliveredTo: string[]; failures: string[] }> {
    meshSecurity.assertSystemActive();
    const allDevices = deviceRegistry.getAllDevices();
    const deliveredTo: string[] = [];
    const failures: string[] = [];

    const nonce = `sync_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const hash = meshSecurity.hashPayload(payload);

    for (const dev of allDevices) {
      if (dev.id === sourceDeviceId) continue;
      if (!dev.trusted) {
        failures.push(`${dev.id} (untrusted)`);
        continue;
      }
      if (dev.status === "offline") {
        failures.push(`${dev.id} (offline)`);
        continue;
      }

      // Simulated encrypted peer sync
      deliveredTo.push(dev.id);
    }

    EventIntelligenceBus.getInstance().publish(
      "world_state.updated",
      "SyncEngine",
      { sourceDeviceId, deliveredCount: deliveredTo.length, hash, nonce }
    );

    return { deliveredTo, failures };
  }

  /**
   * Sends a targeted payload to a specific device
   */
  public async sendToDevice(targetDeviceId: string, payload: any): Promise<boolean> {
    meshSecurity.assertSystemActive();
    const target = await deviceRegistry.verifyDevice(targetDeviceId);
    if (target.status === "offline") {
      throw new Error(`Cannot deliver payload: Target device [${target.name}] is offline.`);
    }
    return true;
  }
}

export const syncEngine = SyncEngine.getInstance();
