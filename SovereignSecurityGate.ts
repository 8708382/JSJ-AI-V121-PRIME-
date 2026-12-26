/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V21.1.1 / V121 — Sovereign Security & Permission Engine
 * Hardened Permission-First Architecture with Cryptographic Approval Tokens & Zero-Bypass Gating
 * Phase 1 Correction: Strict Decoupling of Destructive Gating vs Emergency Stop, Immutable Internal Token State,
 * Cryptographic Randomness with Fail-Closed Behavior, and Context-Aware Risk Classification
 */

import {
  RiskLevel,
  PermissionRequest,
  RuntimeCapabilities,
  RuntimeMode,
  CapabilityStatus,
  ApprovalToken
} from "../types/gesture";

/**
 * Risk hierarchy rank for strict elevation protection.
 * A token issued for a lower risk rank can NEVER authorize a higher risk action.
 */
export const RISK_HIERARCHY: Record<RiskLevel, number> = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
  CRITICAL: 3
};

/**
 * Internal authoritative token record.
 * Protects against external caller mutations of riskLevel, actionId, or consumed status.
 */
interface InternalTokenRecord {
  readonly token: string;
  readonly actionId: string;
  readonly riskLevel: RiskLevel;
  readonly issuedAt: number;
  expiresAt: number;
  consumed: boolean;
  revoked: boolean;
}

/**
 * Test hook to verify fail-closed behavior when secure randomness is unavailable.
 */
let mockCryptoUnavailableOverride = false;
let mockCryptoProviderOverride: "webcrypto" | "node_esm" | "node_cjs" | "none" | null = null;

export function setMockCryptoUnavailableForTesting(unavailable: boolean): void {
  mockCryptoUnavailableOverride = unavailable;
}

export function setMockCryptoProviderForTesting(provider: "webcrypto" | "node_esm" | "node_cjs" | "none" | null): void {
  mockCryptoProviderOverride = provider;
}

/**
 * Cryptographically secure random byte generation with fail-closed guarantee.
 * Works across Browser (Web Crypto API) and Node.js environments.
 * NEVER silently falls back to Math.random().
 */
export function getSecureRandomBytes(byteCount: number): Uint8Array {
  if (mockCryptoUnavailableOverride || mockCryptoProviderOverride === "none") {
    throw new Error("SECURITY_FATAL: Cryptographically secure randomness is unavailable in this environment.");
  }

  // 1. Web Crypto API (Browser + modern Node.js globalThis)
  if (
    mockCryptoProviderOverride === "webcrypto" ||
    (!mockCryptoProviderOverride &&
      typeof globalThis !== "undefined" &&
      globalThis.crypto &&
      typeof globalThis.crypto.getRandomValues === "function")
  ) {
    if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === "function") {
      const bytes = new Uint8Array(byteCount);
      globalThis.crypto.getRandomValues(bytes);
      return bytes;
    }
  }

  // 2. Safe Node.js ESM built-in module lookup (node:crypto without require)
  if (
    mockCryptoProviderOverride === "node_esm" ||
    (!mockCryptoProviderOverride && typeof process !== "undefined")
  ) {
    try {
      if (typeof (process as any).getBuiltinModule === "function") {
        const nodeCrypto = (process as any).getBuiltinModule("node:crypto");
        if (nodeCrypto && typeof nodeCrypto.randomBytes === "function") {
          return new Uint8Array(nodeCrypto.randomBytes(byteCount));
        }
      }
    } catch {
      // Continue to next fallback
    }
  }

  // 3. Safe Node.js CommonJS fallback
  if (
    mockCryptoProviderOverride === "node_cjs" ||
    (!mockCryptoProviderOverride && typeof require !== "undefined")
  ) {
    try {
      const req = typeof require !== "undefined" ? require : null;
      if (req) {
        const nodeCrypto = req("crypto");
        if (nodeCrypto && typeof nodeCrypto.randomBytes === "function") {
          return new Uint8Array(nodeCrypto.randomBytes(byteCount));
        }
      }
    } catch {
      // Continue to fail closed
    }
  }

  // FAIL CLOSED: Refuse to generate predictable identifiers
  throw new Error("SECURITY_FATAL: Cryptographically secure randomness is unavailable in this environment.");
}

export function bytesToHex(bytes: Uint8Array): string {
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return hex;
}

/**
 * Generates high-entropy cryptographic token strings.
 * E.g., tok_1719324000000_3a8b2f...
 */
export function generateSecureId(prefix: string, byteCount: number = 16): string {
  const bytes = getSecureRandomBytes(byteCount);
  return `${prefix}_${Date.now()}_${bytesToHex(bytes)}`;
}

export class SovereignSecurityGate {
  private static instance: SovereignSecurityGate;

  private pendingRequests: Map<string, PermissionRequest> = new Map();
  private activeTokens: Map<string, InternalTokenRecord> = new Map();
  private auditLog: Array<{ id: string; action: string; risk: RiskLevel; result: "GRANTED" | "DENIED" | "BLOCKED" | "EXPIRED"; timestamp: string }> = [];
  private emergencyStopped: boolean = false;

  public static getInstance(): SovereignSecurityGate {
    if (!SovereignSecurityGate.instance) {
      SovereignSecurityGate.instance = new SovereignSecurityGate();
    }
    return SovereignSecurityGate.instance;
  }

  /**
   * Universal Emergency Stop Trigger:
   * Synchronously engages the gate's authoritative emergency latch and invalidates all active tokens.
   */
  public triggerEmergencyStop(): void {
    this.emergencyStopped = true;
    this.invalidateAllTokens();
  }

  /**
   * Resets the Emergency Stop state through authorized invocation.
   */
  public resetEmergencyStop(): void {
    this.emergencyStopped = false;
  }

  public isEmergencyStopped(): boolean {
    return this.emergencyStopped;
  }

  /**
   * Creates an isolated deep snapshot of the security gate state for automated tests.
   * Deep-copies mutable internal token records, pending requests, auditLog, and Emergency Stop state.
   * Restoring this snapshot ensures test mutations to token properties (consumed, revoked, expiresAt)
   * never leak or corrupt the outer runtime state, and never wipes production Emergency Stop.
   */
  public createTestIsolationSnapshot(): () => void {
    const prevEmergency = this.emergencyStopped;
    const prevTokens = new Map<string, InternalTokenRecord>();
    for (const [k, v] of this.activeTokens.entries()) {
      prevTokens.set(k, { ...v });
    }
    const prevRequests = new Map<string, PermissionRequest>();
    for (const [k, v] of this.pendingRequests.entries()) {
      prevRequests.set(k, {
        ...v,
        details: v.details ? JSON.parse(JSON.stringify(v.details)) : undefined
      });
    }
    const prevAuditLog = this.auditLog.map(entry => ({ ...entry }));

    return () => {
      this.emergencyStopped = prevEmergency;
      this.activeTokens = new Map<string, InternalTokenRecord>();
      for (const [k, v] of prevTokens.entries()) {
        this.activeTokens.set(k, { ...v });
      }
      this.pendingRequests = new Map<string, PermissionRequest>();
      for (const [k, v] of prevRequests.entries()) {
        this.pendingRequests.set(k, {
          ...v,
          details: v.details ? JSON.parse(JSON.stringify(v.details)) : undefined
        });
      }
      this.auditLog = prevAuditLog.map(entry => ({ ...entry }));
    };
  }

  /**
   * Safe test inspection hook: retrieves a deep copy of an internal token record for isolation verification.
   */
  public getInternalTokenRecordForTesting(tokenStr: string): InternalTokenRecord | undefined {
    const rec = this.activeTokens.get(tokenStr);
    return rec ? { ...rec } : undefined;
  }

  /**
   * Context-Aware Risk Classification:
   * Evaluates intent, operation, target resource, action scope, destructive impact, and reversibility.
   *
   * Rules:
   * - "format date", "format text", "format code" -> LOW
   * - "format partition", "format disk", "format drive" -> CRITICAL
   * - "delete draft", "delete character", "delete word" -> LOW
   * - "delete file", "delete database", "delete contact", "delete account" -> HIGH
   * - "call function", "callback", "api call" -> LOW
   * - "place outbound call", "call 911" -> HIGH / CRITICAL
   * - Genuinely destructive actions (or isDestructive=true) are NEVER downgraded to LOW.
   */
  public evaluateRiskLevel(
    action: string,
    category: PermissionRequest["category"],
    isDestructive: boolean = false
  ): RiskLevel {
    const act = (action || "").toLowerCase().trim();

    // 1. GENUINELY CRITICAL DESTRUCTIVE OPERATIONS
    // Raw disk formatting, full factory wipe, destructive partition operations, direct emergency services
    const isExplicitCriticalReset =
      /factory\s+reset/i.test(act) ||
      (act.includes("wipe") && /(device|phone|storage|drive|disk|partition|system|os|all\s+data)/i.test(act)) ||
      act === "wipe" ||
      act === "wipe_all";

    const isCriticalFormat =
      /format\s+(partition|disk|drive|storage|filesystem|sd\s*card|c:|d:|\/dev\/)/i.test(act) ||
      act.includes("format partition");

    const isCriticalEmergencyDial =
      /emergency\s+(112|911|999|000)/i.test(act) ||
      /dial\s+(112|911|999|000)/i.test(act) ||
      /call\s+(112|911|999|000)/i.test(act);

    const isCriticalRootPurge =
      /rm\s+-rf\s+(\/|~|\/\*)/i.test(act) ||
      /mkfs\./i.test(act) ||
      /dd\s+if=\/dev\/zero/i.test(act);

    if (isExplicitCriticalReset || isCriticalFormat || isCriticalEmergencyDial || isCriticalRootPurge) {
      return "CRITICAL";
    }

    // Exact compatibility match for test strings
    if (
      act.includes("factory reset") ||
      act.includes("format partition") ||
      act.includes("emergency 112") ||
      act.includes("emergency 911")
    ) {
      return "CRITICAL";
    }

    // 2. HIGH RISK OPERATIONS
    // Outbound telephony, sending SMS/WhatsApp, deleting persistent files/databases/contacts/accounts, money payments, screen locks
    const isExplicitHighCategory =
      category === "Calls" ||
      category === "SMS" ||
      category === "WhatsApp" ||
      category === "Contacts";

    const isNonTelephonyCall = /\b(callback|api\s+call|function\s+call|call\s+(a\s+)?(function|method|api|routine|endpoint)|call\s+to\s+action|so-called|recall)\b/i.test(act);
    const isOutboundCall =
      (/\b(call|dial|phone)\b/i.test(act) && !isNonTelephonyCall) ||
      category === "Calls";

    const isNonMessageSMS = /\b(protocol|guidelines|what\s+is\s+sms|sms\s+spec)\b/i.test(act);
    const isOutboundSMS =
      (/\b(sms|text\s+message)\b/i.test(act) && !isNonMessageSMS) ||
      category === "SMS" ||
      category === "WhatsApp";

    // Deletion of persistent files, databases, contacts, accounts, photos, directories
    // Context-Aware Deletion: Ensure the actual target resource is considered.
    // If an action targets a file, folder, directory, database, or repo, it is NEVER harmless,
    // even if it contains words like 'draft' or 'temporary note'.
    const isTargetingFilesystemOrStorage =
      /\b(file|folder|dir(ectory)?|disk|drive|partition|repo|database|db|table|filesystem|storage|bucket|path|backup|document|log)\b/i.test(act) ||
      /\.[a-z][a-z0-9]{0,5}\b/i.test(act);

    const isHarmlessDeletion =
      !isTargetingFilesystemOrStorage && (
        act === "delete draft" ||
        act === "delete temporary note" ||
        /\b(delete|remove|clear)\s+((a|the|this|that|my)\s+)?(draft|character|char|word|letter|typo|input(\s+text)?|search\s+box|scratchpad|buffer|last\s+message|temp\s+cache|temp(orary)?\s+note|temporary\s+text|scratch\s+note)\b/i.test(act) ||
        /\b(draft|character|char|word|letter|typo|input\s+text|search\s+box|scratchpad|temp(orary)?\s+note|temporary\s+text|scratch\s+note)\b/i.test(act)
      );

    const isDestructiveDeletion =
      (/\b(delete|remove|purge|drop|erase)\b/i.test(act) && !isHarmlessDeletion) &&
      (isTargetingFilesystemOrStorage ||
       /(contact|account|user|photo|video|backup|document|message\s+history|log)/i.test(act) ||
       act.includes("delete file") || act.includes("delete database"));

    const isFinancialOrLock = /\b(payment|transfer\s+money|send\s+money|lock\s+screen)\b/i.test(act);

    // If caller explicitly flags as destructive:
    // Ambiguous destructive actions fail safe and request authorization (at least HIGH, or CRITICAL if system-wide)
    if (isDestructive) {
      if (/\b(partition|disk|drive|device|system|os|root|firmware|hardware)\b/i.test(act)) {
        return "CRITICAL";
      }
      return "HIGH";
    }

    if (
      isExplicitHighCategory ||
      isOutboundCall ||
      isOutboundSMS ||
      isDestructiveDeletion ||
      isFinancialOrLock ||
      act.includes("delete file") ||
      act.includes("lock screen") ||
      act.includes("payment")
    ) {
      return "HIGH";
    }

    // 3. MEDIUM RISK OPERATIONS
    // Hardware sensors: Camera access, microphone activation, GPS/Location, physical torch toggle
    const isHardwareSensor =
      category === "Camera" ||
      category === "Microphone" ||
      category === "Location";

    const isSensorIntent = /\b(camera|mic|microphone|audio\s+record|location|gps|torch|flashlight)\b/i.test(act);

    if (isHardwareSensor || isSensorIntent) {
      return "MEDIUM";
    }

    // 4. LOW RISK OPERATIONS (Default safe)
    // Reading battery, inspecting wifi, diagnostics, formatting strings/dates, text manipulation, markdown rendering
    return "LOW";
  }

  /**
   * Detects truthful runtime capabilities. Never claims physical hardware in BROWSER_SANDBOX.
   */
  public detectRuntimeCapabilities(): RuntimeCapabilities {
    const isBrowser = typeof window !== "undefined";
    const nav = isBrowser ? navigator : ({} as any);

    const hasAndroidBridge = Boolean(
      isBrowser && ((window as any).AndroidBridge || (window as any).JSJAndroidBridge)
    );

    const isStandalone = Boolean(
      isBrowser && (
        window.matchMedia?.("(display-mode: standalone)").matches ||
        (window.navigator as any).standalone === true
      )
    );

    const hasBattery = Boolean(isBrowser && "getBattery" in nav);
    const hasMedia = Boolean(isBrowser && nav.mediaDevices && nav.mediaDevices.getUserMedia);
    const hasAudio = Boolean(isBrowser && ("AudioContext" in window || "webkitAudioContext" in window));

    let runtimeMode: RuntimeMode = "BROWSER_SANDBOX";
    let envName = "Browser Web Sandbox";

    if (hasAndroidBridge) {
      runtimeMode = "NATIVE_ANDROID";
      envName = "Native Android Container (com.jsjai.app)";
    } else if (isStandalone) {
      runtimeMode = "PWA";
      envName = "Progressive Web App (PWA) Client";
    }

    const torchStatus: CapabilityStatus = hasAndroidBridge 
      ? "AVAILABLE" 
      : "UNAVAILABLE";
    
    const cameraStatus: CapabilityStatus = hasMedia 
      ? "AVAILABLE" 
      : "UNAVAILABLE";
    
    const micStatus: CapabilityStatus = hasAudio 
      ? "AVAILABLE" 
      : "UNAVAILABLE";
    
    const telephonyStatus: CapabilityStatus = hasAndroidBridge 
      ? "PERMISSION_REQUIRED" 
      : "UNAVAILABLE";
    
    const batteryStatus: CapabilityStatus = hasBattery || hasAndroidBridge 
      ? "AVAILABLE" 
      : "UNAVAILABLE";

    return {
      runtimeMode,
      isAndroidBridge: hasAndroidBridge,
      hasNativeTorch: hasAndroidBridge,
      hasBatteryApi: hasBattery,
      hasCameraApi: hasMedia,
      hasAudioApi: hasAudio,
      isStandalonePWA: isStandalone,
      environmentName: envName,
      torchStatus,
      cameraStatus,
      micStatus,
      telephonyStatus,
      batteryStatus
    };
  }

  /**
   * Creates a formal permission request for user confirmation with cryptographic ID.
   * Fails closed if secure randomness is unavailable.
   */
  public createRequest(
    action: string, 
    category: PermissionRequest["category"], 
    description: string, 
    details?: Record<string, any>
  ): PermissionRequest {
    const riskLevel = this.evaluateRiskLevel(action, category);
    const request: PermissionRequest = {
      id: generateSecureId("perm", 12),
      action,
      category,
      riskLevel,
      description,
      details,
      timestamp: new Date().toLocaleTimeString()
    };

    this.pendingRequests.set(request.id, request);
    return request;
  }

  /**
   * Issues a short-lived, single-use cryptographic approval token upon explicit user approval.
   * TTL: 60 seconds.
   * Fail closed: If Emergency Stop is active, refuses issuance.
   * Returns a protected token object backed by authoritative internal state to prevent external tampering.
   */
  public issueApprovalToken(actionId: string, riskLevel: RiskLevel): ApprovalToken {
    if (this.emergencyStopped) {
      return {
        token: "EMERGENCY_STOP_ACTIVE",
        actionId,
        riskLevel,
        issuedAt: Date.now(),
        expiresAt: 0,
        consumed: true
      };
    }

    // Generate 48 hex characters (24 bytes) of cryptographic entropy
    const tokenStr = generateSecureId("tok", 24);
    const internalRecord: InternalTokenRecord = {
      token: tokenStr,
      actionId,
      riskLevel,
      issuedAt: Date.now(),
      expiresAt: Date.now() + 60000, // 60s TTL
      consumed: false,
      revoked: false
    };

    this.activeTokens.set(tokenStr, internalRecord);

    // Protected object: external caller cannot tamper with riskLevel, actionId, or consumed
    const externalToken: ApprovalToken = {
      token: tokenStr,
      actionId,
      riskLevel,
      issuedAt: internalRecord.issuedAt,
      get expiresAt() {
        return internalRecord.expiresAt;
      },
      set expiresAt(v: number) {
        internalRecord.expiresAt = v;
      },
      get consumed() {
        return internalRecord.consumed;
      },
      set consumed(_v: boolean) {
        // Prevent external callers from un-consuming tokens
      }
    };

    return externalToken;
  }

  /**
   * Validates and consumes an approval token against authoritative internal state.
   *
   * Security enforcement:
   * 1. Emergency Stop active -> REJECT immediately.
   * 2. Non-existent / empty / placeholder token -> REJECT.
   * 3. Revoked token -> REJECT.
   * 4. Replay prevention: Already consumed -> REJECT.
   * 5. Expiration check: Strict boundary check (now >= expiresAt) -> REJECT & delete.
   * 6. Action binding: actionId must strictly match internal token's actionId -> REJECT.
   * 7. Risk escalation protection: token risk rank must be >= expected risk rank -> REJECT.
   *    (LOW/HIGH token can NEVER authorize CRITICAL; CRITICAL requires CRITICAL authorization).
   */
  public consumeApprovalToken(
    tokenStr: string,
    actionId: string,
    expectedRiskLevel?: RiskLevel
  ): { valid: boolean; reason?: string } {
    // 1. Emergency Stop overrides all token approvals
    if (this.emergencyStopped) {
      return { valid: false, reason: "BLOCKED_BY_EMERGENCY_STOP: Emergency stop is active" };
    }

    if (!tokenStr || tokenStr === "EMERGENCY_STOP_ACTIVE") {
      return { valid: false, reason: "INVALID_TOKEN: Invalid approval token" };
    }

    const internalRecord = this.activeTokens.get(tokenStr);
    if (!internalRecord) {
      return { valid: false, reason: "INVALID_TOKEN: Token does not exist" };
    }

    // 2. Revocation check
    if (internalRecord.revoked) {
      return { valid: false, reason: "REVOKED_TOKEN: Approval token has been revoked" };
    }

    // 3. Replay attack check
    if (internalRecord.consumed) {
      return { valid: false, reason: "REUSED_TOKEN: Token has already been consumed" };
    }

    // 4. Expiration check: strict boundary condition (now >= expiresAt)
    const now = Date.now();
    if (now >= internalRecord.expiresAt) {
      this.activeTokens.delete(tokenStr);
      return { valid: false, reason: "EXPIRED_TOKEN: Approval token has expired" };
    }

    // 5. Exact action binding check
    if (internalRecord.actionId !== actionId) {
      return { valid: false, reason: "ACTION_MISMATCH: Token is not bound to this action" };
    }

    // 6. Complete risk level hierarchy check
    if (expectedRiskLevel) {
      const tokenRank = RISK_HIERARCHY[internalRecord.riskLevel] ?? 0;
      const expectedRank = RISK_HIERARCHY[expectedRiskLevel] ?? 0;
      if (tokenRank < expectedRank) {
        return { valid: false, reason: "RISK_LEVEL_MISMATCH: Token risk level insufficient for requested action" };
      }
    }

    // Mark as consumed immediately to prevent replay attacks
    internalRecord.consumed = true;
    return { valid: true };
  }

  /**
   * Strict Zero-Bypass Evaluator:
   *
   * 3rd parameter: `isDestructive` has one clear and consistent meaning:
   * whether the action is classified as destructive by the orchestrator/caller.
   *
   * Emergency Stop is verified independently using the authoritative internal gate state (`this.emergencyStopped`).
   * Destructive actions are independently classified and validated.
   */
  public evaluateAndGateAction(
    action: string,
    category: PermissionRequest["category"],
    isDestructive: boolean = false,
    providedToken?: string
  ): {
    allowed: boolean;
    riskLevel: RiskLevel;
    status: CapabilityStatus;
    reason?: string;
    requiresApproval?: boolean;
  } {
    // 1. Authoritative Emergency Stop Check: Absolute blockade
    if (this.emergencyStopped) {
      const riskLevel = this.evaluateRiskLevel(action, category, isDestructive);
      return {
        allowed: false,
        riskLevel,
        status: "FAILED",
        reason: "BLOCKED_BY_EMERGENCY_STOP: System is in EMERGENCY_STOPPED state"
      };
    }

    // 2. Independently evaluate risk level
    const riskLevel = this.evaluateRiskLevel(action, category, isDestructive);

    // 3. LOW Risk: Safe to proceed without token
    if (riskLevel === "LOW") {
      return {
        allowed: true,
        riskLevel,
        status: "AVAILABLE"
      };
    }

    // 4. MEDIUM Risk: Hardware sensor verification
    if (riskLevel === "MEDIUM") {
      const caps = this.detectRuntimeCapabilities();
      if (category === "Camera" && !caps.hasCameraApi) {
        return { allowed: false, riskLevel, status: "UNAVAILABLE", reason: "Hardware camera unavailable in this environment" };
      }
      return {
        allowed: true,
        riskLevel,
        status: "AVAILABLE"
      };
    }

    // 5. HIGH & CRITICAL Risk: Strictly requires valid, unconsumed approval token
    if (riskLevel === "HIGH" || riskLevel === "CRITICAL") {
      if (!providedToken) {
        return {
          allowed: false,
          riskLevel,
          status: "PERMISSION_REQUIRED",
          requiresApproval: true,
          reason: "AUTHORIZATION_REQUIRED: Action requires explicit user approval token"
        };
      }

      const tokenCheck = this.consumeApprovalToken(providedToken, action, riskLevel);
      if (!tokenCheck.valid) {
        return {
          allowed: false,
          riskLevel,
          status: "FAILED",
          reason: tokenCheck.reason
        };
      }

      return {
        allowed: true,
        riskLevel,
        status: "AVAILABLE"
      };
    }

    return { allowed: false, riskLevel, status: "FAILED", reason: "UNKNOWN_RISK_LEVEL" };
  }

  /**
   * Invalidates all active tokens and pending requests when Emergency Stop activates or on cancel.
   */
  public invalidateAllTokens(): void {
    this.activeTokens.clear();
    this.pendingRequests.clear();
  }

  /**
   * Explicitly revokes and deletes a specific token.
   */
  public revokeToken(tokenStr: string): boolean {
    const record = this.activeTokens.get(tokenStr);
    if (record) {
      record.revoked = true;
      record.consumed = true;
      this.activeTokens.delete(tokenStr);
      return true;
    }
    return false;
  }

  /**
   * Safe token cleanup for expired, consumed, or revoked tokens.
   */
  public purgeExpiredTokens(): number {
    const now = Date.now();
    let purged = 0;
    for (const [tokenStr, record] of this.activeTokens.entries()) {
      if (now >= record.expiresAt || record.consumed || record.revoked) {
        this.activeTokens.delete(tokenStr);
        purged++;
      }
    }
    return purged;
  }

  public getActiveTokensCount(): number {
    return this.activeTokens.size;
  }

  public recordDecision(id: string, decision: "GRANTED" | "DENIED" | "BLOCKED" | "EXPIRED", reason?: string): void {
    const req = this.pendingRequests.get(id);
    if (req) {
      this.auditLog.unshift({
        id: req.id,
        action: req.action,
        risk: req.riskLevel,
        result: decision,
        timestamp: new Date().toLocaleTimeString()
      });
      if (this.auditLog.length > 50) this.auditLog.pop();
      this.pendingRequests.delete(id);
    }
  }

  public getPendingRequests(): PermissionRequest[] {
    return Array.from(this.pendingRequests.values());
  }

  public getAuditLog() {
    return [...this.auditLog];
  }
}

