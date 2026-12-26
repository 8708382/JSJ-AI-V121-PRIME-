/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Autonomous Device Controller
 * Master orchestrator for V117 Autonomous Device Intelligence Layer.
 */

import { SovereignDeviceAgent } from "./SovereignDeviceAgent";
import { DeviceCapabilityRegistry } from "./DeviceCapabilityRegistry";
import { DeviceStateEngine } from "./DeviceStateEngine";
import { DevicePlanner } from "./DevicePlanner";
import { DeviceActionExecutor } from "./DeviceActionExecutor";
import { DeviceVerificationEngine } from "./DeviceVerificationEngine";
import { DeviceRecoveryEngine } from "./DeviceRecoveryEngine";
import { DeviceWorkflowEngine } from "./DeviceWorkflowEngine";
import { DeviceAuditEngine } from "./DeviceAuditEngine";
import { DeviceEventBus } from "./DeviceEventBus";
import { DeviceRiskEngine } from "./DeviceRiskEngine";
import { DevicePermissionPolicy } from "./DevicePermissionPolicy";

export class AutonomousDeviceController {
  private static instance: AutonomousDeviceController;

  public readonly agent: SovereignDeviceAgent;
  public readonly capabilities: DeviceCapabilityRegistry;
  public readonly stateEngine: DeviceStateEngine;
  public readonly planner: DevicePlanner;
  public readonly executor: DeviceActionExecutor;
  public readonly verifier: DeviceVerificationEngine;
  public readonly recovery: DeviceRecoveryEngine;
  public readonly workflow: DeviceWorkflowEngine;
  public readonly audit: DeviceAuditEngine;
  public readonly events: DeviceEventBus;
  public readonly risk: DeviceRiskEngine;
  public readonly permissions: DevicePermissionPolicy;

  private constructor() {
    this.agent = SovereignDeviceAgent.getInstance();
    this.capabilities = DeviceCapabilityRegistry.getInstance();
    this.stateEngine = DeviceStateEngine.getInstance();
    this.planner = DevicePlanner.getInstance();
    this.executor = DeviceActionExecutor.getInstance();
    this.verifier = DeviceVerificationEngine.getInstance();
    this.recovery = DeviceRecoveryEngine.getInstance();
    this.workflow = DeviceWorkflowEngine.getInstance();
    this.audit = DeviceAuditEngine.getInstance();
    this.events = DeviceEventBus.getInstance();
    this.risk = DeviceRiskEngine.getInstance();
    this.permissions = DevicePermissionPolicy.getInstance();
  }

  public static getInstance(): AutonomousDeviceController {
    if (!AutonomousDeviceController.instance) {
      AutonomousDeviceController.instance = new AutonomousDeviceController();
    }
    return AutonomousDeviceController.instance;
  }
}
