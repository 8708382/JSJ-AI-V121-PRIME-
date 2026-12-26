import { DeviceNode, DeviceHandoffPayload } from "../../shared/types/v110_3";

export class MultiDeviceSyncCore {
  private static instance: MultiDeviceSyncCore;

  private devices: DeviceNode[] = [
    {
      deviceId: "DEV-ANDROID-01",
      deviceName: "OnePlus 12 (Personal Phone)",
      deviceType: "android_phone",
      platform: "Android 14 (OxygenOS)",
      ipAddress: "192.168.1.104",
      batteryLevel: 84,
      isOnline: true,
      lastSeen: new Date().toISOString(),
      activeContextId: "CTX-VOICE-SESSION",
      currentTaskTitle: "Scanning battery diagnostics & torch telemetry",
      devicePermissions: ["device.flashlight", "device.dial", "device.sms", "device.settings", "memory.read"],
    },
    {
      deviceId: "DEV-DESKTOP-01",
      deviceName: "MacBook Pro M3 Max",
      deviceType: "desktop",
      platform: "macOS Sonoma (Darwin arm64)",
      ipAddress: "192.168.1.120",
      batteryLevel: 98,
      isOnline: true,
      lastSeen: new Date().toISOString(),
      activeContextId: "CTX-CODE-DEV",
      currentTaskTitle: "Compiling V110.3 Sovereign HyperCore TypeScript build",
      devicePermissions: ["task.execute", "task.plan", "memory.read", "memory.write", "image.generate"],
    },
    {
      deviceId: "DEV-WEB-01",
      deviceName: "Chrome Workspace PWA",
      deviceType: "web_browser",
      platform: "Web (PWA Client)",
      ipAddress: "127.0.0.1",
      batteryLevel: 100,
      isOnline: true,
      lastSeen: new Date().toISOString(),
      activeContextId: "CTX-DASHBOARD",
      currentTaskTitle: "Monitoring Meta-Orchestrator and Mission Control",
      devicePermissions: ["memory.read", "memory.write", "task.plan", "system.telemetry"],
    },
    {
      deviceId: "DEV-TABLET-01",
      deviceName: "Galaxy Tab S9 Ultra",
      deviceType: "tablet",
      platform: "Android 14 (OneUI)",
      ipAddress: "192.168.1.145",
      batteryLevel: 62,
      isOnline: false,
      lastSeen: new Date(Date.now() - 7200000).toISOString(),
      devicePermissions: ["memory.read", "image.generate", "task.plan"],
    }
  ];

  private handoffs: DeviceHandoffPayload[] = [
    {
      handoffId: "HO-901",
      fromDeviceId: "DEV-ANDROID-01",
      toDeviceId: "DEV-DESKTOP-01",
      taskId: "TASK-11042",
      taskTitle: "Refactor Memory Brain Graph Schema",
      serializedContext: {
        lastAgent: "coding",
        openFile: "/src/memory/KnowledgeGraph.ts",
        line: 142
      },
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      status: "synced"
    }
  ];

  public static getInstance(): MultiDeviceSyncCore {
    if (!MultiDeviceSyncCore.instance) {
      MultiDeviceSyncCore.instance = new MultiDeviceSyncCore();
    }
    return MultiDeviceSyncCore.instance;
  }

  public getDevices(): DeviceNode[] {
    return [...this.devices];
  }

  public getHandoffs(): DeviceHandoffPayload[] {
    return [...this.handoffs];
  }

  public initiateHandoff(fromId: string, toId: string, taskId: string, taskTitle: string, context: Record<string, any>): DeviceHandoffPayload {
    const fromDev = this.devices.find(d => d.deviceId === fromId);
    const toDev = this.devices.find(d => d.deviceId === toId);

    const payload: DeviceHandoffPayload = {
      handoffId: `HO-${Date.now().toString().slice(-4)}`,
      fromDeviceId: fromId,
      toDeviceId: toId,
      taskId,
      taskTitle,
      serializedContext: context,
      timestamp: new Date().toISOString(),
      status: toDev?.isOnline ? "synced" : "initiated"
    };

    if (toDev) {
      toDev.currentTaskTitle = taskTitle;
      toDev.lastSeen = new Date().toISOString();
    }

    this.handoffs.unshift(payload);
    return payload;
  }
}
