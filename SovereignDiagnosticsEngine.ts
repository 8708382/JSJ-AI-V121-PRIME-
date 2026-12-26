/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Sovereign Diagnostics Engine
 * Records structured crash and failure reports with automated privacy scrubbing
 * (masking phone numbers, tokens, recipient details) into a ring-buffered diagnostics log.
 */

import { FailureReport, FailureClassification, BridgeWatchdogState } from "./types/reliability";
import { DeviceRiskLevel, DeviceExecutionState } from "../v117/types/device";
import { DeviceAuditEngine } from "../v117/DeviceAuditEngine";

export class SovereignDiagnosticsEngine {
  private static instance: SovereignDiagnosticsEngine;
  private reports: FailureReport[] = [];
  private readonly maxReports = 200;
  private auditEngine: DeviceAuditEngine;

  private constructor() {
    this.auditEngine = DeviceAuditEngine.getInstance();
  }

  public static getInstance(): SovereignDiagnosticsEngine {
    if (!SovereignDiagnosticsEngine.instance) {
      SovereignDiagnosticsEngine.instance = new SovereignDiagnosticsEngine();
    }
    return SovereignDiagnosticsEngine.instance;
  }

  public reportFailure(params: {
    subsystem: string;
    operation: string;
    riskLevel: DeviceRiskLevel;
    bridgeState: BridgeWatchdogState;
    failureClass: FailureClassification;
    recoveryAttempts: number;
    finalState: DeviceExecutionState;
    message: string;
    stackTrace?: string;
    rawPayload?: any;
  }): FailureReport {
    const report: FailureReport = {
      failureId: `fail_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
      timestamp: new Date().toISOString(),
      subsystem: params.subsystem,
      operation: this.scrubSensitiveString(params.operation),
      riskLevel: params.riskLevel,
      deviceState: {},
      bridgeState: params.bridgeState,
      failureClass: params.failureClass,
      recoveryAttempts: params.recoveryAttempts,
      finalState: params.finalState,
      message: this.scrubSensitiveString(params.message),
      stackTraceScrubbed: params.stackTrace ? this.scrubSensitiveString(params.stackTrace) : undefined
    };

    this.reports.unshift(report);
    if (this.reports.length > this.maxReports) {
      this.reports.pop();
    }

    // Log to immutable DeviceAuditEngine
    this.auditEngine.log({
      userIntent: `FAILURE_DIAGNOSTIC: ${report.operation}`,
      normalizedIntent: "UNKNOWN",
      action: report.operation,
      risk: report.riskLevel,
      permissionState: "UNKNOWN",
      approvalState: "NOT_REQUIRED",
      bridgeState: report.bridgeState,
      executionState: report.finalState,
      verificationState: false,
      error: report.message
    });

    return report;
  }

  public getReports(limit: number = 50): FailureReport[] {
    return this.reports.slice(0, limit);
  }

  public clear(): void {
    this.reports = [];
  }

  private scrubSensitiveString(val: string): string {
    if (!val) return "";
    let scrubbed = val;
    // Mask phone numbers (e.g. +919876543210 or 9876543210)
    scrubbed = scrubbed.replace(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g, "[REDACTED_PHONE]");
    // Mask tokens / keys
    scrubbed = scrubbed.replace(/(token|secret|key|pwd|password|auth)[:=]\s*["']?[^"'&\s]+/gi, "$1=[REDACTED]");
    // Mask emails
    scrubbed = scrubbed.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[REDACTED_EMAIL]");
    return scrubbed;
  }
}
