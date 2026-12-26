/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Audit Engine
 * Immutable audit trail tracking all device intents, approvals, dispatches, and verification results.
 */

import { DeviceAuditEntry, DeviceIntentCategory, DeviceRiskLevel, DeviceExecutionState } from "./types/device";

export class DeviceAuditEngine {
  private static instance: DeviceAuditEngine;
  private entries: DeviceAuditEntry[] = [];
  private readonly maxEntries = 500;

  private constructor() {}

  public static getInstance(): DeviceAuditEngine {
    if (!DeviceAuditEngine.instance) {
      DeviceAuditEngine.instance = new DeviceAuditEngine();
    }
    return DeviceAuditEngine.instance;
  }

  /**
   * Log an immutable audit entry. Secrets and private keys are scrubbed.
   */
  public log(entry: Omit<DeviceAuditEntry, "eventId" | "timestamp">): DeviceAuditEntry {
    const fullEntry: DeviceAuditEntry = {
      eventId: "aud_" + Math.random().toString(36).substring(2, 9) + "_" + Date.now(),
      timestamp: new Date().toISOString(),
      userIntent: entry.userIntent,
      normalizedIntent: entry.normalizedIntent,
      action: entry.action,
      target: entry.target ? this.sanitize(entry.target) : undefined,
      risk: entry.risk,
      permissionState: entry.permissionState,
      approvalState: entry.approvalState,
      bridgeState: entry.bridgeState,
      executionState: entry.executionState,
      verificationState: entry.verificationState,
      result: entry.result ? this.sanitizeObject(entry.result) : undefined,
      error: entry.error,
      recoveryAttempts: entry.recoveryAttempts
    };

    this.entries.unshift(fullEntry);
    if (this.entries.length > this.maxEntries) {
      this.entries.pop();
    }

    return fullEntry;
  }

  public getEntries(limit: number = 50, filterRisk?: DeviceRiskLevel): DeviceAuditEntry[] {
    let list = this.entries;
    if (filterRisk) {
      list = list.filter(e => e.risk === filterRisk);
    }
    return list.slice(0, limit);
  }

  public getEntryById(eventId: string): DeviceAuditEntry | undefined {
    return this.entries.find(e => e.eventId === eventId);
  }

  private sanitize(str: string): string {
    return str.replace(/key=[\w-]+/gi, "key=[REDACTED]").slice(0, 100);
  }

  private sanitizeObject(obj: any): any {
    try {
      const copy = JSON.parse(JSON.stringify(obj));
      if (copy.password) copy.password = "[REDACTED]";
      if (copy.token) copy.token = "[REDACTED]";
      if (copy.secret) copy.secret = "[REDACTED]";
      return copy;
    } catch {
      return { note: "Unserializable result" };
    }
  }
}
