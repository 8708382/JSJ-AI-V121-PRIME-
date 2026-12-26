/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Autonomous Reliability Controller
 * Central coordinator and facade for the V118 Reliability, Observability & Real-Device Stress Layer.
 */

import { DeviceHealthMonitor } from "./DeviceHealthMonitor";
import { BridgeWatchdog } from "./BridgeWatchdog";
import { PermissionDriftDetector } from "./PermissionDriftDetector";
import { ProcessLifecycleMonitor } from "./ProcessLifecycleMonitor";
import { NetworkResilienceEngine } from "./NetworkResilienceEngine";
import { BatteryThermalGuard } from "./BatteryThermalGuard";
import { WorkflowCheckpointEngine } from "./WorkflowCheckpointEngine";
import { FailureClassificationEngine } from "./FailureClassificationEngine";
import { AdaptiveRecoveryController } from "./AdaptiveRecoveryController";
import { RealDeviceCompatibilityMatrix } from "./RealDeviceCompatibilityMatrix";
import { DeviceTelemetryEngine } from "./DeviceTelemetryEngine";
import { SovereignDiagnosticsEngine } from "./SovereignDiagnosticsEngine";
import { AutonomousDeviceController } from "../v117/AutonomousDeviceController";

export class AutonomousReliabilityController {
  private static instance: AutonomousReliabilityController;

  public readonly health: DeviceHealthMonitor;
  public readonly watchdog: BridgeWatchdog;
  public readonly drift: PermissionDriftDetector;
  public readonly lifecycle: ProcessLifecycleMonitor;
  public readonly network: NetworkResilienceEngine;
  public readonly guard: BatteryThermalGuard;
  public readonly checkpoint: WorkflowCheckpointEngine;
  public readonly classifier: FailureClassificationEngine;
  public readonly recovery: AdaptiveRecoveryController;
  public readonly compatibility: RealDeviceCompatibilityMatrix;
  public readonly telemetry: DeviceTelemetryEngine;
  public readonly diagnostics: SovereignDiagnosticsEngine;
  public readonly v117: AutonomousDeviceController;

  private constructor() {
    this.health = DeviceHealthMonitor.getInstance();
    this.watchdog = BridgeWatchdog.getInstance();
    this.drift = PermissionDriftDetector.getInstance();
    this.lifecycle = ProcessLifecycleMonitor.getInstance();
    this.network = NetworkResilienceEngine.getInstance();
    this.guard = BatteryThermalGuard.getInstance();
    this.checkpoint = WorkflowCheckpointEngine.getInstance();
    this.classifier = FailureClassificationEngine.getInstance();
    this.recovery = AdaptiveRecoveryController.getInstance();
    this.compatibility = RealDeviceCompatibilityMatrix.getInstance();
    this.telemetry = DeviceTelemetryEngine.getInstance();
    this.diagnostics = SovereignDiagnosticsEngine.getInstance();
    this.v117 = AutonomousDeviceController.getInstance();
  }

  public static getInstance(): AutonomousReliabilityController {
    if (!AutonomousReliabilityController.instance) {
      AutonomousReliabilityController.instance = new AutonomousReliabilityController();
    }
    return AutonomousReliabilityController.instance;
  }
}
