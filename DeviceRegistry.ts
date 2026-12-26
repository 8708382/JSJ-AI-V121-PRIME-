/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Device Registry Engine
 * Central catalog of all authenticated Mesh devices (Android, Web, Desktop).
 */

import crypto from "crypto";
import { JSJDevice, DeviceRegistrationInput } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { SovereignAuditTimeline } from "../../v110_5/SovereignAuditTimeline";
import { deviceTrustEngine } from "./DeviceTrustEngine";
import { devicePresenceEngine } from "./DevicePresenceEngine";
import { meshSecurity } from "./MeshSecurity";

export class DeviceRegistry {
  private static instance: DeviceRegistry;
  private devices: Map<string, JSJDevice> = new Map();

  private constructor() {
    this.seedDefaultDevices();
  }

  public static getInstance(): DeviceRegistry {
    if (!DeviceRegistry.instance) {
      DeviceRegistry.instance = new DeviceRegistry();
    }
    return DeviceRegistry.instance;
  }

  private seedDefaultDevices(): void {
    const defaultUserId = "usr_sovereign_01";
    const now = Date.now();

    const initialDevices: JSJDevice[] = [
      {
        id: "dev-android-pixel9",
        userId: defaultUserId,
        type: "android",
        name: "Google Pixel 9 Pro (Mobile Mesh)",
        status: "online",
        trusted: true,
        capabilities: ["camera", "voice_input", "local_intent", "push_notifications"],
        permissions: ["read:workspace", "execute:local", "handoff:receive"],
        lastSeen: now,
        batteryLevel: 84,
        isCharging: false,
        networkType: "wifi",
        hardwareSpecs: { cpuCores: 8, memoryGb: 16, hasGpu: true },
      },
      {
        id: "dev-desktop-workstation",
        userId: defaultUserId,
        type: "desktop",
        name: "Sovereign Workstation (Heavy Compute)",
        status: "online",
        trusted: true,
        capabilities: ["heavy_compute", "ast_compiler", "sandbox_testing", "docker_runner", "vector_indexing"],
        permissions: ["all:unrestricted", "execute:heavy", "handoff:receive"],
        lastSeen: now,
        batteryLevel: 100,
        isCharging: true,
        networkType: "ethernet",
        hardwareSpecs: { cpuCores: 24, memoryGb: 64, hasGpu: true },
      },
      {
        id: "dev-web-client-live",
        userId: defaultUserId,
        type: "web",
        name: "JSJ AI Sovereign Web Portal",
        status: "online",
        trusted: true,
        capabilities: ["chat_ui", "dashboard_visualizer", "audio_synthesizer"],
        permissions: ["read:workspace", "handoff:receive"],
        lastSeen: now,
        batteryLevel: 92,
        isCharging: true,
        networkType: "wifi",
        hardwareSpecs: { cpuCores: 8, memoryGb: 16, hasGpu: false },
      },
    ];

    for (const dev of initialDevices) {
      this.devices.set(dev.id, dev);
    }
  }

  /**
   * Registers a new device into the Sovereign Mesh
   */
  public async register(input: DeviceRegistrationInput): Promise<JSJDevice> {
    meshSecurity.assertSystemActive();
    const id = input.id || `dev-${input.type}-${crypto.randomBytes(4).toString("hex")}`;
    const now = Date.now();

    const device: JSJDevice = {
      id,
      userId: input.userId,
      type: input.type,
      name: input.name,
      status: "online",
      trusted: true, // Auto-trust during sovereign setup or requires explicit trust
      capabilities: input.capabilities || ["chat_ui", "local_intent"],
      permissions: input.permissions || ["read:workspace"],
      lastSeen: now,
      batteryLevel: 100,
      isCharging: true,
      networkType: "wifi",
      hardwareSpecs: input.hardwareSpecs || { cpuCores: 4, memoryGb: 8, hasGpu: false },
    };

    this.devices.set(id, device);

    EventIntelligenceBus.getInstance().publish("device.registered", "DeviceRegistry", {
      deviceId: device.id,
      type: device.type,
      name: device.name,
      userId: device.userId,
    });

    SovereignAuditTimeline.getInstance().recordEvent({
      initiator: input.userId,
      agent: "DeviceRegistry",
      actionSummary: `Registered new mesh device [${device.name}] (${device.type})`,
      permissionState: "DEVICE_REGISTERED",
      beforeStateHash: "none",
      afterStateHash: id,
      resultStatus: "SUCCESS",
    });

    return device;
  }

  /**
   * Returns all online devices for user
   */
  public async getAvailableDevices(userId: string): Promise<JSJDevice[]> {
    const list: JSJDevice[] = [];
    for (const dev of this.devices.values()) {
      if (dev.userId === userId) {
        devicePresenceEngine.evaluateStatus(dev);
        if (dev.status === "online" && dev.trusted) {
          list.push(dev);
        }
      }
    }
    return list;
  }

  /**
   * Verifies that a device exists, belongs to the mesh, and is trusted.
   * Throws if untrusted.
   */
  public async verifyDevice(deviceId: string): Promise<JSJDevice> {
    meshSecurity.assertSystemActive();
    const device = this.devices.get(deviceId);
    if (!device) {
      throw new Error(`Device not found: [${deviceId}]`);
    }
    return deviceTrustEngine.verifyDevice(device);
  }

  public getDevice(deviceId: string): JSJDevice | undefined {
    const dev = this.devices.get(deviceId);
    if (dev) {
      devicePresenceEngine.evaluateStatus(dev);
    }
    return dev;
  }

  public getAllDevices(userId?: string): JSJDevice[] {
    const list: JSJDevice[] = [];
    for (const dev of this.devices.values()) {
      devicePresenceEngine.evaluateStatus(dev);
      if (!userId || dev.userId === userId) {
        list.push({ ...dev });
      }
    }
    return list;
  }

  public updateDevice(deviceId: string, updates: Partial<JSJDevice>): JSJDevice {
    meshSecurity.assertSystemActive();
    const dev = this.devices.get(deviceId);
    if (!dev) {
      throw new Error(`Device not found: ${deviceId}`);
    }
    Object.assign(dev, updates);
    return dev;
  }

  public deleteDevice(deviceId: string): boolean {
    meshSecurity.assertSystemActive();
    return this.devices.delete(deviceId);
  }
}

export const deviceRegistry = DeviceRegistry.getInstance();
