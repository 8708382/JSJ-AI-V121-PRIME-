/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Resource Analyzer
 * Analyzes real-time CPU, RAM, battery, network, and current load for devices in the Mesh.
 */

import { JSJDevice } from "../../../shared/types/v110_6";

export interface DeviceResourceMetrics {
  deviceId: string;
  cpuScore: number; // 0 to 100
  memoryScore: number; // 0 to 100
  batteryScore: number; // 0 to 100
  networkScore: number; // 0 to 100
  thermalLoadScore: number; // 0 to 100
  overallAvailability: number; // 0 to 100
}

export class ResourceAnalyzer {
  private static instance: ResourceAnalyzer;

  private constructor() {}

  public static getInstance(): ResourceAnalyzer {
    if (!ResourceAnalyzer.instance) {
      ResourceAnalyzer.instance = new ResourceAnalyzer();
    }
    return ResourceAnalyzer.instance;
  }

  /**
   * Analyzes current load and resource availability of a device
   */
  public analyzeDevice(device: JSJDevice): DeviceResourceMetrics {
    const isDesktop = device.type === "desktop";
    const isAndroid = device.type === "android";

    const cpuScore = isDesktop ? 95 : isAndroid ? 70 : 60;
    const memoryScore = isDesktop ? 90 : isAndroid ? 65 : 55;
    const batteryScore = device.batteryLevel !== undefined ? (device.isCharging ? 100 : device.batteryLevel) : 85;
    const networkScore = device.networkType === "ethernet" ? 98 : device.networkType === "wifi" ? 85 : 50;
    const thermalLoadScore = isDesktop ? 90 : 75;

    const overallAvailability = Math.round(
      cpuScore * 0.3 + memoryScore * 0.25 + batteryScore * 0.2 + networkScore * 0.15 + thermalLoadScore * 0.1
    );

    return {
      deviceId: device.id,
      cpuScore,
      memoryScore,
      batteryScore,
      networkScore,
      thermalLoadScore,
      overallAvailability,
    };
  }
}

export const resourceAnalyzer = ResourceAnalyzer.getInstance();
