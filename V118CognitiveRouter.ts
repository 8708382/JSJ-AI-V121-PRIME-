/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Sovereign Cognitive Router
 * The central brain orchestrating every user prompt:
 * USER → CHAT UI → INTENT DETECTOR → V118 COGNITIVE ROUTER → POLICY ENGINE
 * → PERMISSION ENGINE → MODEL/SPECIALIST ROUTER → EXECUTION → VERIFICATION
 * → MEMORY + AUDIT → FINAL RESPONSE.
 */

import { V118ActionEngine } from "./V118ActionEngine";
import { V118PermissionSafetyEngine } from "./V118PermissionSafetyEngine";
import { V118ActionVerificationEngine } from "./V118ActionVerificationEngine";
import { V118AutonomousTaskEngine } from "./V118AutonomousTaskEngine";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { DeviceEventBus } from "../v117/DeviceEventBus";

export type V118DomainIntent =
  | "HARDWARE_DEVICE"
  | "SENSITIVE_ACTION"
  | "IMAGE_GENERATE"
  | "IMAGE_EDIT"
  | "VISION_ANALYSIS"
  | "MULTI_STEP_WORKFLOW"
  | "OFFLINE_LOCAL"
  | "GENERAL_CHAT";

export interface CognitiveAnalysis {
  domain: V118DomainIntent;
  language: "hi" | "hinglish" | "en";
  actionName?: string;
  target?: string;
  parameters: Record<string, any>;
  isHardwareOrSensitive: boolean;
  requiresConfirmation: boolean;
  approvalToken?: string;
  approvalPrompt?: string;
}

export interface CognitiveRouterResult {
  handled: boolean;
  domain: V118DomainIntent;
  reply: string;
  actionTask?: any;
  workflowPlan?: any;
  approvalRequired?: boolean;
  approvalToken?: string;
  approvalPrompt?: string;
  containsImage?: string;
  verified?: boolean;
}

export class V118CognitiveRouter {
  private static instance: V118CognitiveRouter;
  private actionEngine: V118ActionEngine;
  private permissionEngine: V118PermissionSafetyEngine;
  private verificationEngine: V118ActionVerificationEngine;
  private workflowEngine: V118AutonomousTaskEngine;
  private detector: AndroidBridgeDetector;
  private eventBus: DeviceEventBus;

  private constructor() {
    this.actionEngine = V118ActionEngine.getInstance();
    this.permissionEngine = V118PermissionSafetyEngine.getInstance();
    this.verificationEngine = V118ActionVerificationEngine.getInstance();
    this.workflowEngine = V118AutonomousTaskEngine.getInstance();
    this.detector = AndroidBridgeDetector.getInstance();
    this.eventBus = DeviceEventBus.getInstance();
  }

  public static getInstance(): V118CognitiveRouter {
    if (!V118CognitiveRouter.instance) {
      V118CognitiveRouter.instance = new V118CognitiveRouter();
    }
    return V118CognitiveRouter.instance;
  }

  /**
   * Detects language (Hindi, Hinglish, English) from text.
   */
  public detectLanguage(text: string): "hi" | "hinglish" | "en" {
    const t = (text || "").toLowerCase();
    const devanagariRegex = /[\u0900-\u097F]/;
    if (devanagariRegex.test(t)) return "hi";

    const hinglishMarkers = [
      "karo", "karein", "batao", "hai", "nahi", "kaise", "kya", "mera", "meri", "chahiye",
      "chalao", "lagao", "khol do", "band karo", "bhejo", "dikhaye", "samay", "tarikh"
    ];
    for (const marker of hinglishMarkers) {
      if (new RegExp(`\\b${marker}\\b`, "i").test(t)) {
        return "hinglish";
      }
    }
    return "en";
  }

  /**
   * Analyzes intent through the central cognitive pipeline.
   */
  public analyze(input: string, hasAttachedImage: boolean = false): CognitiveAnalysis {
    const raw = (input || "").trim();
    const lower = raw.toLowerCase();
    const lang = this.detectLanguage(raw);

    // 1. Check for multi-step workflow
    if (this.workflowEngine.isMultiStepGoal(raw)) {
      return {
        domain: "MULTI_STEP_WORKFLOW",
        language: lang,
        parameters: { userGoal: raw },
        isHardwareOrSensitive: false,
        requiresConfirmation: false
      };
    }

    // 2. Hardware / Device controls
    const isTorchOn = (lower.includes("torch") || lower.includes("flashlight")) && (lower.includes("on") || lower.includes("jala") || lower.includes("chalao"));
    const isTorchOff = (lower.includes("torch") || lower.includes("flashlight")) && (lower.includes("off") || lower.includes("band") || lower.includes("bujha"));
    const isBattery = lower.includes("battery") || lower.includes("charge") || lower.includes("charging");
    const isCamera = (lower.includes("camera") || lower.includes("photo") || lower.includes("selfie")) && (lower.includes("open") || lower.includes("kholo") || lower.includes("capture") || lower.includes("lo") || lower.includes("click"));
    
    // Sensitive actions: Calling, SMS, WhatsApp
    const isCall = (lower.includes("call") || lower.includes("phone")) && (lower.includes("karo") || lower.includes("laga") || lower.includes("dial"));
    const isWhatsApp = lower.includes("whatsapp") || (lower.includes("message") && lower.includes("bhejo"));

    if (isCall || isWhatsApp) {
      let targetName = "";
      const match = raw.match(/(?:call|phone|bhejo|to)\s+([a-zA-Z0-9_\s]{2,20})/i);
      if (match && match[1]) targetName = match[1].trim();

      const permRes = this.permissionEngine.evaluateAction(isCall ? "CALL_PHONE" : "SEND_WHATSAPP", targetName, {}, lang);
      return {
        domain: "SENSITIVE_ACTION",
        language: lang,
        actionName: isCall ? "CALL_PHONE" : "SEND_WHATSAPP",
        target: targetName,
        parameters: { target: targetName },
        isHardwareOrSensitive: true,
        requiresConfirmation: permRes.requiresUserConfirmation,
        approvalToken: permRes.approvalToken,
        approvalPrompt: permRes.confirmationPrompt?.description
      };
    }

    if (isTorchOn || isTorchOff || isBattery || isCamera) {
      let actName = "UNKNOWN";
      if (isTorchOn) actName = "TORCH_ON";
      else if (isTorchOff) actName = "TORCH_OFF";
      else if (isBattery) actName = "GET_BATTERY";
      else if (isCamera) actName = "CAMERA_CAPTURE";

      const permRes = this.permissionEngine.evaluateAction(actName, "", {}, lang);
      return {
        domain: "HARDWARE_DEVICE",
        language: lang,
        actionName: actName,
        parameters: {},
        isHardwareOrSensitive: true,
        requiresConfirmation: permRes.requiresUserConfirmation,
        approvalToken: permRes.approvalToken,
        approvalPrompt: permRes.confirmationPrompt?.description
      };
    }

    // 3. Image editing commands ("Isme moon add karo", "HD karo", "Background remove karo")
    const isImageEdit = hasAttachedImage ||
      lower.includes("moon add karo") ||
      lower.includes("hd karo") ||
      lower.includes("background remove") ||
      lower.includes("bg remove") ||
      lower.includes("cinematic bana do") ||
      lower.includes("color improve") ||
      lower.includes("sky change");

    if (isImageEdit) {
      return {
        domain: "IMAGE_EDIT",
        language: lang,
        parameters: { prompt: raw },
        isHardwareOrSensitive: false,
        requiresConfirmation: false
      };
    }

    // 4. Image generation commands
    const isImageGen =
      (lower.includes("photo") || lower.includes("image") || lower.includes("logo") || lower.includes("avatar") || lower.includes("banao") || lower.includes("poster") || lower.includes("thumbnail")) && 
      (lower.includes("generate") || lower.includes("create") || lower.includes("banao") || lower.includes("make") || lower.includes("draw") || lower.includes("design") || lower.includes("render"));

    if (isImageGen) {
      return {
        domain: "IMAGE_GENERATE",
        language: lang,
        parameters: { prompt: raw },
        isHardwareOrSensitive: false,
        requiresConfirmation: false
      };
    }

    // 5. Vision analysis
    if (hasAttachedImage) {
      return {
        domain: "VISION_ANALYSIS",
        language: lang,
        parameters: { prompt: raw },
        isHardwareOrSensitive: false,
        requiresConfirmation: false
      };
    }

    return {
      domain: "GENERAL_CHAT",
      language: lang,
      parameters: { prompt: raw },
      isHardwareOrSensitive: false,
      requiresConfirmation: false
    };
  }

  /**
   * Executes or handles through the V118 verification pipeline if it's a hardware/sensitive action.
   */
  public async handleCognitiveRequest(
    input: string,
    options?: {
      approvalToken?: string;
      hasAttachedImage?: boolean;
      activeImageUrl?: string;
    }
  ): Promise<CognitiveRouterResult> {
    const analysis = this.analyze(input, options?.hasAttachedImage);

    // 1. Hardware or Sensitive Action
    if (analysis.isHardwareOrSensitive && analysis.actionName) {
      const task = this.actionEngine.createTask({
        intent: analysis.actionName,
        target: analysis.target,
        parameters: analysis.parameters,
        permissionRequired: analysis.actionName,
        userLanguage: analysis.language
      });

      const execRes = await this.actionEngine.executeTask(task, { approvalToken: options?.approvalToken });

      return {
        handled: true,
        domain: analysis.domain,
        reply: execRes.reply,
        actionTask: task,
        approvalRequired: task.status === "WAITING_PERMISSION",
        approvalToken: task.approvalToken,
        approvalPrompt: task.approvalPrompt,
        verified: execRes.success
      };
    }

    // 2. Multi-step Workflow
    if (analysis.domain === "MULTI_STEP_WORKFLOW") {
      const plan = this.workflowEngine.planWorkflow(input);
      return {
        handled: true,
        domain: "MULTI_STEP_WORKFLOW",
        reply: `📋 **JSJ AI Multi-Step Workflow Initiated**:\n\n` +
          plan.tasks.map((t, i) => `${i + 1}. **${t.name}** [${t.status}]`).join("\n") +
          `\n\n*Processing autonomous execution chain...*`,
        workflowPlan: plan
      };
    }

    // Not handled directly by device router — let general chat / AI Router handle
    return {
      handled: false,
      domain: analysis.domain,
      reply: ""
    };
  }
}
