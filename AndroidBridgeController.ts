/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V116 — Sovereign Android Bridge Controller
 * Coordinates Intent parsing, Risk Classification, Human-In-The-Loop Approvals,
 * EventStream SSE Broadcasting, and Physical Hardware Dispatch.
 */

import { 
  DeviceActionContract, 
  DeviceActionType, 
  ActionRiskLevel, 
  BridgeActionResult,
  ALLOWED_ANDROID_PACKAGES 
} from "./types";
import { AndroidBridgeDetector } from "./AndroidBridgeDetector";
import { JSJAndroidBridge } from "./JSJAndroidBridge";
import { EventStream } from "../core/EventStream";

export class AndroidBridgeController {
  private static instance: AndroidBridgeController;
  private bridge: JSJAndroidBridge;
  private detector: AndroidBridgeDetector;
  private eventStream: EventStream;
  private pendingApprovals: Map<string, DeviceActionContract> = new Map();
  private executionHistory: DeviceActionContract[] = [];

  private constructor() {
    this.bridge = JSJAndroidBridge.getInstance();
    this.detector = AndroidBridgeDetector.getInstance();
    this.eventStream = EventStream.getInstance();

    // Broadcast bridge connection updates
    this.detector.subscribe(state => {
      this.eventStream.emit({
        type: state.bridgeAvailable ? "bridge.connected" : "bridge.disconnected",
        payload: {
          environment: state.environment,
          bridgeAvailable: state.bridgeAvailable,
          version: state.bridgeVersion,
          hardwareExecution: state.hardwareExecution,
          deviceModel: state.deviceModel
        }
      });
    });
  }

  public static getInstance(): AndroidBridgeController {
    if (!AndroidBridgeController.instance) {
      AndroidBridgeController.instance = new AndroidBridgeController();
    }
    return AndroidBridgeController.instance;
  }

  /**
   * Evaluates Risk Level of an Action
   */
  public classifyRisk(action: DeviceActionType): ActionRiskLevel {
    switch (action) {
      case "MAKE_CALL":
      case "SEND_SMS":
      case "SEND_MESSAGE":
        return "HIGH";
      case "OPEN_APP":
      case "GET_CONTACTS":
      case "SHOW_NOTIFICATION":
      case "SHARE_TEXT":
        return "MEDIUM";
      case "OPEN_CAMERA":
      case "TOGGLE_TORCH":
      case "CHECK_BATTERY":
      case "DEVICE_INFO":
      case "START_VOICE_SERVICE":
      case "STOP_VOICE_SERVICE":
      default:
        return "LOW";
    }
  }

  /**
   * Translates natural language or intent into a formal DeviceActionContract
   */
  public parseIntentToAction(
    userInput: string,
    source: "DEVICE_AGENT" | "USER" | "TASKGRAPH" | "VOICE_SERVICE" = "USER"
  ): DeviceActionContract | null {
    const text = (userInput || "").toLowerCase().trim();
    const actionId = "act_" + Math.random().toString(36).substr(2, 9);
    const timestamp = new Date().toISOString();

    // 1. Camera
    if (
      text.includes("open camera") || 
      text.includes("start camera") || 
      text.includes("camera open") ||
      text.includes("camera kholo") ||
      text.includes("camera chalu") ||
      text.includes("take photo") || 
      text.includes("photo khicho") ||
      text.includes("capture image")
    ) {
      return {
        actionId,
        action: "OPEN_CAMERA",
        source,
        riskLevel: "LOW",
        requiresApproval: false,
        payload: {},
        timestamp,
        bridgeVersion: "116.0"
      };
    }

    // 2. Torch / Flashlight
    if (
      text.includes("torch on") || 
      text.includes("flashlight on") || 
      text.includes("turn on torch") || 
      text.includes("turn on flashlight") ||
      text.includes("torch chalu") ||
      text.includes("torch jalao") ||
      text.includes("flashlight chalu")
    ) {
      return {
        actionId,
        action: "TOGGLE_TORCH",
        source,
        riskLevel: "LOW",
        requiresApproval: false,
        payload: { enabled: true },
        timestamp,
        bridgeVersion: "116.0"
      };
    }
    if (
      text.includes("torch off") || 
      text.includes("flashlight off") || 
      text.includes("turn off torch") || 
      text.includes("turn off flashlight") ||
      text.includes("torch band") ||
      text.includes("flashlight band")
    ) {
      return {
        actionId,
        action: "TOGGLE_TORCH",
        source,
        riskLevel: "LOW",
        requiresApproval: false,
        payload: { enabled: false },
        timestamp,
        bridgeVersion: "116.0"
      };
    }

    // 3. Battery
    if (
      text.includes("battery") || 
      text.includes("battery status") || 
      text.includes("battery percentage") || 
      text.includes("check battery") ||
      text.includes("battery check") ||
      text.includes("battery kitni")
    ) {
      return {
        actionId,
        action: "CHECK_BATTERY",
        source,
        riskLevel: "LOW",
        requiresApproval: false,
        payload: {},
        timestamp,
        bridgeVersion: "116.0"
      };
    }

    // 4. Device info
    if (text.includes("device info") || text.includes("hardware info") || text.includes("phone specs") || text.includes("system specs")) {
      return {
        actionId,
        action: "DEVICE_INFO",
        source,
        riskLevel: "LOW",
        requiresApproval: false,
        payload: {},
        timestamp,
        bridgeVersion: "116.0"
      };
    }

    // 5. Open App
    if (text.includes("open app") || text.includes("launch app") || text.startsWith("open ") || text.startsWith("launch ")) {
      const matchPkg = ALLOWED_ANDROID_PACKAGES.find(pkg => 
        text.includes(pkg.appName.toLowerCase()) || 
        pkg.aliases.some(a => text.includes(a))
      );
      if (matchPkg) {
        return {
          actionId,
          action: "OPEN_APP",
          source,
          riskLevel: "MEDIUM",
          requiresApproval: false,
          payload: { package: matchPkg.packageName, appName: matchPkg.appName },
          timestamp,
          bridgeVersion: "116.0"
        };
      }
    }

    // 6. Get Contacts
    if (text.includes("get contacts") || text.includes("read contacts") || text.includes("show contacts") || text.includes("phonebook")) {
      return {
        actionId,
        action: "GET_CONTACTS",
        source,
        riskLevel: "MEDIUM",
        requiresApproval: false,
        payload: {},
        timestamp,
        bridgeVersion: "116.0"
      };
    }

    // 7. Make Call (HIGH RISK)
    const callMatch = text.match(/(?:call|dial|phone)\s+([+0-9\s-]{6,15}|[a-zA-Z]+)/i);
    if (callMatch) {
      const target = callMatch[1].trim();
      return {
        actionId,
        action: "MAKE_CALL",
        source,
        riskLevel: "HIGH",
        requiresApproval: true,
        recipient: target,
        payload: { number: target },
        timestamp,
        bridgeVersion: "116.0",
        approvalRationale: `Initiating an outgoing cellular phone call to ${target}.`
      };
    }

    // 8. Send SMS (HIGH RISK)
    const smsMatch = text.match(/(?:send\s+sms|sms|text)\s+(?:to\s+)?([+0-9\s-]{6,15}|[a-zA-Z]+)\s+(?:with\s+(?:message\s+)?)?(.+)/i);
    if (smsMatch) {
      const target = smsMatch[1].trim();
      const msg = smsMatch[2].trim();
      return {
        actionId,
        action: "SEND_SMS",
        source,
        riskLevel: "HIGH",
        requiresApproval: true,
        recipient: target,
        message: msg,
        payload: { number: target, message: msg },
        timestamp,
        bridgeVersion: "116.0",
        approvalRationale: `Sending SMS text message to ${target}: "${msg}".`
      };
    }

    // 9. Send WhatsApp / External Message (HIGH RISK)
    if (text.includes("whatsapp") || text.includes("send message to")) {
      const waMatch = text.match(/(?:send\s+(?:whatsapp|message)\s+to\s+)([a-zA-Z0-9_\s+]+?)\s+(?:saying|with message|that)\s+(.+)/i);
      const recipient = waMatch ? waMatch[1].trim() : "Target Contact";
      const messageBody = waMatch ? waMatch[2].trim() : text;
      return {
        actionId,
        action: "SEND_MESSAGE",
        source,
        riskLevel: "HIGH",
        requiresApproval: true,
        recipient,
        message: messageBody,
        payload: { channel: "WhatsApp", recipient, message: messageBody },
        timestamp,
        bridgeVersion: "116.0",
        approvalRationale: `Dispatching WhatsApp message to ${recipient}: "${messageBody}".`
      };
    }

    // 10. Voice Service
    if (text.includes("start voice service") || text.includes("enable background voice")) {
      return {
        actionId,
        action: "START_VOICE_SERVICE",
        source,
        riskLevel: "LOW",
        requiresApproval: false,
        payload: {},
        timestamp,
        bridgeVersion: "116.0"
      };
    }

    if (text.includes("stop voice service") || text.includes("disable background voice")) {
      return {
        actionId,
        action: "STOP_VOICE_SERVICE",
        source,
        riskLevel: "LOW",
        requiresApproval: false,
        payload: {},
        timestamp,
        bridgeVersion: "116.0"
      };
    }

    return null;
  }

  /**
   * Dispatches Action Contract with Human-In-The-Loop Approval Gates
   */
  public async dispatchAction(contract: DeviceActionContract): Promise<{
    status: "PENDING_APPROVAL" | "EXECUTED" | "FAILED" | "REJECTED" | "BRIDGE_UNAVAILABLE";
    contract: DeviceActionContract;
    result?: BridgeActionResult;
    message: string;
  }> {
    // 1. Emit Requested Event
    this.eventStream.emit({
      type: "bridge.action_requested",
      payload: {
        actionId: contract.actionId,
        action: contract.action,
        riskLevel: contract.riskLevel,
        requiresApproval: contract.requiresApproval
      }
    });

    // 2. Enforce Approval Check for HIGH risk
    if (contract.requiresApproval && contract.approvalStatus !== "APPROVED") {
      contract.approvalStatus = "PENDING";
      contract.executionStatus = "PENDING";
      this.pendingApprovals.set(contract.actionId, contract);

      return {
        status: "PENDING_APPROVAL",
        contract,
        message: `High-risk action [${contract.action}] requires human-in-the-loop authorization before execution.`
      };
    }

    // 3. Execution
    const detectorState = this.detector.getState();

    // Check bridge availability
    if (!detectorState.bridgeAvailable) {
      contract.executionStatus = "BRIDGE_UNAVAILABLE";
      const unavailableResult: BridgeActionResult = {
        actionId: contract.actionId,
        action: contract.action,
        success: false,
        executed: false,
        reason: "ANDROID_BRIDGE_UNAVAILABLE",
        message: `Hardware action [${contract.action}] requires native Android bridge. Web browser mode does not have direct hardware access.`,
        timestamp: new Date().toISOString(),
        bridgeVersion: "116.0",
        source: "WEB_BROWSER"
      };
      contract.result = unavailableResult;
      this.executionHistory.unshift(contract);

      this.eventStream.emit({
        type: "bridge.action_failed",
        payload: {
          actionId: contract.actionId,
          action: contract.action,
          reason: "ANDROID_BRIDGE_UNAVAILABLE"
        }
      });

      return {
        status: "BRIDGE_UNAVAILABLE",
        contract,
        result: unavailableResult,
        message: unavailableResult.message!
      };
    }

    let execResult: BridgeActionResult;
    try {
      switch (contract.action) {
        case "OPEN_CAMERA":
          execResult = await this.bridge.openCamera(contract.actionId);
          break;
        case "TOGGLE_TORCH":
          execResult = await this.bridge.toggleTorch(contract.payload?.enabled ?? true, contract.actionId);
          break;
        case "CHECK_BATTERY":
          execResult = await this.bridge.getBatteryStatus(contract.actionId);
          break;
        case "DEVICE_INFO":
          execResult = await this.bridge.getDeviceInfo(contract.actionId);
          break;
        case "OPEN_APP":
          execResult = await this.bridge.openApp(contract.payload?.package || contract.payload?.appName, contract.actionId);
          break;
        case "GET_CONTACTS":
          execResult = await this.bridge.getContacts(contract.actionId);
          break;
        case "MAKE_CALL":
          execResult = await this.bridge.makePhoneCall(contract.payload?.number || contract.recipient, true, contract.actionId);
          break;
        case "SEND_SMS":
          execResult = await this.bridge.sendSms(contract.payload?.number || contract.recipient, contract.payload?.message || contract.message || "", true, contract.actionId);
          break;
        case "SHARE_TEXT":
          execResult = await this.bridge.shareText(contract.payload?.text || "", contract.actionId);
          break;
        case "SHOW_NOTIFICATION":
          execResult = await this.bridge.showNotification(contract.payload?.title || "JSJ AI", contract.payload?.body || "", contract.actionId);
          break;
        case "START_VOICE_SERVICE":
          execResult = await this.bridge.startVoiceService(contract.actionId);
          break;
        case "STOP_VOICE_SERVICE":
          execResult = await this.bridge.stopVoiceService(contract.actionId);
          break;
        case "SEND_MESSAGE":
          // WhatsApp intent via openApp
          execResult = await this.bridge.openApp("com.whatsapp", contract.actionId);
          break;
        default:
          execResult = {
            actionId: contract.actionId,
            action: contract.action,
            success: false,
            executed: false,
            reason: "UNKNOWN_ACTION",
            message: `Unsupported action type: ${contract.action}`,
            timestamp: new Date().toISOString(),
            bridgeVersion: "116.0",
            source: "ANDROID_NATIVE"
          };
      }

      contract.executionStatus = execResult.executed ? "EXECUTED" : "FAILED";
      contract.result = execResult;
      this.executionHistory.unshift(contract);

      this.eventStream.emit({
        type: execResult.executed ? "bridge.action_executed" : "bridge.action_failed",
        payload: {
          actionId: contract.actionId,
          action: contract.action,
          success: execResult.success,
          executed: execResult.executed,
          reason: execResult.reason
        }
      });

      return {
        status: execResult.executed ? "EXECUTED" : "FAILED",
        contract,
        result: execResult,
        message: execResult.message || (execResult.executed ? "Executed successfully" : "Execution failed")
      };

    } catch (err: any) {
      contract.executionStatus = "FAILED";
      contract.error = err?.message || "Execution exception";
      this.executionHistory.unshift(contract);

      this.eventStream.emit({
        type: "bridge.action_failed",
        payload: {
          actionId: contract.actionId,
          action: contract.action,
          error: contract.error
        }
      });

      return {
        status: "FAILED",
        contract,
        message: contract.error
      };
    }
  }

  /**
   * User Approves Pending Action
   */
  public async approveAction(actionId: string): Promise<{
    success: boolean;
    contract?: DeviceActionContract;
    result?: BridgeActionResult;
    message: string;
  }> {
    const contract = this.pendingApprovals.get(actionId);
    if (!contract) {
      return { success: false, message: "Action not found or expired from pending approval queue." };
    }

    contract.approvalStatus = "APPROVED";
    this.pendingApprovals.delete(actionId);

    this.eventStream.emit({
      type: "bridge.action_approved",
      payload: { actionId, action: contract.action }
    });

    const dispatchRes = await this.dispatchAction(contract);
    return {
      success: dispatchRes.status === "EXECUTED",
      contract: dispatchRes.contract,
      result: dispatchRes.result,
      message: dispatchRes.message
    };
  }

  /**
   * User Rejects Pending Action
   */
  public rejectAction(actionId: string, reason?: string): {
    success: boolean;
    contract?: DeviceActionContract;
    message: string;
  } {
    const contract = this.pendingApprovals.get(actionId);
    if (!contract) {
      return { success: false, message: "Action not found in approval queue." };
    }

    contract.approvalStatus = "REJECTED";
    contract.executionStatus = "FAILED";
    this.pendingApprovals.delete(actionId);
    this.executionHistory.unshift(contract);

    this.eventStream.emit({
      type: "bridge.action_rejected",
      payload: { actionId, action: contract.action, reason: reason || "User cancelled action" }
    });

    return {
      success: true,
      contract,
      message: `Action [${contract.action}] safely cancelled by user.`
    };
  }

  public getPendingApprovals(): DeviceActionContract[] {
    return Array.from(this.pendingApprovals.values());
  }

  public getExecutionHistory(): DeviceActionContract[] {
    return [...this.executionHistory];
  }
}
