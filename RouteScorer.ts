/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Route Scorer
 * Computes multi-factor score:
 * Score = Capability * Privacy * Battery * Network * Latency * Resource Availability
 */

import { JSJDevice, ExecutionRouteTarget, RouteScoreBreakdown } from "../../../shared/types/v110_6";
import { resourceAnalyzer } from "./ResourceAnalyzer";

export class RouteScorer {
  private static instance: RouteScorer;

  private constructor() {}

  public static getInstance(): RouteScorer {
    if (!RouteScorer.instance) {
      RouteScorer.instance = new RouteScorer();
    }
    return RouteScorer.instance;
  }

  /**
   * Evaluates score for a specific mesh device
   */
  public scoreDevice(
    device: JSJDevice,
    task: { requiresHeavyCompute?: boolean; isSensitive?: boolean }
  ): RouteScoreBreakdown {
    const metrics = resourceAnalyzer.analyzeDevice(device);

    let capabilityFactor = 0.8;
    if (task.requiresHeavyCompute) {
      capabilityFactor = device.capabilities.includes("heavy_compute") ? 1.0 : 0.4;
    }

    const privacyFactor = device.trusted ? 1.0 : 0.2;
    const batteryFactor = (metrics.batteryScore / 100) * 0.9 + 0.1;
    const networkFactor = (metrics.networkScore / 100) * 0.8 + 0.2;
    const latencyFactor = device.type === "desktop" ? 0.95 : device.type === "android" ? 0.85 : 0.8;
    const resourceFactor = metrics.overallAvailability / 100;

    // Composite product scaled to 0-100
    const rawMultiplier =
      capabilityFactor * privacyFactor * batteryFactor * networkFactor * latencyFactor * resourceFactor;
    const totalScore = Math.round(rawMultiplier * 100);

    return {
      target: device.type as ExecutionRouteTarget,
      deviceId: device.id,
      totalScore,
      factors: {
        capability: Math.round(capabilityFactor * 100),
        privacy: Math.round(privacyFactor * 100),
        battery: Math.round(batteryFactor * 100),
        network: Math.round(networkFactor * 100),
        latency: Math.round(latencyFactor * 100),
        resourceAvailability: Math.round(resourceFactor * 100),
      },
    };
  }

  /**
   * Scores cloud execution target
   */
  public scoreCloud(isOnline: boolean, isSensitive: boolean): RouteScoreBreakdown {
    if (!isOnline) {
      return {
        target: "cloud",
        totalScore: 0,
        factors: { capability: 0, privacy: 0, battery: 100, network: 0, latency: 0, resourceAvailability: 0 },
      };
    }

    const privacyFactor = isSensitive ? 0.3 : 0.9;
    const capabilityFactor = 0.95;
    const networkFactor = 0.9;
    const latencyFactor = 0.75; // Latency roundtrip penalty
    const batteryFactor = 1.0;
    const resourceFactor = 0.95;

    const rawMultiplier =
      capabilityFactor * privacyFactor * batteryFactor * networkFactor * latencyFactor * resourceFactor;
    const totalScore = Math.round(rawMultiplier * 100);

    return {
      target: "cloud",
      totalScore,
      factors: {
        capability: Math.round(capabilityFactor * 100),
        privacy: Math.round(privacyFactor * 100),
        battery: 100,
        network: Math.round(networkFactor * 100),
        latency: Math.round(latencyFactor * 100),
        resourceAvailability: Math.round(resourceFactor * 100),
      },
    };
  }

  /**
   * Scores local client execution
   */
  public scoreLocal(isSensitive: boolean): RouteScoreBreakdown {
    const privacyFactor = 1.0; // Local data stays local
    const capabilityFactor = 0.7;
    const batteryFactor = 0.8;
    const networkFactor = 1.0; // Zero network dependency
    const latencyFactor = 0.98; // Zero network latency
    const resourceFactor = 0.65;

    const rawMultiplier =
      capabilityFactor * privacyFactor * batteryFactor * networkFactor * latencyFactor * resourceFactor;
    const totalScore = Math.round(rawMultiplier * 100);

    return {
      target: "local",
      totalScore,
      factors: {
        capability: Math.round(capabilityFactor * 100),
        privacy: 100,
        battery: 80,
        network: 100,
        latency: 98,
        resourceAvailability: 65,
      },
    };
  }
}

export const routeScorer = RouteScorer.getInstance();
