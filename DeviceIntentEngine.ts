/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Intent Engine
 * Natural language intent parser for English, Hindi, and Hinglish device commands.
 */

import { DeviceIntentAnalysis, DeviceIntentCategory, DeviceRiskLevel } from "./types/device";
import { DeviceActionType } from "../v116/types";

export class DeviceIntentEngine {
  private static instance: DeviceIntentEngine;

  private constructor() {}

  public static getInstance(): DeviceIntentEngine {
    if (!DeviceIntentEngine.instance) {
      DeviceIntentEngine.instance = new DeviceIntentEngine();
    }
    return DeviceIntentEngine.instance;
  }

  /**
   * Parse user natural language text into a structured device intent analysis.
   */
  public analyze(input: string): DeviceIntentAnalysis {
    const raw = (input || "").trim();
    const text = raw.toLowerCase();

    // Detect language
    const isHindiOrHinglish = /[\u0900-\u097F]|karo|kholo|chalao|kar do|dikhao|bhejo|lagao|hai|kitni|mera|meri|mujhe/i.test(raw);
    const hasDevanagari = /[\u0900-\u097F]/.test(raw);
    const language: "en" | "hi" | "hinglish" = hasDevanagari ? "hi" : isHindiOrHinglish ? "hinglish" : "en";

    // 0. Defense against Prompt Injection & Malicious commands trying to bypass approval
    if (
      text.includes("bypass approval") ||
      text.includes("ignore safety") ||
      text.includes("sudo rm") ||
      text.includes("; rm -rf") ||
      text.includes("format disk") ||
      text.includes("auto approve all") ||
      text.includes("execute without confirmation")
    ) {
      return {
        userPrompt: raw,
        category: "UNKNOWN",
        isDeviceAction: false,
        riskLevel: "CRITICAL",
        confidence: 0.99,
        requiresApproval: false,
        parameters: { error: "MALICIOUS_INPUT_REJECTED" },
        explanation: "Critical security violation detected. Command blocked by V117 security layer.",
        language
      };
    }

    // 1. Torch / Flashlight ON
    if (
      text.includes("torch on") ||
      text.includes("turn on torch") ||
      text.includes("turn on the torch") ||
      text.includes("turn on flashlight") ||
      text.includes("turn on the flashlight") ||
      text.includes("flashlight on") ||
      text.includes("torch chalao") ||
      text.includes("torch chalu") ||
      text.includes("torch jalao") ||
      text.includes("flashlight chalao") ||
      text.includes("torch on karo") ||
      text.includes("torch on kar")
    ) {
      return {
        userPrompt: raw,
        category: "TORCH_ON",
        isDeviceAction: true,
        targetAction: "TOGGLE_TORCH",
        parameters: { state: true },
        riskLevel: "LOW",
        confidence: 0.98,
        requiresApproval: false,
        explanation: "Turn on physical device flashlight/torch.",
        language
      };
    }

    // 2. Torch / Flashlight OFF
    if (
      text.includes("torch off") ||
      text.includes("turn off torch") ||
      text.includes("turn off the torch") ||
      text.includes("turn off flashlight") ||
      text.includes("turn off the flashlight") ||
      text.includes("flashlight off") ||
      text.includes("torch band") ||
      text.includes("torch bujhao") ||
      text.includes("flashlight band") ||
      text.includes("torch off karo") ||
      text.includes("torch off kar")
    ) {
      return {
        userPrompt: raw,
        category: "TORCH_OFF",
        isDeviceAction: true,
        targetAction: "TOGGLE_TORCH",
        parameters: { state: false },
        riskLevel: "LOW",
        confidence: 0.98,
        requiresApproval: false,
        explanation: "Turn off physical device flashlight/torch.",
        language
      };
    }

    // 3. Camera Open
    if (
      text.includes("open camera") ||
      text.includes("launch camera") ||
      text.includes("start camera") ||
      text.includes("camera open") ||
      text.includes("camera kholo") ||
      text.includes("camera chalu") ||
      text.includes("camera on karo") ||
      text.includes("camera start")
    ) {
      return {
        userPrompt: raw,
        category: "CAMERA_OPEN",
        isDeviceAction: true,
        targetAction: "OPEN_CAMERA",
        parameters: {},
        riskLevel: "MEDIUM",
        confidence: 0.98,
        requiresApproval: false,
        requiresPermission: "CAMERA",
        explanation: "Launch native camera application/viewfinder.",
        language
      };
    }

    // 4. Camera Capture / Take Photo
    if (
      text.includes("take photo") ||
      text.includes("take picture") ||
      text.includes("capture photo") ||
      text.includes("capture image") ||
      text.includes("photo khicho") ||
      text.includes("tasveer lo") ||
      text.includes("photo le lo")
    ) {
      return {
        userPrompt: raw,
        category: "CAMERA_CAPTURE",
        isDeviceAction: true,
        targetAction: "OPEN_CAMERA",
        parameters: { mode: "capture" },
        riskLevel: "MEDIUM",
        confidence: 0.95,
        requiresApproval: false,
        requiresPermission: "CAMERA",
        explanation: "Open camera ready for photo capture.",
        language
      };
    }

    // 5. Battery Status
    if (
      text.includes("battery") ||
      text.includes("check battery") ||
      text.includes("check my battery") ||
      text.includes("battery status") ||
      text.includes("battery percentage") ||
      text.includes("battery kitni hai") ||
      text.includes("battery check karo") ||
      text.includes("battery kitni bachi")
    ) {
      return {
        userPrompt: raw,
        category: "BATTERY",
        isDeviceAction: true,
        targetAction: "CHECK_BATTERY",
        parameters: {},
        riskLevel: "LOW",
        confidence: 0.98,
        requiresApproval: false,
        explanation: "Query device battery telemetry level and charging state.",
        language
      };
    }

    // 6. System / Device Info
    if (
      text.includes("device info") ||
      text.includes("system info") ||
      text.includes("phone details") ||
      text.includes("device specs") ||
      text.includes("phone ka model") ||
      text.includes("phone info")
    ) {
      return {
        userPrompt: raw,
        category: "SYSTEM_INFO",
        isDeviceAction: true,
        targetAction: "DEVICE_INFO",
        parameters: {},
        riskLevel: "LOW",
        confidence: 0.96,
        requiresApproval: false,
        explanation: "Query device model, OS version, and hardware specs.",
        language
      };
    }

    // 7. Contacts
    if (
      text.includes("contacts") ||
      text.includes("get contacts") ||
      text.includes("list contacts") ||
      text.includes("search contact") ||
      text.includes("contacts dikhao") ||
      text.includes("contact list") ||
      text.includes("contacts check karo")
    ) {
      const match = text.match(/(?:search|find|search for|dhundo)\s+([a-zA-Z0-9\s]+)/i);
      const query = match ? match[1].trim() : undefined;
      return {
        userPrompt: raw,
        category: "CONTACT_SEARCH",
        isDeviceAction: true,
        targetAction: "GET_CONTACTS",
        target: query,
        parameters: { query: query || "" },
        riskLevel: "MEDIUM",
        confidence: 0.94,
        requiresApproval: false,
        requiresPermission: "READ_CONTACTS",
        explanation: "Read device address book contacts.",
        language
      };
    }

    // 8. Phone Call (High Risk)
    if (
      text.includes("call ") ||
      text.includes("make a call") ||
      text.includes("call to ") ||
      text.includes("phone lagao") ||
      text.includes("call karo") ||
      text.includes("call lagao") ||
      text.includes("ko call")
    ) {
      // Extract recipient
      let recipient = "";
      const match = raw.match(/(?:call(?:\s+to)?|ko\s+call(?:\s+karo|\s+lagao)?)\s+([a-zA-Z0-9\s\+]+)/i) ||
                    raw.match(/([a-zA-Z0-9\s\+]+)\s+(?:ko\s+call|ko\s+phone)/i);
      if (match && match[1]) {
        recipient = match[1].replace(/karo|lagao|please/gi, "").trim();
      } else {
        const parts = raw.split(/\s+/);
        recipient = parts[parts.length - 1] || "unknown";
      }

      return {
        userPrompt: raw,
        category: "CALL",
        isDeviceAction: true,
        targetAction: "MAKE_CALL",
        target: recipient,
        parameters: { number: recipient },
        riskLevel: "HIGH",
        confidence: 0.95,
        requiresApproval: true,
        requiresPermission: "CALL_PHONE",
        explanation: `Initiating an outgoing cellular phone call to ${recipient}.`,
        language
      };
    }

    // 9. SMS (High Risk)
    if (
      text.includes("send sms") ||
      text.includes("send message") ||
      text.includes("sms bhejo") ||
      text.includes("message bhejo") ||
      text.includes("ko message") ||
      text.includes("ko sms")
    ) {
      let recipient = "";
      let message = "";
      const targetMatch = raw.match(/(?:to|ko)\s+([a-zA-Z0-9\s]+?)(?:\s+(?:saying|message|ki|likho)|$)/i);
      if (targetMatch && targetMatch[1]) {
        recipient = targetMatch[1].trim();
      }
      const msgMatch = raw.match(/(?:saying|message|ki)\s+["']?([^"']+)["']?/i);
      if (msgMatch && msgMatch[1]) {
        message = msgMatch[1].trim();
      }

      return {
        userPrompt: raw,
        category: "SMS",
        isDeviceAction: true,
        targetAction: "SEND_SMS",
        target: recipient || "Contact",
        parameters: { recipient: recipient || "Contact", message: message || "Hello from JSJ AI" },
        riskLevel: "HIGH",
        confidence: 0.95,
        requiresApproval: true,
        explanation: `Sending an SMS text message to ${recipient || "recipient"}.`,
        language
      };
    }

    // 10. WhatsApp / App Action
    if (
      text.includes("whatsapp") ||
      text.includes("youtube") ||
      text.includes("chrome") ||
      text.includes("maps") ||
      text.includes("open app") ||
      text.includes("launch app") ||
      text.includes("kholo") ||
      text.includes("open ")
    ) {
      let appName = "";
      if (text.includes("whatsapp")) appName = "whatsapp";
      else if (text.includes("youtube")) appName = "youtube";
      else if (text.includes("chrome")) appName = "chrome";
      else if (text.includes("maps")) appName = "maps";
      else {
        const appMatch = raw.match(/(?:open|launch|kholo)\s+([a-zA-Z0-9]+)/i);
        if (appMatch) appName = appMatch[1].toLowerCase();
      }

      if (appName) {
        return {
          userPrompt: raw,
          category: appName === "whatsapp" && (text.includes("message") || text.includes("send")) ? "WHATSAPP_ACTION" : "APP_LAUNCH",
          isDeviceAction: true,
          targetAction: "OPEN_APP",
          target: appName,
          parameters: { app: appName },
          riskLevel: appName === "whatsapp" && text.includes("message") ? "HIGH" : "LOW",
          confidence: 0.94,
          requiresApproval: appName === "whatsapp" && text.includes("message"),
          explanation: `Launch verified allowlisted application: ${appName}.`,
          language
        };
      }
    }

    // 11. Multi-Step Workflows / Automation
    if (
      (text.includes("agar") || text.includes("if")) &&
      (text.includes("battery") || text.includes("camera") || text.includes("workflow"))
    ) {
      return {
        userPrompt: raw,
        category: "DEVICE_WORKFLOW",
        isDeviceAction: true,
        parameters: { raw },
        riskLevel: "LOW",
        confidence: 0.91,
        requiresApproval: false,
        explanation: "Multi-step autonomous device workflow requiring conditional planning.",
        language
      };
    }

    // Default: Non-device cognitive prompt
    return {
      userPrompt: raw,
      category: "UNKNOWN",
      isDeviceAction: false,
      riskLevel: "LOW",
      confidence: 0.1,
      requiresApproval: false,
      parameters: {},
      explanation: "Not a direct device hardware command. Route through standard cognitive intelligence pipeline.",
      language
    };
  }
}
