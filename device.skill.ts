import { SkillDefinition } from "./types";

export const DeviceSkill: SkillDefinition = {
  id: "skill_device_v110",
  name: "Android Hardware & Telecom Bridge",
  version: "1.10.1",
  category: "hardware",
  description: "Direct control over camera flash, phone dialer, native SMS, battery power modes, and application lifecycle.",
  assignedAgent: "android",
  iconName: "Smartphone",
  enabled: true,
  author: "JSJ AI Core Team",
  requiredPermissions: ["CAMERA_FLASH", "CALL_PHONE", "SEND_SMS", "BATTERY_STATS"],
  allowedActions: [
    {
      name: "toggle_flashlight",
      description: "Controls the device LED torch hardware directly.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: ["CAMERA_FLASH"],
      inputSchema: [
        { name: "state", type: "string", description: "Desired state (on, off, toggle, sos)", required: true, enum: ["on", "off", "toggle", "sos"] }
      ],
      outputSchema: {
        type: "object",
        description: "{ state: string, hardwareAcknowledged: boolean }"
      }
    },
    {
      name: "place_call",
      description: "Dispatches direct carrier phone call via TelecomManager.",
      risk: "high",
      confirmationRequired: true,
      requiredPermissions: ["CALL_PHONE"],
      inputSchema: [
        { name: "phoneNumber", type: "string", description: "Recipient's phone number", required: true },
        { name: "contactName", type: "string", description: "Contact name for user verification", required: false }
      ],
      outputSchema: {
        type: "object",
        description: "{ callDispatched: boolean, intentUri: string, timestamp: string }"
      }
    },
    {
      name: "send_sms",
      description: "Sends an SMS text message to a specified number.",
      risk: "high",
      confirmationRequired: true,
      requiredPermissions: ["SEND_SMS"],
      inputSchema: [
        { name: "phoneNumber", type: "string", description: "Recipient's phone number", required: true },
        { name: "message", type: "string", description: "SMS text payload", required: true }
      ],
      outputSchema: {
        type: "object",
        description: "{ sent: boolean, messageLength: number }"
      }
    },
    {
      name: "launch_app",
      description: "Opens an installed Android app or web URL.",
      risk: "medium",
      confirmationRequired: false,
      requiredPermissions: [],
      inputSchema: [
        { name: "packageName", type: "string", description: "App package identifier (e.g. com.whatsapp)", required: true },
        { name: "fallbackUrl", type: "string", description: "Fallback web URL", required: false }
      ],
      outputSchema: {
        type: "object",
        description: "{ launched: boolean, target: string }"
      }
    }
  ]
};
