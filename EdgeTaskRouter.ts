/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Edge Task Router (Phase E)
 * Dynamically determines optimal execution target (Local, Cloud, or Trusted Mesh Device)
 * using explainable multi-factor scoring.
 */

import { RouteDecision, RouteScoreBreakdown, ExecutionRouteTarget } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { deviceRegistry } from "../mesh/DeviceRegistry";
import { offlineRouter } from "../offline/OfflineRouter";
import { executionPolicy } from "./ExecutionPolicy";
import { routeScorer } from "./RouteScorer";

export class EdgeTaskRouter {
  private static instance: EdgeTaskRouter;

  private constructor() {}

  public static getInstance(): EdgeTaskRouter {
    if (!EdgeTaskRouter.instance) {
      EdgeTaskRouter.instance = new EdgeTaskRouter();
    }
    return EdgeTaskRouter.instance;
  }

  /**
   * Evaluates task context and chooses the optimal execution route
   */
  public async chooseExecutionRoute(task: {
    title: string;
    requiresHeavyCompute?: boolean;
    isSensitive?: boolean;
    preferredTarget?: string;
  }): Promise<RouteDecision> {
    const isOnline = offlineRouter.isOnline();
    const isSensitive = task.isSensitive || executionPolicy.isConfidentialWorkload(task);
    const requiresHeavy = !!task.requiresHeavyCompute;

    // 1. If offline, route must be local
    if (!isOnline) {
      const localBreakdown = routeScorer.scoreLocal(isSensitive);
      return {
        route: "local",
        confidence: 0.98,
        reasons: [
          "Device is operating offline. Network uplink unavailable.",
          "Routing to Local Sovereign Core for safe offline queueing.",
        ],
        fallbackRoute: "local",
        evaluatedRoutes: [localBreakdown],
        timestamp: Date.now(),
      };
    }

    // 2. Score all available targets
    const evaluated: RouteScoreBreakdown[] = [];
    const devices = await deviceRegistry.getAvailableDevices("usr_sovereign_01");

    // Score devices
    for (const dev of devices) {
      evaluated.push(routeScorer.scoreDevice(dev, { requiresHeavyCompute: requiresHeavy, isSensitive }));
    }

    // Score Cloud
    evaluated.push(routeScorer.scoreCloud(isOnline, isSensitive));

    // Score Local
    evaluated.push(routeScorer.scoreLocal(isSensitive));

    // Sort descending by total score
    evaluated.sort((a, b) => b.totalScore - a.totalScore);

    const winner = evaluated[0];
    const runnerUp = evaluated[1] || evaluated[0];

    const reasons: string[] = [];
    let deviceName: string | undefined;

    if (winner.deviceId) {
      const dev = deviceRegistry.getDevice(winner.deviceId);
      deviceName = dev?.name;
      reasons.push(`${dev?.name || "Target Device"} scored highest (${winner.totalScore}/100) across hardware availability.`);
      if (requiresHeavy && dev?.capabilities.includes("heavy_compute")) {
        reasons.push("Task requires heavy processing, matched with target device's compute engine.");
      }
      if (dev?.networkType === "ethernet") {
        reasons.push("Target device connected via low-latency unmetered ethernet.");
      }
    } else if (winner.target === "cloud") {
      reasons.push("Distributed Cloud chosen for optimal model reasoning & zero device thermal impact.");
    } else {
      reasons.push("Local client chosen for strict sovereign privacy and zero roundtrip latency.");
    }

    const confidence = Math.min(0.98, Math.max(0.7, (winner.totalScore / 100) * 1.1));

    const decision: RouteDecision = {
      route: winner.target,
      deviceId: winner.deviceId,
      deviceName,
      confidence: parseFloat(confidence.toFixed(2)),
      reasons,
      fallbackRoute: (runnerUp.target as ExecutionRouteTarget) || "cloud",
      evaluatedRoutes: evaluated,
      timestamp: Date.now(),
    };

    EventIntelligenceBus.getInstance().publish("edge.route.selected", "EdgeTaskRouter", {
      route: decision.route,
      deviceId: decision.deviceId,
      confidence: decision.confidence,
      reasons: decision.reasons,
    });

    return decision;
  }
}

export const edgeTaskRouter = EdgeTaskRouter.getInstance();
