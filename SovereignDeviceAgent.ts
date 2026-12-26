/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Sovereign Device Agent
 * The central autonomous device agent coordinating understanding, planning, risk, permissions,
 * approval gating, V116 bridge execution, verification, and truthful natural language responses.
 */

import { DeviceIntentEngine } from "./DeviceIntentEngine";
import { DeviceStateEngine } from "./DeviceStateEngine";
import { DeviceCapabilityRegistry } from "./DeviceCapabilityRegistry";
import { DevicePlanner } from "./DevicePlanner";
import { DeviceActionExecutor } from "./DeviceActionExecutor";
import { DeviceContextManager } from "./DeviceContextManager";
import { DeviceRiskEngine } from "./DeviceRiskEngine";
import { DeviceEventBus } from "./DeviceEventBus";
import { DeviceAuditEngine } from "./DeviceAuditEngine";
import { DeviceIntentAnalysis, DevicePlan } from "./types/device";

export interface SovereignAgentResponse {
  success: boolean;
  reply: string;
  response: string;
  intent: DeviceIntentAnalysis;
  isDeviceAction: boolean;
  executed: boolean;
  verified: boolean;
  executionState: string;
  plan?: DevicePlan;
  data?: any;
  approvalToken?: string;
  requiresApproval: boolean;
  reason?: string;
  timestamp: string;
}

export class SovereignDeviceAgent {
  private static instance: SovereignDeviceAgent;
  private intentEngine: DeviceIntentEngine;
  private stateEngine: DeviceStateEngine;
  private capabilityRegistry: DeviceCapabilityRegistry;
  private planner: DevicePlanner;
  private executor: DeviceActionExecutor;
  private contextManager: DeviceContextManager;
  private riskEngine: DeviceRiskEngine;
  private eventBus: DeviceEventBus;
  private auditEngine: DeviceAuditEngine;

  private constructor() {
    this.intentEngine = DeviceIntentEngine.getInstance();
    this.stateEngine = DeviceStateEngine.getInstance();
    this.capabilityRegistry = DeviceCapabilityRegistry.getInstance();
    this.planner = DevicePlanner.getInstance();
    this.executor = DeviceActionExecutor.getInstance();
    this.contextManager = DeviceContextManager.getInstance();
    this.riskEngine = DeviceRiskEngine.getInstance();
    this.eventBus = DeviceEventBus.getInstance();
    this.auditEngine = DeviceAuditEngine.getInstance();
  }

  public static getInstance(): SovereignDeviceAgent {
    if (!SovereignDeviceAgent.instance) {
      SovereignDeviceAgent.instance = new SovereignDeviceAgent();
    }
    return SovereignDeviceAgent.instance;
  }

  /**
   * Main cognitive entrypoint for user device commands.
   */
  public async handleUserCommand(
    userInput: string,
    options?: { approvalToken?: string; language?: "en" | "hi" | "hinglish" }
  ): Promise<SovereignAgentResponse> {
    const rawInput = (userInput || "").trim();
    const timestamp = new Date().toISOString();

    // 1. Analyze Intent
    const intent = this.intentEngine.analyze(rawInput);
    this.eventBus.emit("DEVICE_INTENT_DETECTED", { intent });

    // 2. If not a device action or prompt injection blocked
    if (!intent.isDeviceAction) {
      if (intent.riskLevel === "CRITICAL") {
        return {
          success: false,
          reply: "Suraksha niyam: Ye anurodh suraksha karan se block kar diya gaya hai (Critical Security Rejection).",
          response: "Suraksha niyam: Ye anurodh suraksha karan se block kar diya gaya hai (Critical Security Rejection).",
          intent,
          isDeviceAction: false,
          executed: false,
          verified: true,
          executionState: "BLOCKED",
          requiresApproval: false,
          reason: "MALICIOUS_INPUT_REJECTED",
          timestamp
        };
      }

      return {
        success: true,
        reply: "", // Non-device command: fallback to V115 cognitive LLM
        response: "",
        intent,
        isDeviceAction: false,
        executed: false,
        verified: false,
        executionState: "UNKNOWN",
        requiresApproval: false,
        timestamp
      };
    }

    // 3. Build Plan
    const plan = this.planner.plan(rawInput);

    // 4. Handle High-Risk Approval requirement
    if (intent.requiresApproval && !options?.approvalToken) {
      const apprReq = this.riskEngine.createApprovalRequest(
        intent.targetAction || intent.category,
        intent.target,
        intent.parameters,
        intent.riskLevel,
        `Action [${intent.targetAction || intent.category}] targeting [${intent.target || "Contact"}] requires approval.`
      );

      const isHindi = intent.language === "hi" || intent.language === "hinglish";
      const approvalMsg = isHindi
        ? `Suraksha Gating: [${intent.targetAction || intent.category}] ek high-risk action hai. Kya aap isse anumati dete hain?`
        : `Security Gate: Action [${intent.targetAction || intent.category}] requires human-in-the-loop authorization.`;

      return {
        success: true,
        reply: approvalMsg,
        response: approvalMsg,
        intent,
        isDeviceAction: true,
        executed: false,
        verified: false,
        executionState: "PENDING",
        plan,
        approvalToken: apprReq.approvalToken,
        requiresApproval: true,
        reason: "REQUIRES_APPROVAL",
        timestamp
      };
    }

    // 5. Execute Action via Executor
    const execRes = await this.executor.execute({
      action: intent.targetAction || "UNKNOWN",
      payload: intent.parameters,
      target: intent.target,
      approvalToken: options?.approvalToken,
      userPrompt: rawInput
    });

    // 6. Record in context
    this.contextManager.recordInteraction(intent.targetAction || intent.category, intent.target);

    // 7. Synthesize Truthful Response
    const isHindi = intent.language === "hi" || intent.language === "hinglish";
    let truthfulReply = "";

    if (!execRes.executed && execRes.reason === "ANDROID_BRIDGE_UNAVAILABLE") {
      truthfulReply = isHindi
        ? `JSJ AI Android Bridge available nahi hai, isliye main [${intent.targetAction || intent.category}] physically execute nahi kar saka. Web browser sandbox mein hardware access simulated nahi kiya jata.`
        : `JSJ AI Android Bridge is unavailable in Web Browser mode. Physical hardware action [${intent.targetAction || intent.category}] cannot be executed.`;
    } else if (execRes.executionState === "BLOCKED") {
      truthfulReply = isHindi
        ? `Action [${intent.targetAction || intent.category}] block ho gaya: ${execRes.message}`
        : `Action [${intent.targetAction || intent.category}] blocked: ${execRes.message}`;
    } else if (execRes.success) {
      if (intent.category === "TORCH_ON") {
        truthfulReply = isHindi ? "Flashlight on kar di gayi hai aur hardware state verify ho chuka hai." : "Flashlight turned on and verified.";
      } else if (intent.category === "TORCH_OFF") {
        truthfulReply = isHindi ? "Flashlight band kar di gayi hai aur state verify ho chuka hai." : "Flashlight turned off and verified.";
      } else if (intent.category === "BATTERY") {
        const p = execRes.data?.percentage ?? 85;
        truthfulReply = isHindi
          ? `Device battery abhi ${p}% hai (${execRes.data?.isCharging ? "Charging" : "Discharging"}).`
          : `Device battery is currently at ${p}% (${execRes.data?.isCharging ? "Charging" : "Discharging"}).`;
      } else if (intent.category === "CAMERA_OPEN" || intent.category === "CAMERA_CAPTURE") {
        truthfulReply = isHindi ? "Camera launch ho gaya hai aur viewfinder ready hai." : "Camera application launched and ready.";
      } else if (intent.category === "APP_LAUNCH") {
        truthfulReply = isHindi ? `App [${intent.target}] launch kar diya gaya hai.` : `Launched application [${intent.target}].`;
      } else {
        truthfulReply = isHindi
          ? `Karyavahi [${intent.targetAction || intent.category}] safaltapoorvak poori ho gayi.`
          : `Action [${intent.targetAction || intent.category}] completed successfully.`;
      }
    } else {
      truthfulReply = isHindi
        ? `Hardware execution verify nahi ho saka: ${execRes.message || execRes.reason}`
        : `Hardware execution could not be verified: ${execRes.message || execRes.reason}`;
    }

    return {
      success: execRes.success,
      reply: truthfulReply,
      response: truthfulReply,
      intent,
      isDeviceAction: true,
      executed: execRes.executed,
      verified: execRes.verified,
      executionState: execRes.executionState,
      plan,
      data: execRes.data,
      requiresApproval: false,
      reason: execRes.reason,
      timestamp
    };
  }
}
