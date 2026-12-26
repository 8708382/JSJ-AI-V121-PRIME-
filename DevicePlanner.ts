/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Planner
 * Autonomous multi-step goal decomposition and DAG execution graph builder.
 */

import { DevicePlan, DevicePlanStep, DeviceRiskLevel } from "./types/device";
import { DeviceIntentEngine } from "./DeviceIntentEngine";
import { DeviceRiskEngine } from "./DeviceRiskEngine";
import { DeviceEventBus } from "./DeviceEventBus";

export class DevicePlanner {
  private static instance: DevicePlanner;
  private intentEngine: DeviceIntentEngine;
  private riskEngine: DeviceRiskEngine;
  private eventBus: DeviceEventBus;

  private constructor() {
    this.intentEngine = DeviceIntentEngine.getInstance();
    this.riskEngine = DeviceRiskEngine.getInstance();
    this.eventBus = DeviceEventBus.getInstance();
  }

  public static getInstance(): DevicePlanner {
    if (!DevicePlanner.instance) {
      DevicePlanner.instance = new DevicePlanner();
    }
    return DevicePlanner.instance;
  }

  /**
   * Decompose user goal into an autonomous execution plan.
   */
  public plan(userGoal: string): DevicePlan {
    const analysis = this.intentEngine.analyze(userGoal);
    const planId = "plan_" + Math.random().toString(36).substring(2, 9) + "_" + Date.now();
    const steps: DevicePlanStep[] = [];
    const lower = userGoal.toLowerCase();

    // Workflow: Battery Check with Conditional Recommendation
    if (
      (lower.includes("battery") && (lower.includes("agar") || lower.includes("if") || lower.includes("saver") || lower.includes("suggest"))) ||
      analysis.category === "DEVICE_WORKFLOW"
    ) {
      steps.push({
        stepId: "step_check_batt",
        title: "Read Battery Level Telemetry",
        action: "CHECK_BATTERY",
        riskLevel: "LOW",
        requiresApproval: false,
        status: "PENDING",
        verified: false
      });

      steps.push({
        stepId: "step_eval_saver",
        title: "Evaluate Battery Threshold (<= 20%) & Recommend",
        action: "RECOMMENDATION",
        payload: { threshold: 20, rule: "LOW_BATTERY_ADVISE" },
        dependsOn: ["step_check_batt"],
        riskLevel: "LOW",
        requiresApproval: false,
        status: "PENDING",
        verified: false
      });
    }
    // Workflow: Camera open and ready
    else if (analysis.category === "CAMERA_OPEN" || analysis.category === "CAMERA_CAPTURE") {
      steps.push({
        stepId: "step_check_cam_cap",
        title: "Verify Camera Hardware Capability",
        action: "CHECK_CAPABILITY",
        payload: { capability: "camera" },
        riskLevel: "LOW",
        requiresApproval: false,
        status: "PENDING",
        verified: false
      });

      steps.push({
        stepId: "step_req_cam_perm",
        title: "Assure CAMERA Runtime Permission",
        action: "REQUEST_PERMISSION",
        permissionRequired: "CAMERA",
        dependsOn: ["step_check_cam_cap"],
        riskLevel: "LOW",
        requiresApproval: false,
        status: "PENDING",
        verified: false
      });

      steps.push({
        stepId: "step_launch_cam",
        title: "Launch Android Camera Intent",
        action: "OPEN_CAMERA",
        payload: analysis.parameters,
        dependsOn: ["step_req_cam_perm"],
        riskLevel: "MEDIUM",
        requiresApproval: false,
        status: "PENDING",
        verified: false
      });

      steps.push({
        stepId: "step_verify_cam",
        title: "Verify Camera Viewfinder Launch",
        action: "VERIFY_STATE",
        dependsOn: ["step_launch_cam"],
        riskLevel: "LOW",
        requiresApproval: false,
        status: "PENDING",
        verified: false
      });
    }
    // High-Risk Phone Call Plan
    else if (analysis.category === "CALL") {
      steps.push({
        stepId: "step_check_call_perm",
        title: "Check CALL_PHONE Permission",
        action: "REQUEST_PERMISSION",
        permissionRequired: "CALL_PHONE",
        riskLevel: "LOW",
        requiresApproval: false,
        status: "PENDING",
        verified: false
      });

      steps.push({
        stepId: "step_await_call_approval",
        title: `Human Authorization Gate for Call to ${analysis.target || "Contact"}`,
        action: "AWAIT_APPROVAL",
        target: analysis.target,
        dependsOn: ["step_check_call_perm"],
        riskLevel: "HIGH",
        requiresApproval: true,
        status: "PENDING",
        verified: false
      });

      steps.push({
        stepId: "step_dispatch_call",
        title: `Initiate Cellular Call to ${analysis.target || "Contact"}`,
        action: "MAKE_CALL",
        target: analysis.target,
        payload: analysis.parameters,
        dependsOn: ["step_await_call_approval"],
        riskLevel: "HIGH",
        requiresApproval: true,
        status: "PENDING",
        verified: false
      });
    }
    // High-Risk SMS Plan
    else if (analysis.category === "SMS") {
      steps.push({
        stepId: "step_await_sms_approval",
        title: `Human Authorization Gate for SMS to ${analysis.target || "Contact"}`,
        action: "AWAIT_APPROVAL",
        target: analysis.target,
        riskLevel: "HIGH",
        requiresApproval: true,
        status: "PENDING",
        verified: false
      });

      steps.push({
        stepId: "step_dispatch_sms",
        title: `Send SMS to ${analysis.target || "Contact"}`,
        action: "SEND_SMS",
        target: analysis.target,
        payload: analysis.parameters,
        dependsOn: ["step_await_sms_approval"],
        riskLevel: "HIGH",
        requiresApproval: true,
        status: "PENDING",
        verified: false
      });
    }
    // Standard Single/Dual Action Plan (Torch, Battery, Apps, Contacts)
    else if (analysis.isDeviceAction && analysis.targetAction) {
      steps.push({
        stepId: `step_${analysis.targetAction.toLowerCase()}`,
        title: analysis.explanation,
        action: analysis.targetAction,
        target: analysis.target,
        payload: analysis.parameters,
        permissionRequired: analysis.requiresPermission,
        riskLevel: analysis.riskLevel,
        requiresApproval: analysis.requiresApproval,
        status: "PENDING",
        verified: false
      });

      steps.push({
        stepId: `step_verify_${analysis.targetAction.toLowerCase()}`,
        title: `Verify ${analysis.targetAction} Result`,
        action: "VERIFY_STATE",
        dependsOn: [`step_${analysis.targetAction.toLowerCase()}`],
        riskLevel: "LOW",
        requiresApproval: false,
        status: "PENDING",
        verified: false
      });
    } else {
      // Non-device general plan
      steps.push({
        stepId: "step_cognitive_reasoning",
        title: "Cognitive Knowledge Synthesis",
        action: "RECOMMENDATION",
        payload: { prompt: userGoal },
        riskLevel: "LOW",
        requiresApproval: false,
        status: "PENDING",
        verified: true
      });
    }

    // Determine overall risk
    let overallRisk: DeviceRiskLevel = "LOW";
    if (steps.some(s => s.riskLevel === "CRITICAL")) overallRisk = "CRITICAL";
    else if (steps.some(s => s.riskLevel === "HIGH")) overallRisk = "HIGH";
    else if (steps.some(s => s.riskLevel === "MEDIUM")) overallRisk = "MEDIUM";

    const plan: DevicePlan = {
      planId,
      userGoal,
      category: analysis.category,
      steps,
      overallRisk,
      requiresApproval: steps.some(s => s.requiresApproval),
      status: "PLANNED",
      createdAt: Date.now()
    };

    this.eventBus.emit("DEVICE_PLAN_CREATED", { planId, goal: userGoal, stepsCount: steps.length, overallRisk });

    return plan;
  }
}
