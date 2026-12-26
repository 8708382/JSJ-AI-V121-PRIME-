/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V21.1 — Swipe UX & Sovereign Control Types
 */

export type GestureState =
  | "IDLE"
  | "TRACKING"
  | "OPENING"
  | "OPEN"
  | "CLOSING"
  | "SETTLING"
  | "DISABLED"
  | "TOUCH_START"
  | "EDGE_DETECTED"
  | "SWIPE_TRACKING"
  | "CLOSED";

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type RuntimeMode = "BROWSER_SANDBOX" | "PWA" | "NATIVE_ANDROID" | "UNKNOWN";

export type CapabilityStatus =
  | "SUPPORTED"
  | "AVAILABLE"
  | "PERMISSION_REQUIRED"
  | "UNAVAILABLE"
  | "NOT_TESTED"
  | "FAILED"
  | "OFFLINE";

export interface ApprovalToken {
  token: string;
  actionId: string;
  riskLevel: RiskLevel;
  issuedAt: number;
  expiresAt: number;
  consumed: boolean;
}

export interface PermissionRequest {
  id: string;
  action: string;
  category: "Calls" | "SMS" | "WhatsApp" | "Camera" | "Microphone" | "Contacts" | "Files" | "Location" | "DeviceSettings" | "Other";
  riskLevel: RiskLevel;
  description: string;
  details?: Record<string, any>;
  timestamp: string;
}

export type DiagnosticEventType =
  | "JSJ_SWIPE_START"
  | "JSJ_SWIPE_OPEN"
  | "JSJ_SWIPE_CANCEL"
  | "JSJ_PANEL_OPEN"
  | "JSJ_PANEL_CLOSE"
  | "JSJ_EMERGENCY_STOP"
  | "JSJ_EMERGENCY_RESUME"
  | "JSJ_PERMISSION_REQUEST"
  | "JSJ_PERMISSION_GRANTED"
  | "JSJ_PERMISSION_DENIED"
  | "JSJ_PERMISSION_REQUESTED";

export interface DiagnosticEvent {
  id: string;
  type: DiagnosticEventType;
  timestamp: number;
  timeStr: string;
  details?: string;
}

export interface RuntimeCapabilities {
  runtimeMode: RuntimeMode;
  isAndroidBridge: boolean;
  hasNativeTorch: boolean;
  hasBatteryApi: boolean;
  hasCameraApi: boolean;
  hasAudioApi: boolean;
  isStandalonePWA: boolean;
  environmentName: string;
  torchStatus: CapabilityStatus;
  cameraStatus: CapabilityStatus;
  micStatus: CapabilityStatus;
  telephonyStatus: CapabilityStatus;
  batteryStatus: CapabilityStatus;
}

export type EmergencyStopRecoveryState =
  | "RUNNING"
  | "EMERGENCY_STOPPED"
  | "USER_CONFIRMATION_REQUIRED"
  | "RESUMING";

export interface GestureConfigInfo {
  edgeThresholdPx: number;
  minSwipeDistancePx: number;
  minVelocityPxPerMs: number;
  diagonalRejectionRatio: number;
  watchdogTimeoutMs: number;
  maxGestureDurationMs: number;
  transitionSettlingMs: number;
}

export interface AndroidChecklistItem {
  id: string;
  subsystem: "CAMERA" | "FLASHLIGHT" | "MICROPHONE" | "BATTERY" | "TELEPHONY" | "BRIDGE";
  title: string;
  requiredPermissionOrApi: string;
  verificationMethod: string;
  physicalStatus: "NOT TESTED (PHYSICAL HARDWARE REQUIRED)" | "API-DETECTED" | "PHYSICALLY VERIFIED";
  details: string;
}
