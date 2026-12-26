/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Device Presence Engine
 * Handles heartbeat monitoring, online/idle/offline presence detection.
 */

import { JSJDevice, DeviceStatus } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";

export class DevicePresenceEngine {
  private static instance: DevicePresenceEngine;
  private readonly IDLE_THRESHOLD_MS = 60 * 1000; // 1 minute
  private readonly OFFLINE_THRESHOLD_MS = 3 * 60 * 1000; // 3 minutes

  private constructor() {}

  public static getInstance(): DevicePresenceEngine {
    if (!DevicePresenceEngine.instance) {
      DevicePresenceEngine.instance = new DevicePresenceEngine();
    }
    return DevicePresenceEngine.instance;
  }

  /**
   * Records a live heartbeat from a device
   */
  public recordHeartbeat(device: JSJDevice, telemetry?: { batteryLevel?: number; isCharging?: boolean; networkType?: any }): JSJDevice {
    const previousStatus = device.status;
    device.lastSeen = Date.now();
    device.status = "online";

    if (telemetry) {
      if (telemetry.batteryLevel !== undefined) device.batteryLevel = telemetry.batteryLevel;
      if (telemetry.isCharging !== undefined) device.isCharging = telemetry.isCharging;
      if (telemetry.networkType) device.networkType = telemetry.networkType;
    }

    if (previousStatus !== "online") {
      EventIntelligenceBus.getInstance().publish("device.online", "DevicePresenceEngine", {
        deviceId: device.id,
        name: device.name,
        type: device.type,
      });
    }

    return device;
  }

  /**
   * Refreshes status for a given device based on lastSeen
   */
  public evaluateStatus(device: JSJDevice): DeviceStatus {
    const elapsed = Date.now() - device.lastSeen;
    const oldStatus = device.status;

    if (elapsed > this.OFFLINE_THRESHOLD_MS) {
      device.status = "offline";
    } else if (elapsed > this.IDLE_THRESHOLD_MS) {
      device.status = "idle";
    } else {
      device.status = "online";
    }

    if (oldStatus !== "offline" && device.status === "offline") {
      EventIntelligenceBus.getInstance().publish("device.offline", "DevicePresenceEngine", {
        deviceId: device.id,
        name: device.name,
        type: device.type,
        lastSeen: device.lastSeen,
      });
    }

    return device.status;
  }
}

export const devicePresenceEngine = DevicePresenceEngine.getInstance();
