/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Evidence Validator
 * Module 2 of Phase 2 Truth Verification Upgrade
 * 
 * Validates evidence authenticity, action and mission scoping, timestamp freshness,
 * completeness, duplicates, and detects contradictory outcomes.
 */

import { EvidenceRecord, ValidationResult } from "../types/EvidenceTypes";
import { EvidenceRegistry } from "./EvidenceRegistry";

export class EvidenceValidator {
  private static instance: EvidenceValidator;

  // Recognized genuine evidence sources
  private static AUTHENTIC_SOURCES = new Set([
    "SchemaValidator",
    "RuntimeEnvironmentDetector",
    "HardwareTelemetryBridge",
    "AndroidBridge",
    "NativeSystemSensor",
    "PayloadInspector",
    "FileSystemReceipt",
    "ProcessExitCode",
    "DatabaseReceipt",
    "ExternalAPIResponse",
    "BatteryTelemetry",
    "PermissionGateAudit",
    "TruthVerificationEngine"
  ]);

  private constructor() {}

  public static getInstance(): EvidenceValidator {
    if (!EvidenceValidator.instance) {
      EvidenceValidator.instance = new EvidenceValidator();
    }
    return EvidenceValidator.instance;
  }

  /**
   * Validates a single evidence record against expected action and mission context.
   */
  public validateEvidenceRecord(
    record: EvidenceRecord,
    expectedContext: {
      actionId: string;
      missionId?: string;
      maxAgeMs?: number;
    }
  ): ValidationResult {
    // 1. Source authenticity check
    if (!record.source || !record.source.trim()) {
      return {
        isValid: false,
        rejectedEvidenceId: record.evidenceId,
        invalidationType: "SOURCE_UNAUTHENTIC",
        reason: "Evidence record missing declared source."
      };
    }

    // Reject vague or spoofed tool "self-assertions" without empirical source
    if (record.source === "SelfReportedSuccess" || record.source === "UnverifiedAssumption") {
      return {
        isValid: false,
        rejectedEvidenceId: record.evidenceId,
        invalidationType: "SOURCE_UNAUTHENTIC",
        reason: `Self-reported success without independent source is unauthentic (${record.source}).`
      };
    }

    // 2. Mission ID mismatch check
    if (expectedContext.missionId && record.missionId && record.missionId !== expectedContext.missionId) {
      return {
        isValid: false,
        rejectedEvidenceId: record.evidenceId,
        invalidationType: "MISSION_MISMATCH",
        reason: `Evidence mission ID '${record.missionId}' does not match target mission '${expectedContext.missionId}'.`
      };
    }

    // 3. Action ID mismatch check
    if (expectedContext.actionId && record.actionId !== expectedContext.actionId) {
      return {
        isValid: false,
        rejectedEvidenceId: record.evidenceId,
        invalidationType: "ACTION_MISMATCH",
        reason: `Evidence action ID '${record.actionId}' does not match target action '${expectedContext.actionId}'.`
      };
    }

    // 4. Timestamp validity check
    const now = Date.now();
    const maxAge = expectedContext.maxAgeMs || 24 * 60 * 60 * 1000; // 24hr default window
    if (!record.timestamp || record.timestamp > now + 60000) {
      return {
        isValid: false,
        rejectedEvidenceId: record.evidenceId,
        invalidationType: "TIMESTAMP_INVALID",
        reason: "Evidence timestamp is in the future or malformed."
      };
    }
    if (now - record.timestamp > maxAge) {
      return {
        isValid: false,
        rejectedEvidenceId: record.evidenceId,
        invalidationType: "TIMESTAMP_INVALID",
        reason: `Evidence is expired (age ${(now - record.timestamp) / 1000}s exceeds limit ${maxAge / 1000}s).`
      };
    }

    // 5. Completeness check
    if (!record.details || record.details.trim().length === 0) {
      return {
        isValid: false,
        rejectedEvidenceId: record.evidenceId,
        invalidationType: "INCOMPLETE",
        reason: "Evidence details are empty."
      };
    }

    // 6. Credential leak inspection
    if (
      record.details.includes("AIzaSy") ||
      record.details.includes("sk-") ||
      record.details.toLowerCase().includes("password=") ||
      record.details.toLowerCase().includes("token=")
    ) {
      return {
        isValid: false,
        rejectedEvidenceId: record.evidenceId,
        invalidationType: "CREDENTIAL_LEAK",
        reason: "Evidence details contain unscrubbed credential or secret."
      };
    }

    // 7. Cryptographic integrity check (Tamper detection & legacy hash handling)
    if (record.integrityHash) {
      const integrityEval = EvidenceRegistry.getInstance().evaluateRecordIntegrity(record);
      if (!integrityEval.isValid) {
        return {
          isValid: false,
          rejectedEvidenceId: record.evidenceId,
          invalidationType: "INTEGRITY_TAMPERED",
          reason: integrityEval.reason
        };
      }
    }

    return {
      isValid: true
    };
  }

  /**
   * Evaluates a set of evidence records for a single action, checking for
   * duplicates and contradictory observations.
   */
  public evaluateEvidenceSet(
    records: EvidenceRecord[],
    expectedContext: { actionId: string; missionId?: string }
  ): {
    validRecords: EvidenceRecord[];
    rejectedRecords: Array<{ record: EvidenceRecord; reason: string }>;
    hasContradiction: boolean;
    contradictionNotes?: string;
    hasDuplicate: boolean;
  } {
    const validRecords: EvidenceRecord[] = [];
    const rejectedRecords: Array<{ record: EvidenceRecord; reason: string }> = [];
    const seenHashes = new Set<string>();
    let hasDuplicate = false;

    let hasSuccess = false;
    let hasFailure = false;
    const conflictingSources: string[] = [];

    for (const rec of records) {
      const val = this.validateEvidenceRecord(rec, expectedContext);
      if (!val.isValid) {
        rejectedRecords.push({ record: rec, reason: val.reason || "Validation failed" });
        continue;
      }

      // Check duplicate
      const dedupKey = `${rec.source}:${rec.type}:${rec.details}`;
      if (seenHashes.has(dedupKey)) {
        hasDuplicate = true;
        // Don't add duplicate to validRecords to prevent false confidence inflation
        rejectedRecords.push({ record: rec, reason: "Duplicate evidence does not increase verification confidence." });
        continue;
      }
      seenHashes.add(dedupKey);
      validRecords.push(rec);

      // Outcome contradiction check
      if (rec.observedOutcome === "SUCCESS") {
        hasSuccess = true;
        conflictingSources.push(`${rec.source}:SUCCESS`);
      } else if (rec.observedOutcome === "FAILURE") {
        hasFailure = true;
        conflictingSources.push(`${rec.source}:FAILURE`);
      }
    }

    const hasContradiction = hasSuccess && hasFailure;
    const contradictionNotes = hasContradiction
      ? `Contradictory evidence detected across sources: ${conflictingSources.join(" vs ")}.`
      : undefined;

    return {
      validRecords,
      rejectedRecords,
      hasContradiction,
      contradictionNotes,
      hasDuplicate
    };
  }
}
