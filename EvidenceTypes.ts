/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Evidence Registry & Validation Data Models
 * Master types for Phase 2 Evidence-Based Truth Verification.
 */

export type VerificationState =
  | "PENDING"
  | "IN_PROGRESS"
  | "VERIFIED"
  | "FAILED"
  | "UNVERIFIED"
  | "CONFLICTED";

export type EvidenceType =
  | "OUTPUT_MATCH"
  | "SCHEMA_CORROBORATION"
  | "TELEMETRY"
  | "SYSTEM_STATE"
  | "EXECUTION_RECEIPT"
  | "SENSOR_READING"
  | "EXTERNAL_CONFIRMATION";

export interface EvidenceRecord {
  evidenceId: string;
  missionId: string;
  actionId: string;
  source: string;
  type: EvidenceType;
  timestamp: number;
  status: "VALID" | "INVALID" | "CONTRADICTORY" | "EXPIRED";
  details: string;
  reference?: string;
  integrityHash?: string;
  metadata?: Record<string, any>;
  observedOutcome?: "SUCCESS" | "FAILURE" | "PARTIAL";
}

export interface ValidationResult {
  isValid: boolean;
  reason?: string;
  rejectedEvidenceId?: string;
  invalidationType?:
    | "SOURCE_UNAUTHENTIC"
    | "MISSION_MISMATCH"
    | "ACTION_MISMATCH"
    | "TIMESTAMP_INVALID"
    | "DUPLICATE"
    | "INCOMPLETE"
    | "CREDENTIAL_LEAK"
    | "CONTRADICTION"
    | "INTEGRITY_TAMPERED";
}

export interface TruthAuditEntry {
  auditId: string;
  timestamp: number;
  missionId?: string;
  actionId?: string;
  requestedAction?: string;
  stateChange: {
    from: VerificationState;
    to: VerificationState;
  };
  decisionReason: string;
  evidenceIds: string[];
  conflictingEvidenceIds?: string[];
  missingEvidenceNotes?: string;
}

export interface VerificationEvaluation {
  actionId: string;
  actionTitle: string;
  missionId?: string;
  state: VerificationState;
  confidence: number; // 0.0 to 1.0
  isVerified: boolean;
  evidence: EvidenceRecord[];
  missingEvidence?: string;
  contradictionNotes?: string;
  explanation: string;
  timestamp: number;
}
