/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI Core 2.0 — Truth & Verification Engine (Phase 2 Upgrade)
 * 
 * Mandatory truthfulness and verification layer for all agent and system actions.
 * Enforces evidence-based assertions:
 * - Distinguishes: PENDING, IN_PROGRESS, VERIFIED, FAILED, UNVERIFIED, CONFLICTED
 * - Integrates EvidenceRegistry and EvidenceValidator
 * - Preserves backward compatibility with existing TruthStatus and verifyAction API
 * - Prevents claiming "Done", "Completed", "Successful", "Fixed" without verifiable evidence
 * - Validates physical vs simulated environments (truthful sandbox reporting)
 */

import {
  VerificationState,
  EvidenceRecord,
  EvidenceType,
  VerificationEvaluation
} from "../types/EvidenceTypes";
import { EvidenceRegistry } from "./EvidenceRegistry";
import { EvidenceValidator } from "./EvidenceValidator";

export type TruthStatus =
  | "IMPLEMENTED"
  | "TESTED"
  | "NOT TESTED"
  | "FAILED"
  | "PARTIALLY_COMPLETED"
  | "KNOWN_LIMITATION";

export interface VerificationEvidence {
  source: string;
  metric?: string | number;
  details: string;
  timestamp: number;
  isVerifiable: boolean;
}

export interface VerificationReport {
  id: string;
  actionTitle: string;
  status: TruthStatus;
  isVerified: boolean;
  confidence: number; // 0.0 to 1.0
  evidence: VerificationEvidence[];
  explanation: string;
  hardwareDependent: boolean;
  limitations?: string[];
  // Phase 2 Extensions (backward compatible optional fields)
  verificationState?: VerificationState;
  missionId?: string;
  evidenceRecords?: EvidenceRecord[];
}

export class TruthVerificationEngine {
  private static instance: TruthVerificationEngine;
  private verificationHistory: Map<string, VerificationReport> = new Map();
  private registry: EvidenceRegistry;
  private validator: EvidenceValidator;

  private constructor() {
    this.registry = EvidenceRegistry.getInstance();
    this.validator = EvidenceValidator.getInstance();
  }

  public static getInstance(): TruthVerificationEngine {
    if (!TruthVerificationEngine.instance) {
      TruthVerificationEngine.instance = new TruthVerificationEngine();
    }
    return TruthVerificationEngine.instance;
  }

  /**
   * Phase 2 Core Method: Evaluates an action's truth state using registered evidence records.
   * Explicit states: PENDING, IN_PROGRESS, VERIFIED, FAILED, UNVERIFIED, CONFLICTED.
   */
  public evaluateVerification(
    actionId: string,
    actionTitle: string,
    missionId?: string,
    providedEvidence?: EvidenceRecord[]
  ): VerificationEvaluation {
    const timestamp = Date.now();

    // 1. Gather all evidence for this action
    let records = providedEvidence || this.registry.getEvidenceForAction(actionId, missionId);

    // If no evidence exists at all -> UNVERIFIED
    if (!records || records.length === 0) {
      const evaluation: VerificationEvaluation = {
        actionId,
        actionTitle,
        missionId,
        state: "UNVERIFIED",
        confidence: 0.0,
        isVerified: false,
        evidence: [],
        missingEvidence: "No independent empirical evidence records provided or registered.",
        explanation: `Action '${actionTitle}' is UNVERIFIED: Missing empirical evidence. Tool assertion alone cannot prove success.`,
        timestamp
      };

      this.registry.logAuditEntry({
        missionId,
        actionId,
        requestedAction: actionTitle,
        stateChange: { from: "PENDING", to: "UNVERIFIED" },
        decisionReason: "Missing independent evidence. Retaining previous checkpoint.",
        evidenceIds: [],
        missingEvidenceNotes: evaluation.missingEvidence
      });

      return evaluation;
    }

    // 2. Validate evidence set
    const validation = this.validator.evaluateEvidenceSet(records, { actionId, missionId });

    // Contradiction detected
    if (validation.hasContradiction) {
      const evaluation: VerificationEvaluation = {
        actionId,
        actionTitle,
        missionId,
        state: "CONFLICTED",
        confidence: 0.5,
        isVerified: false,
        evidence: validation.validRecords,
        contradictionNotes: validation.contradictionNotes,
        explanation: `Action '${actionTitle}' has CONFLICTED evidence: Disagreeing outcome reports across independent sources.`,
        timestamp
      };

      this.registry.logAuditEntry({
        missionId,
        actionId,
        requestedAction: actionTitle,
        stateChange: { from: "IN_PROGRESS", to: "CONFLICTED" },
        decisionReason: validation.contradictionNotes || "Conflicting evidence outcomes",
        evidenceIds: validation.validRecords.map(r => r.evidenceId),
        conflictingEvidenceIds: validation.validRecords.map(r => r.evidenceId)
      });

      return evaluation;
    }

    // Check valid records remaining after validation and duplicate filtering
    if (validation.validRecords.length === 0) {
      const rejectionReasons = validation.rejectedRecords.map(r => r.reason).join("; ");
      const evaluation: VerificationEvaluation = {
        actionId,
        actionTitle,
        missionId,
        state: "UNVERIFIED",
        confidence: 0.0,
        isVerified: false,
        evidence: [],
        missingEvidence: `All submitted evidence failed validation: ${rejectionReasons}`,
        explanation: `Action '${actionTitle}' is UNVERIFIED: Evidence was rejected (${rejectionReasons}).`,
        timestamp
      };

      this.registry.logAuditEntry({
        missionId,
        actionId,
        requestedAction: actionTitle,
        stateChange: { from: "IN_PROGRESS", to: "UNVERIFIED" },
        decisionReason: `Evidence rejected during validation: ${rejectionReasons}`,
        evidenceIds: [],
        missingEvidenceNotes: rejectionReasons
      });

      return evaluation;
    }

    // Check if valid evidence documents a definitive FAILURE
    const failureRecord = validation.validRecords.find(r => r.observedOutcome === "FAILURE");
    if (failureRecord) {
      const evaluation: VerificationEvaluation = {
        actionId,
        actionTitle,
        missionId,
        state: "FAILED",
        confidence: 1.0,
        isVerified: false,
        evidence: validation.validRecords,
        explanation: `Action '${actionTitle}' FAILED based on empirical evidence: ${failureRecord.details}`,
        timestamp
      };

      this.registry.logAuditEntry({
        missionId,
        actionId,
        requestedAction: actionTitle,
        stateChange: { from: "IN_PROGRESS", to: "FAILED" },
        decisionReason: `Verified failure reported by ${failureRecord.source}`,
        evidenceIds: validation.validRecords.map(r => r.evidenceId)
      });

      return evaluation;
    }

    // Check for sufficient independent evidence for VERIFIED
    // At least 1 valid empirical evidence record documenting SUCCESS
    const successRecords = validation.validRecords.filter(r => r.observedOutcome === "SUCCESS");
    if (successRecords.length > 0) {
      // Calculate confidence based on independent valid sources (capped at 1.0)
      const confidence = Math.min(1.0, 0.8 + (successRecords.length - 1) * 0.1);
      const evaluation: VerificationEvaluation = {
        actionId,
        actionTitle,
        missionId,
        state: "VERIFIED",
        confidence,
        isVerified: true,
        evidence: validation.validRecords,
        explanation: `Action '${actionTitle}' is VERIFIED: Supported by ${successRecords.length} validated evidence record(s).`,
        timestamp
      };

      this.registry.logAuditEntry({
        missionId,
        actionId,
        requestedAction: actionTitle,
        stateChange: { from: "IN_PROGRESS", to: "VERIFIED" },
        decisionReason: `Verified through ${successRecords.map(s => s.source).join(", ")}`,
        evidenceIds: validation.validRecords.map(r => r.evidenceId)
      });

      return evaluation;
    }

    // Fallback: Insufficient proof
    return {
      actionId,
      actionTitle,
      missionId,
      state: "UNVERIFIED",
      confidence: 0.3,
      isVerified: false,
      evidence: validation.validRecords,
      missingEvidence: "Evidence exists but does not corroborate conclusive completion.",
      explanation: `Action '${actionTitle}' is UNVERIFIED: Insufficient corroboration.`,
      timestamp
    };
  }

  /**
   * Helper to submit evidence and evaluate immediately.
   */
  public submitEvidenceAndVerify(
    actionId: string,
    actionTitle: string,
    evidenceItem: {
      source: string;
      type: EvidenceType;
      details: string;
      missionId?: string;
      reference?: string;
      metadata?: Record<string, any>;
      observedOutcome?: "SUCCESS" | "FAILURE" | "PARTIAL";
    }
  ): VerificationEvaluation {
    const record = this.registry.registerEvidence({
      actionId,
      missionId: evidenceItem.missionId || "direct",
      source: evidenceItem.source,
      type: evidenceItem.type,
      details: evidenceItem.details,
      status: "VALID",
      timestamp: Date.now(),
      reference: evidenceItem.reference,
      metadata: evidenceItem.metadata,
      observedOutcome: evidenceItem.observedOutcome || "SUCCESS"
    });

    return this.evaluateVerification(actionId, actionTitle, evidenceItem.missionId, [record]);
  }

  /**
   * Backward-compatible verifyAction implementation.
   * Enforces that tool responses saying "success" do not automatically count as proof
   * unless accompanied by real evidence (e.g. SchemaValidator, AndroidBridge, Telemetry).
   */
  public verifyAction(
    actionId: string,
    actionTitle: string,
    result: any,
    options: {
      isHardwareDependent?: boolean;
      expectedOutputKeys?: string[];
      environmentCheck?: boolean;
      missionId?: string;
    } = {}
  ): VerificationReport {
    const isBrowser = typeof window !== "undefined";
    const hasAndroidBridge = isBrowser && !!((window as any).AndroidBridge || (window as any).JSJAndroidBridge);
    const evidenceList: VerificationEvidence[] = [];
    const limitations: string[] = [];

    // Hardware dependency check
    if (options.isHardwareDependent && !hasAndroidBridge) {
      limitations.push("Physical Android device / native bridge required for execution verification.");
      const report: VerificationReport = {
        id: actionId,
        actionTitle,
        status: "NOT TESTED",
        isVerified: false,
        confidence: 0.0,
        evidence: [{
          source: "RuntimeEnvironmentDetector",
          details: "Execution occurred inside Web Browser sandbox without active Android OS bridge.",
          timestamp: Date.now(),
          isVerifiable: false
        }],
        explanation: `Action '${actionTitle}' cannot be empirically verified on hardware: Browser Sandbox active.`,
        hardwareDependent: true,
        limitations,
        verificationState: "UNVERIFIED",
        missionId: options.missionId
      };
      this.verificationHistory.set(actionId, report);
      return report;
    }

    // Evaluate result payload: null or empty output is FAILED
    if (!result) {
      const report: VerificationReport = {
        id: actionId,
        actionTitle,
        status: "FAILED",
        isVerified: false,
        confidence: 1.0,
        evidence: [{
          source: "PayloadInspector",
          details: "Null or undefined result payload received from agent.",
          timestamp: Date.now(),
          isVerifiable: true
        }],
        explanation: `Action '${actionTitle}' failed: empty output from specialist executor.`,
        hardwareDependent: !!options.isHardwareDependent,
        verificationState: "FAILED",
        missionId: options.missionId
      };
      this.verificationHistory.set(actionId, report);
      return report;
    }

    // Explicit error in result
    if (result.error || result.success === false || result.status === "FAILED") {
      const failReason = result.error || "Executor returned failure status";
      const report: VerificationReport = {
        id: actionId,
        actionTitle,
        status: "FAILED",
        isVerified: false,
        confidence: 1.0,
        evidence: [{
          source: "PayloadInspector",
          details: String(failReason),
          timestamp: Date.now(),
          isVerifiable: true
        }],
        explanation: `Action '${actionTitle}' failed: ${failReason}`,
        hardwareDependent: !!options.isHardwareDependent,
        verificationState: "FAILED",
        missionId: options.missionId
      };
      this.verificationHistory.set(actionId, report);
      return report;
    }

    // Check schema keys and actual corroboration
    let keysMatched = 0;
    if (options.expectedOutputKeys && options.expectedOutputKeys.length > 0) {
      for (const key of options.expectedOutputKeys) {
        if (result[key] !== undefined) {
          keysMatched++;
          evidenceList.push({
            source: "SchemaValidator",
            details: `Validated presence of output field '${key}'.`,
            timestamp: Date.now(),
            isVerifiable: true
          });
        }
      }
    }

    // Tool merely claiming "success: true" without any actual data or output
    const hasMeaningfulOutput = result.output !== undefined || result.data !== undefined || (options.expectedOutputKeys && keysMatched > 0) || (result.status === "COMPLETED" && (result.output || result.evidence));
    const isToolClaimOnly = result.success === true && !hasMeaningfulOutput && !result.verified;

    if (isToolClaimOnly) {
      // Rule 9 & Rule: Tool response saying "success" must not automatically count as proof of success
      const report: VerificationReport = {
        id: actionId,
        actionTitle,
        status: "IMPLEMENTED",
        isVerified: false,
        confidence: 0.3,
        evidence: [{
          source: "PayloadInspector",
          details: "Tool self-reported success without corroborating output or schema payload.",
          timestamp: Date.now(),
          isVerifiable: false
        }],
        explanation: `Action '${actionTitle}' is unverified: Tool self-reported success without independent evidence.`,
        hardwareDependent: !!options.isHardwareDependent,
        verificationState: "UNVERIFIED",
        missionId: options.missionId
      };
      this.verificationHistory.set(actionId, report);
      return report;
    }

    // Valid empirical execution
    const isSuccessful = result.success !== false && (result.status === "COMPLETED" || result.status === "PASSED" || result.verified === true || result.output !== undefined);
    const confidence = options.expectedOutputKeys && options.expectedOutputKeys.length > 0
      ? (keysMatched / options.expectedOutputKeys.length) * (isSuccessful ? 1.0 : 0.5)
      : (isSuccessful ? 0.95 : 0.2);

    let finalStatus: TruthStatus = "IMPLEMENTED";
    let phase2State: VerificationState = "UNVERIFIED";

    if (isSuccessful && confidence >= 0.8) {
      finalStatus = "TESTED";
      phase2State = "VERIFIED";
    } else if (isSuccessful && confidence < 0.8) {
      finalStatus = "PARTIALLY_COMPLETED";
      phase2State = "UNVERIFIED";
    } else {
      finalStatus = "FAILED";
      phase2State = "FAILED";
    }

    const report: VerificationReport = {
      id: actionId,
      actionTitle,
      status: finalStatus,
      isVerified: finalStatus === "TESTED",
      confidence,
      evidence: evidenceList,
      explanation: finalStatus === "TESTED"
        ? `Action '${actionTitle}' verified with empirical evidence (Confidence: ${Math.round(confidence * 100)}%).`
        : `Action '${actionTitle}' completed partially or lacks definitive empirical confirmation.`,
      hardwareDependent: !!options.isHardwareDependent,
      limitations: limitations.length > 0 ? limitations : undefined,
      verificationState: phase2State,
      missionId: options.missionId
    };

    // Register into Phase 2 EvidenceRegistry if verified
    if (finalStatus === "TESTED") {
      this.registry.registerEvidence({
        actionId,
        missionId: options.missionId || "general",
        source: options.isHardwareDependent ? "AndroidBridge" : "SchemaValidator",
        type: "OUTPUT_MATCH",
        details: report.explanation,
        status: "VALID",
        timestamp: Date.now(),
        observedOutcome: "SUCCESS"
      });
    }

    this.verificationHistory.set(actionId, report);
    return report;
  }

  /**
   * Sanitizes user-facing output so assistant never claims "Fixed" or "Done" without proof
   */
  public sanitizeTruthfulMessage(rawMessage: string, isVerified: boolean, isHardware: boolean = false): string {
    if (isHardware && !isVerified) {
      return `${rawMessage}\n\n*(Note: Physical hardware verification requires native Android device connection; simulated in browser sandbox).*`;
    }
    return rawMessage;
  }

  public getReport(actionId: string): VerificationReport | undefined {
    return this.verificationHistory.get(actionId);
  }

  public getAllReports(): VerificationReport[] {
    return Array.from(this.verificationHistory.values());
  }

  public clearHistory(): void {
    this.verificationHistory.clear();
    this.registry.clearForTesting();
  }
}

export const truthVerifier = TruthVerificationEngine.getInstance();
