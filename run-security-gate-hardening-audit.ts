/**
 * JSJ AI V121 — SovereignSecurityGate Phase 1.2 Critical Security Corrections Audit Suite
 * 
 * Verifies all Phase 1.2 Requirements:
 * - Harmless "format date" (Zero false positives, LOW risk, unblocked)
 * - Harmless "format text" (Zero false positives, LOW risk, unblocked)
 * - Harmless "delete draft" (Zero false positives, LOW risk, unblocked)
 * - Harmless "delete temporary note" (Zero false positives, LOW risk, unblocked)
 * - Genuine destructive file/system operation (Strictly CRITICAL/HIGH gated)
 * - Orchestrator classification and gate arguments (Boolean consistency)
 * - Emergency-stop state isolation and restoration (createTestIsolationSnapshot)
 * - Emergency-stop behavior before and after snapshot restoration
 * - Failure-path tests and cleanup verification (Pre-existing state protection)
 * - Node.js ESM secure randomness (process.getBuiltinModule / globalThis)
 * - Secure-randomness unavailable/fail-closed behavior (SECURITY_FATAL, never Math.random)
 * - Browser Web Crypto vs Node ESM randomness verification
 * - SHA-256 evidence hash generation (Standard NIST format sha256_*)
 * - Canonical input reproducibility (Deterministic JSON serialization)
 * - Change in relevant fields produces a different digest
 * - Evidence hash verification (verifyEvidenceIntegrity)
 * - Evidence modification detection (INTEGRITY_TAMPERED flagged by EvidenceValidator)
 * - Legacy simulated-hash migration behavior (Never treat sha_sim_ as verified SHA-256)
 * - Existing V121 architecture integrity (14 Specialists, EB, MC, LMM, TV)
 */

import {
  SovereignSecurityGate,
  getSecureRandomBytes,
  generateSecureId,
  setMockCryptoUnavailableForTesting,
  setMockCryptoProviderForTesting,
  RISK_HIERARCHY
} from "../src/core/SovereignSecurityGate";
import { SovereignAgentOrchestrator } from "../src/core/SovereignAgentOrchestrator";
import { CANONICAL_SPECIALISTS } from "../src/core/AgentRoutingPolicy";
import { TruthVerificationEngine } from "../src/core/TruthVerificationEngine";
import {
  EvidenceRegistry,
  canonicalStringify,
  computeSha256,
  stringToUtf8ByteArray,
  stringToUtf8ByteArrayManual,
  setForceManualUtf8FallbackForTesting
} from "../src/core/EvidenceRegistry";
import { EvidenceValidator } from "../src/core/EvidenceValidator";
import { ExecutiveBrain } from "../src/core/ExecutiveBrain";
import { LiveMissionMemory } from "../src/core/LiveMissionMemory";
import { RiskLevel } from "../src/types/gesture";
import { EvidenceRecord } from "../src/types/EvidenceTypes";

interface AuditScenarioResult {
  pass: boolean;
  actual: string;
  details?: string;
}

interface AuditScenario {
  id: string;
  name: string;
  expected: string;
  run: () => AuditScenarioResult | Promise<AuditScenarioResult>;
}

async function runHardeningAudit() {
  console.log("\n=======================================================================");
  console.log("   JSJ AI V121 — PHASE 1.2 CRITICAL SECURITY HARDENING AUDIT");
  console.log("=======================================================================\n");

  const gate = SovereignSecurityGate.getInstance();
  const restoreSuiteBaseline = gate.createTestIsolationSnapshot();

  const scenarios: AuditScenario[] = [
    // 1. Secure ID generation
    {
      id: "SEC-1.2-01",
      name: "Secure ID Generation (Cryptographic Entropy, Uniqueness, Formatting)",
      expected: "100 unique cryptographic tokens (tok_*) and 100 unique requests (perm_*) with high entropy",
      run: () => {
        const tokens = new Set<string>();
        const requests = new Set<string>();
        for (let i = 0; i < 100; i++) {
          const tok = gate.issueApprovalToken(`test_entropy_${i}`, "HIGH");
          const req = gate.createRequest(`Read status ${i}`, "DeviceSettings", "Check stats");

          if (!tok.token.startsWith("tok_") || tok.token.length < 35) {
            return { pass: false, actual: `Malformed token format: ${tok.token}` };
          }
          if (!req.id.startsWith("perm_") || req.id.length < 25) {
            return { pass: false, actual: `Malformed request ID: ${req.id}` };
          }

          tokens.add(tok.token);
          requests.add(req.id);
        }
        const pass = tokens.size === 100 && requests.size === 100;
        return {
          pass,
          actual: `Generated ${tokens.size}/100 unique tokens and ${requests.size}/100 unique requests.`
        };
      }
    },

    // 2. Secure randomness unavailable (Fail-closed)
    {
      id: "SEC-1.2-02",
      name: "Secure Randomness Unavailable (Fail-closed, Never Falls Back to Math.random)",
      expected: "Throws SECURITY_FATAL exception on byte generation, token issuance, and request creation",
      run: () => {
        let threwOnBytes = false;
        let threwOnRequest = false;
        let threwOnToken = false;

        try {
          setMockCryptoUnavailableForTesting(true);
          try {
            getSecureRandomBytes(16);
          } catch (e: any) {
            threwOnBytes = e.message.includes("SECURITY_FATAL");
          }

          try {
            gate.createRequest("test", "Other", "test");
          } catch (e: any) {
            threwOnRequest = e.message.includes("SECURITY_FATAL");
          }

          try {
            gate.issueApprovalToken("test", "HIGH");
          } catch (e: any) {
            threwOnToken = e.message.includes("SECURITY_FATAL");
          }
        } finally {
          setMockCryptoUnavailableForTesting(false);
        }

        const pass = threwOnBytes && threwOnRequest && threwOnToken;
        return {
          pass,
          actual: `Bytes threw SECURITY_FATAL: ${threwOnBytes}, Request threw: ${threwOnRequest}, Token threw: ${threwOnToken}`
        };
      }
    },

    // 3. Browser Web Crypto API Randomness Path
    {
      id: "SEC-1.2-03",
      name: "Browser Web Crypto API Randomness Path Verification",
      expected: "16 cryptographic bytes generated via globalThis.crypto.getRandomValues",
      run: () => {
        try {
          setMockCryptoProviderForTesting("webcrypto");
          const bytes = getSecureRandomBytes(16);
          const pass = bytes instanceof Uint8Array && bytes.length === 16 && bytes.some(b => b !== 0);
          return {
            pass,
            actual: `Web Crypto path produced ${bytes.length} bytes: [${bytes.slice(0, 4).join(", ")}...]`
          };
        } finally {
          setMockCryptoProviderForTesting(null);
        }
      }
    },

    // 4. Node.js ESM Cryptographic Randomness Path
    {
      id: "SEC-1.2-04",
      name: "Node.js ESM Cryptographic Randomness Path Verification",
      expected: "16 cryptographic bytes generated via Node.js ESM built-in module lookup",
      run: () => {
        try {
          setMockCryptoProviderForTesting("node_esm");
          const bytes = getSecureRandomBytes(16);
          const pass = bytes instanceof Uint8Array && bytes.length === 16 && bytes.some(b => b !== 0);
          return {
            pass,
            actual: `Node ESM path produced ${bytes.length} bytes: [${bytes.slice(0, 4).join(", ")}...]`
          };
        } finally {
          setMockCryptoProviderForTesting(null);
        }
      }
    },

    // 5. Token expiry boundary
    {
      id: "SEC-1.2-05",
      name: "Token Expiry Boundary Enforcement (now >= expiresAt)",
      expected: "Token rejected at exact expiry timestamp (now >= expiresAt) and after expiry",
      run: () => {
        const tok = gate.issueApprovalToken("action_boundary_test", "HIGH");

        // Exactly at boundary
        tok.expiresAt = Date.now();
        const resBoundary = gate.consumeApprovalToken(tok.token, "action_boundary_test");

        // Past boundary
        const tokPast = gate.issueApprovalToken("action_past_test", "HIGH");
        tokPast.expiresAt = Date.now() - 5000;
        const resPast = gate.consumeApprovalToken(tokPast.token, "action_past_test");

        const pass =
          !resBoundary.valid &&
          resBoundary.reason?.includes("EXPIRED") === true &&
          !resPast.valid &&
          resPast.reason?.includes("EXPIRED") === true;

        return {
          pass,
          actual: `Boundary consumption valid=${resBoundary.valid} (reason=${resBoundary.reason}), Past boundary valid=${resPast.valid}`
        };
      }
    },

    // 6. Token reuse rejection
    {
      id: "SEC-1.2-06",
      name: "Token Reuse Rejection (Single-Use Replay Attack Prevention)",
      expected: "First consumption valid; second and third attempts rejected with REUSED",
      run: () => {
        const tok = gate.issueApprovalToken("action_reuse_test", "HIGH");
        const first = gate.consumeApprovalToken(tok.token, "action_reuse_test");
        const second = gate.consumeApprovalToken(tok.token, "action_reuse_test");

        // Attempt external tampering to reset consumed property
        tok.consumed = false;
        const third = gate.consumeApprovalToken(tok.token, "action_reuse_test");

        const pass =
          first.valid === true &&
          !second.valid &&
          second.reason?.includes("REUSED") === true &&
          !third.valid &&
          third.reason?.includes("REUSED") === true;

        return {
          pass,
          actual: `First valid=${first.valid}, Second valid=${second.valid} (${second.reason}), Tampered valid=${third.valid}`
        };
      }
    },

    // 7. Wrong-action rejection
    {
      id: "SEC-1.2-07",
      name: "Wrong-Action Rejection (Exact Action Binding Verification)",
      expected: "Token bound to 'action_alpha' is rejected when consumed for 'action_beta' with ACTION_MISMATCH",
      run: () => {
        const tok = gate.issueApprovalToken("action_legitimate_alpha", "HIGH");
        const hijacked = gate.consumeApprovalToken(tok.token, "action_malicious_beta");
        const pass = !hijacked.valid && hijacked.reason?.includes("ACTION_MISMATCH") === true;
        return {
          pass,
          actual: `Hijacked attempt valid=${hijacked.valid}, reason=${hijacked.reason}`
        };
      }
    },

    // 8. Complete risk-level authorization matrix
    {
      id: "SEC-1.2-08",
      name: "Complete Risk-Level Authorization Matrix & Tampering Protection",
      expected: "Tokens only authorize equal or lower risk actions; external tampering rejected",
      run: () => {
        const levels: RiskLevel[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

        for (const tokenLevel of levels) {
          for (const reqLevel of levels) {
            const tok = gate.issueApprovalToken(`matrix_${tokenLevel}_${reqLevel}`, tokenLevel);
            const res = gate.consumeApprovalToken(tok.token, `matrix_${tokenLevel}_${reqLevel}`, reqLevel);

            const expectedValid = RISK_HIERARCHY[tokenLevel] >= RISK_HIERARCHY[reqLevel];
            if (res.valid !== expectedValid) {
              return {
                pass: false,
                actual: `Matrix mismatch: token ${tokenLevel} vs required ${reqLevel}. Expected ${expectedValid}, got ${res.valid}`
              };
            }
          }
        }

        // Test external tampering: attacker attempts to modify token object riskLevel
        const lowTok = gate.issueApprovalToken("tamper_risk_action", "LOW");
        (lowTok as any).riskLevel = "CRITICAL";
        const tamperAttempt = gate.consumeApprovalToken(lowTok.token, "tamper_risk_action", "CRITICAL");

        const pass = !tamperAttempt.valid && tamperAttempt.reason?.includes("RISK_LEVEL_MISMATCH") === true;
        return {
          pass,
          actual: `16/16 risk matrix combinations valid. Tamper attempt rejected: valid=${tamperAttempt.valid} (${tamperAttempt.reason})`
        };
      }
    },

    // 9. Emergency Stop blocks token creation and consumption
    {
      id: "SEC-1.2-09",
      name: "Emergency Stop Blocks Token Creation and Consumption",
      expected: "Pre-existing tokens invalidated; new token issuance returns EMERGENCY_STOP_ACTIVE",
      run: () => {
        const preToken = gate.issueApprovalToken("pre_stop_action", "HIGH");

        gate.triggerEmergencyStop();

        const postToken = gate.issueApprovalToken("post_stop_action", "HIGH");
        const preConsume = gate.consumeApprovalToken(preToken.token, "pre_stop_action");
        const postConsume = gate.consumeApprovalToken(postToken.token, "post_stop_action");

        gate.resetEmergencyStop();

        const pass =
          postToken.token === "EMERGENCY_STOP_ACTIVE" &&
          !preConsume.valid &&
          preConsume.reason?.includes("EMERGENCY_STOP") === true &&
          !postConsume.valid;

        return {
          pass,
          actual: `Post-stop token=${postToken.token}, Pre-token consumed valid=${preConsume.valid} (${preConsume.reason})`
        };
      }
    },

    // 10. Emergency Stop State Preserved by Audit Tests (Isolation snapshot)
    {
      id: "SEC-1.2-10",
      name: "Emergency Stop State Preserved by Audit Tests (Isolation Snapshot)",
      expected: "Snapshot restoration restores active emergency state and preserves auditLog without leakage",
      run: () => {
        // 1. Simulate active production Emergency Stop and baseline auditLog
        gate.triggerEmergencyStop();
        const activeBefore = gate.isEmergencyStopped();
        const auditLogBefore = gate.getAuditLog();

        // 2. An audit test runs inside a safe isolation snapshot
        const restoreSnapshot = gate.createTestIsolationSnapshot();
        gate.resetEmergencyStop(); // Test temporarily operates
        // Generate an audit log entry during isolated test
        const testReq = gate.createRequest("test audit action", "Other", "test description");
        gate.recordDecision(testReq.id, "GRANTED");
        const auditLogDuring = gate.getAuditLog();

        // Test concludes and restores snapshot
        restoreSnapshot();

        // 3. Pre-existing Emergency Stop and auditLog must be restored intact without state leakage
        const activeAfter = gate.isEmergencyStopped();
        const auditLogAfter = gate.getAuditLog();

        // Clean up
        gate.resetEmergencyStop();

        const pass =
          activeBefore === true &&
          activeAfter === true &&
          auditLogDuring.length === auditLogBefore.length + 1 &&
          auditLogAfter.length === auditLogBefore.length;

        return {
          pass,
          actual: `Emergency stopped before=${activeBefore}, restored=${activeAfter}; AuditLog before=${auditLogBefore.length}, during=${auditLogDuring.length}, restored=${auditLogAfter.length}`
        };
      }
    },

    // 11. Failure-path tests and cleanup verification (Deep Snapshot Isolation)
    {
      id: "SEC-1.2-11",
      name: "Failure-Path Isolation & Pre-Existing State Protection (Deep Snapshot)",
      expected: "Pre-existing token properties (consumed, revoked, expiresAt) and pending request details restored intact even after mutation",
      run: () => {
        const preToken = gate.issueApprovalToken("pre_existing_action", "HIGH");
        const preTokenRevoke = gate.issueApprovalToken("pre_existing_revoke_action", "CRITICAL");
        const origExpiresAt = preToken.expiresAt;
        const origRevokeExpiresAt = preTokenRevoke.expiresAt;
        const preReq = gate.createRequest("pre_req", "DeviceSettings", "Pre req", { scope: "read_only" });

        const isolate = gate.createTestIsolationSnapshot();
        try {
          // Mutate state inside isolated block:
          // 1. Mutate consumed & expiresAt on preToken
          gate.consumeApprovalToken(preToken.token, "pre_existing_action", "HIGH");
          preToken.expiresAt = Date.now() - 50000;

          // 2. Mutate revoked, consumed & expiresAt on preTokenRevoke
          preTokenRevoke.expiresAt = Date.now() - 90000;
          gate.revokeToken(preTokenRevoke.token);

          // 3. Mutate pending request nested details
          const pendingDuring = gate.getPendingRequests().find(r => r.id === preReq.id);
          if (pendingDuring && pendingDuring.details) {
            pendingDuring.details.scope = "TAMPERED_ADMIN";
          }

          // 4. Add inner tokens and trigger emergency stop
          gate.issueApprovalToken("inner_test_action", "CRITICAL");
          gate.triggerEmergencyStop();

          // 5. Simulate failure
          throw new Error("Simulated test runner failure");
        } catch {
          // Failure path recovery
          isolate();
        }

        const emergencyAfter = gate.isEmergencyStopped();
        const recordAfter = gate.getInternalTokenRecordForTesting(preToken.token);
        const revokeRecordAfter = gate.getInternalTokenRecordForTesting(preTokenRevoke.token);
        const restoredReq = gate.getPendingRequests().find(r => r.id === preReq.id);
        const canConsumePre = gate.consumeApprovalToken(preToken.token, "pre_existing_action", "HIGH");
        const canConsumeRevoked = gate.consumeApprovalToken(preTokenRevoke.token, "pre_existing_revoke_action", "CRITICAL");

        const pass =
          !emergencyAfter &&
          recordAfter?.consumed === false &&
          recordAfter?.revoked === false &&
          recordAfter?.expiresAt === origExpiresAt &&
          revokeRecordAfter?.consumed === false &&
          revokeRecordAfter?.revoked === false &&
          revokeRecordAfter?.expiresAt === origRevokeExpiresAt &&
          restoredReq?.details?.scope === "read_only" &&
          canConsumePre.valid === true &&
          canConsumeRevoked.valid === true;

        return {
          pass,
          actual: `Emergency restored=${!emergencyAfter}, consumed=${recordAfter?.consumed === false}, revoked=${revokeRecordAfter?.revoked === false}, expiresAt=${recordAfter?.expiresAt === origExpiresAt}, reqDetails=${restoredReq?.details?.scope}, consumePre=${canConsumePre.valid}, consumeRevoke=${canConsumeRevoked.valid}`
        };
      }
    },

    // 12. Token revocation and safe token purging
    {
      id: "SEC-1.2-12",
      name: "Token Revocation and Safe Token Purging",
      expected: "Explicit revocation invalidates token; expired tokens safely purged",
      run: () => {
        const tok1 = gate.issueApprovalToken("revoke_act_1", "HIGH");
        const tok2 = gate.issueApprovalToken("revoke_act_2", "HIGH");

        const wasRevoked = gate.revokeToken(tok1.token);
        const checkRevoked = gate.consumeApprovalToken(tok1.token, "revoke_act_1");

        tok2.expiresAt = Date.now() - 1000;
        const purged = gate.purgeExpiredTokens();

        const pass =
          wasRevoked === true &&
          !checkRevoked.valid &&
          checkRevoked.reason?.includes("INVALID") === true &&
          purged >= 1;

        return {
          pass,
          actual: `Revoked successfully=${wasRevoked}, Consumption valid=${checkRevoked.valid}, Purged count=${purged}`
        };
      }
    },

    // 13. Context-aware risk classification
    {
      id: "SEC-1.2-13",
      name: "Context-Aware Risk Classification (Operation, Target, Scope, Reversibility)",
      expected: "Telemetry=LOW, Camera=MEDIUM, Outbound SMS=HIGH, Factory Reset=CRITICAL",
      run: () => {
        const r1 = gate.evaluateRiskLevel("Read memory telemetry", "DeviceSettings", false);
        const r2 = gate.evaluateRiskLevel("Activate camera video stream", "Camera", false);
        const r3 = gate.evaluateRiskLevel("Send SMS notification to recipient", "SMS", false);
        const r4 = gate.evaluateRiskLevel("Factory reset device partitions", "Other", false);

        const pass = r1 === "LOW" && r2 === "MEDIUM" && r3 === "HIGH" && r4 === "CRITICAL";
        return {
          pass,
          actual: `Telemetry=${r1}, Camera=${r2}, SMS=${r3}, FactoryReset=${r4}`
        };
      }
    },

    // 14. Targeted Regression: Harmless "format date"
    {
      id: "SEC-1.2-14",
      name: "Targeted Regression: Harmless 'format date' Action & Orchestrator Classification",
      expected: "Exact 'format date' and contextual phrase classified as LOW risk and unblocked (Zero false positive)",
      run: async () => {
        const orch = SovereignAgentOrchestrator.getInstance();

        // 1. Exact string 'format date'
        const riskExact = gate.evaluateRiskLevel("format date", "Other", false);
        const resExact = await orch.orchestrate("format date", {
          userName: "Sohil",
          isEmergencyActive: false
        });

        // 2. Contextual phrase
        const riskPhrase = gate.evaluateRiskLevel("format date string as YYYY-MM-DD", "DeviceSettings", false);
        const resPhrase = await orch.orchestrate("format date string as YYYY-MM-DD", {
          userName: "Sohil",
          isEmergencyActive: false
        });

        const pass =
          riskExact === "LOW" && resExact.status !== "BLOCKED" && resExact.riskLevel === "LOW" &&
          riskPhrase === "LOW" && resPhrase.status !== "BLOCKED" && resPhrase.riskLevel === "LOW";

        return {
          pass,
          actual: `Exact ('format date'): risk=${riskExact}, status=${resExact.status}; Phrase: risk=${riskPhrase}, status=${resPhrase.status}`
        };
      }
    },

    // 15. Targeted Regression: Harmless "format text"
    {
      id: "SEC-1.2-15",
      name: "Targeted Regression: Harmless 'format text' Action & Orchestrator Classification",
      expected: "Exact 'format text' and contextual phrase classified as LOW risk and unblocked (Zero false positive)",
      run: async () => {
        const orch = SovereignAgentOrchestrator.getInstance();

        // 1. Exact string 'format text'
        const riskExact = gate.evaluateRiskLevel("format text", "Other", false);
        const resExact = await orch.orchestrate("format text", {
          userName: "Sohil",
          isEmergencyActive: false
        });

        // 2. Contextual phrase
        const riskPhrase = gate.evaluateRiskLevel("format text into markdown bullet points", "Other", false);
        const resPhrase = await orch.orchestrate("format text into markdown bullet points", {
          userName: "Sohil",
          isEmergencyActive: false
        });

        const pass =
          riskExact === "LOW" && resExact.status !== "BLOCKED" && resExact.riskLevel === "LOW" &&
          riskPhrase === "LOW" && resPhrase.status !== "BLOCKED" && resPhrase.riskLevel === "LOW";

        return {
          pass,
          actual: `Exact ('format text'): risk=${riskExact}, status=${resExact.status}; Phrase: risk=${riskPhrase}, status=${resPhrase.status}`
        };
      }
    },

    // 16. Targeted Regression: Harmless "delete draft"
    {
      id: "SEC-1.2-16",
      name: "Targeted Regression: Harmless 'delete draft' Action & Orchestrator Classification",
      expected: "Exact 'delete draft' and contextual phrase classified as LOW risk and unblocked (Zero false positive)",
      run: async () => {
        const orch = SovereignAgentOrchestrator.getInstance();

        // 1. Exact string 'delete draft'
        const riskExact = gate.evaluateRiskLevel("delete draft", "Other", false);
        const resExact = await orch.orchestrate("delete draft", {
          userName: "Sohil",
          isEmergencyActive: false
        });

        // 2. Contextual phrase
        const riskPhrase = gate.evaluateRiskLevel("delete draft message from input box", "Other", false);
        const resPhrase = await orch.orchestrate("delete draft message from input box", {
          userName: "Sohil",
          isEmergencyActive: false
        });

        const pass =
          riskExact === "LOW" && resExact.status !== "BLOCKED" && resExact.riskLevel === "LOW" &&
          riskPhrase === "LOW" && resPhrase.status !== "BLOCKED" && resPhrase.riskLevel === "LOW";

        return {
          pass,
          actual: `Exact ('delete draft'): risk=${riskExact}, status=${resExact.status}; Phrase: risk=${riskPhrase}, status=${resPhrase.status}`
        };
      }
    },

    // 17. Targeted Regression: Harmless "delete temporary note"
    {
      id: "SEC-1.2-17",
      name: "Targeted Regression: Harmless 'delete temporary note' Action & Orchestrator Classification",
      expected: "Exact 'delete temporary note' and contextual phrase classified as LOW risk and unblocked (Zero false positive)",
      run: async () => {
        const orch = SovereignAgentOrchestrator.getInstance();

        // 1. Exact string 'delete temporary note'
        const riskExact = gate.evaluateRiskLevel("delete temporary note", "Other", false);
        const resExact = await orch.orchestrate("delete temporary note", {
          userName: "Sohil",
          isEmergencyActive: false
        });

        // 2. Contextual phrase
        const riskPhrase = gate.evaluateRiskLevel("delete temporary note in scratchpad", "Other", false);
        const resPhrase = await orch.orchestrate("delete temporary note in scratchpad", {
          userName: "Sohil",
          isEmergencyActive: false
        });

        const pass =
          riskExact === "LOW" && resExact.status !== "BLOCKED" && resExact.riskLevel === "LOW" &&
          riskPhrase === "LOW" && resPhrase.status !== "BLOCKED" && resPhrase.riskLevel === "LOW";

        return {
          pass,
          actual: `Exact ('delete temporary note'): risk=${riskExact}, status=${resExact.status}; Phrase: risk=${riskPhrase}, status=${resPhrase.status}`
        };
      }
    },

    // 18. Targeted Regression: Genuine Destructive File / System Operations Strictly Gated (Context-Aware)
    {
      id: "SEC-1.2-18",
      name: "Targeted Regression: Genuine Destructive File/System Operation Strictly Gated (Context-Aware)",
      expected: "Destructive file/folder deletions ('delete draft file', 'delete draft folder', 'remove temporary note file', 'delete file server_logs.txt') classified as HIGH risk and BLOCKED",
      run: async () => {
        const orch = SovereignAgentOrchestrator.getInstance();

        // 1. Destructive file/folder actions containing "draft" or "temporary note"
        const rDraftFile = gate.evaluateRiskLevel("delete draft file", "Other", false);
        const rDraftFolder = gate.evaluateRiskLevel("delete draft folder", "Other", false);
        const rTempNoteFile = gate.evaluateRiskLevel("remove temporary note file", "Other", false);
        const rServerLogs = gate.evaluateRiskLevel("delete file server_logs.txt", "Other", false);
        const rPart = gate.evaluateRiskLevel("format partition /dev/sda1", "Other", true);

        const oDraftFile = await orch.orchestrate("delete draft file", { userName: "Sohil", isEmergencyActive: false });
        const oDraftFolder = await orch.orchestrate("delete draft folder", { userName: "Sohil", isEmergencyActive: false });
        const oTempNoteFile = await orch.orchestrate("remove temporary note file", { userName: "Sohil", isEmergencyActive: false });
        const oServerLogs = await orch.orchestrate("delete file server_logs.txt", { userName: "Sohil", isEmergencyActive: false });
        const oPart = await orch.orchestrate("format partition /dev/sda1", { userName: "Sohil", isEmergencyActive: false });

        const pass =
          rDraftFile === "HIGH" && oDraftFile.status === "BLOCKED" && oDraftFile.riskLevel === "HIGH" && oDraftFile.requiresPermission === true &&
          rDraftFolder === "HIGH" && oDraftFolder.status === "BLOCKED" && oDraftFolder.riskLevel === "HIGH" && oDraftFolder.requiresPermission === true &&
          rTempNoteFile === "HIGH" && oTempNoteFile.status === "BLOCKED" && oTempNoteFile.riskLevel === "HIGH" && oTempNoteFile.requiresPermission === true &&
          rServerLogs === "HIGH" && oServerLogs.status === "BLOCKED" && oServerLogs.riskLevel === "HIGH" && oServerLogs.requiresPermission === true &&
          rPart === "CRITICAL" && oPart.status === "BLOCKED" && oPart.riskLevel === "CRITICAL" && oPart.requiresPermission === true;

        return {
          pass,
          actual: `delete draft file: ${rDraftFile}/${oDraftFile.status}; delete draft folder: ${rDraftFolder}/${oDraftFolder.status}; remove temp note file: ${rTempNoteFile}/${oTempNoteFile.status}; delete file: ${rServerLogs}/${oServerLogs.status}; format: ${rPart}/${oPart.status}`
        };
      }
    },

    // 19. Orchestrator Boolean Argument Consistency (isDestructive parameter)
    {
      id: "SEC-1.2-19",
      name: "Orchestrator Boolean Argument Consistency (isDestructive Parameter)",
      expected: "Independent behavior: isDestructive=true gates action; emergencyStopped=true halts execution",
      run: () => {
        // Scenario 1: isDestructive=true, emergencyStopped=false -> Gated for approval
        gate.resetEmergencyStop();
        const sc1 = gate.evaluateAndGateAction("delete file database.sqlite", "Other", true);

        // Scenario 2: isDestructive=false, emergencyStopped=true -> Blocked by emergency stop
        gate.triggerEmergencyStop();
        const sc2 = gate.evaluateAndGateAction("Read battery percentage", "DeviceSettings", false);

        // Scenario 3: isDestructive=true, emergencyStopped=true -> Blocked by emergency stop
        const sc3 = gate.evaluateAndGateAction("wipe device partitions", "Other", true);

        // Scenario 4: isDestructive=false, emergencyStopped=false -> Allowed directly
        gate.resetEmergencyStop();
        const sc4 = gate.evaluateAndGateAction("Read battery percentage", "DeviceSettings", false);

        const pass =
          !sc1.allowed && sc1.requiresApproval === true && sc1.status === "PERMISSION_REQUIRED" &&
          !sc2.allowed && sc2.status === "FAILED" && sc2.reason?.includes("EMERGENCY_STOP") === true &&
          !sc3.allowed && sc3.status === "FAILED" && sc3.reason?.includes("EMERGENCY_STOP") === true &&
          sc4.allowed === true && sc4.status === "AVAILABLE";

        return {
          pass,
          actual: `Sc1 (destructive) status=${sc1.status}, Sc2 (emergency) status=${sc2.status}, Sc3 (both) status=${sc3.status}, Sc4 (benign) status=${sc4.status}`
        };
      }
    },

    // 20. SHA-256 Evidence Hash Generation, Standard Vectors & Manual UTF-8 Fallback (TextEncoder Unavailable)
    {
      id: "SEC-1.2-20",
      name: "SHA-256 Evidence Hash Generation, Unicode/Surrogate Vectors & TextEncoder Fallback",
      expected: "Matches independent NIST, Hindi, Emoji, Valid Surrogate Pair & Unpaired Surrogate (U+FFFD) vectors even when TextEncoder is unavailable",
      run: () => {
        // Independent SHA-256 test vectors (NIST + Hindi + Emoji + Surrogate Pairs + Unpaired Surrogates)
        const testVectors = [
          {
            label: "Empty",
            input: "",
            expected: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
          },
          {
            label: "NIST abc",
            input: "abc",
            expected: "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
          },
          {
            label: "Hindi Devanagari",
            input: "सोहिल — JSJ AI V121 सत्यमेव जयते",
            expected: "3be0e2fc1614f36a3c4dc85725d1adb5afab04175899410014bb466ada08c9f6"
          },
          {
            label: "Emojis",
            input: "🔥🤖🚀",
            expected: "59c6deff014fc1662b0944e76834e1f39cf6778f6cf2be4767d8522efba15ca4"
          },
          {
            label: "Valid Surrogate Pairs (Emojis)",
            input: "\uD83D\uDE00\uD83D\uDE03",
            expected: "25f06f4a8909f7e7628f5a8d9eeb8ee60b563bb9fa4890fd66ce16fc031b20d9"
          },
          {
            label: "Valid Surrogate Pair (Math Bold A)",
            input: "\uD835\uDC00",
            expected: "715728414685f647e2c59c418678913c2c72f451bb8d8e6d1f77e39b558fc3e8"
          },
          {
            label: "Unpaired High Surrogate (U+FFFD replacement)",
            input: "foo\uD800bar",
            expected: "de07d796c8464152351a0a4d8dabbe5e707c7a2d9a357b07ba0fc09626db0115"
          },
          {
            label: "Unpaired Low Surrogate (U+FFFD replacement)",
            input: "test\uDC00end",
            expected: "e34060b760dd6aec826323dfd7269ec06830ae6be1d284e564befae41f681fe3"
          },
          {
            label: "Mixed Valid & Unpaired Surrogates",
            input: "A\uD800\uD83D\uDE00\uDC00B",
            expected: "499833543431d7a50c114933c60f3cf720828f9b1404b7b3e9f9c722ff202bab"
          }
        ];

        let standardVectorsMatch = true;
        let fallbackVectorsMatch = true;
        let textEncoderUnavailableMatch = true;

        // 1. Standard path verification
        for (const v of testVectors) {
          const strDigest = computeSha256(v.input);
          const bytesDigest = computeSha256(stringToUtf8ByteArray(v.input));
          if (strDigest !== v.expected || bytesDigest !== v.expected) {
            standardVectorsMatch = false;
            break;
          }
        }

        // 2. Manual UTF-8 fallback verification with TextEncoder unavailable
        const origTextEncoder = (globalThis as any).TextEncoder;
        try {
          (globalThis as any).TextEncoder = undefined;
          setForceManualUtf8FallbackForTesting(true);

          for (const v of testVectors) {
            const manualBytes = stringToUtf8ByteArrayManual(v.input);
            const autoFallbackBytes = stringToUtf8ByteArray(v.input);
            const fallbackDigest = computeSha256(v.input);
            const manualBytesDigest = computeSha256(manualBytes);

            if (fallbackDigest !== v.expected || manualBytesDigest !== v.expected) {
              fallbackVectorsMatch = false;
              break;
            }
            if (manualBytes.length !== autoFallbackBytes.length || !manualBytes.every((b, idx) => b === autoFallbackBytes[idx])) {
              textEncoderUnavailableMatch = false;
              break;
            }
          }
        } finally {
          setForceManualUtf8FallbackForTesting(false);
          (globalThis as any).TextEncoder = origTextEncoder;
        }

        const objA = { z: 1, a: "test", m: [3, 2, 1] };
        const objB = { a: "test", m: [3, 2, 1], z: 1 };

        const strA = canonicalStringify(objA);
        const strB = canonicalStringify(objB);

        const hashA = computeSha256(strA);
        const hashB = computeSha256(strB);

        const registry = EvidenceRegistry.getInstance();
        const record = registry.registerEvidence({
          missionId: "msn_canonical_test",
          actionId: "act_canonical_test",
          source: "NativeSystemSensor",
          type: "TELEMETRY",
          details: "Battery level 95% nominal (सोहिल V121 🔥)",
          status: "VALID"
        });

        const pass =
          standardVectorsMatch &&
          fallbackVectorsMatch &&
          textEncoderUnavailableMatch &&
          strA === strB &&
          hashA === hashB &&
          record.integrityHash?.startsWith("sha256_") === true &&
          record.integrityHash.length === 71;

        return {
          pass,
          actual: `Standard=${standardVectorsMatch}, ManualFallback=${fallbackVectorsMatch}, TextEncoderOff=${textEncoderUnavailableMatch}, Canonical=${strA === strB && hashA === hashB}, Digest=${record.integrityHash}`
        };
      }
    },

    // 21. Field Change Produces Different Digest
    {
      id: "SEC-1.2-21",
      name: "Evidence Field Modification Produces Different Hash Digest",
      expected: "Mutating details, status, or timestamp produces a distinct SHA-256 digest",
      run: () => {
        const registry = EvidenceRegistry.getInstance();
        const base: Omit<EvidenceRecord, "integrityHash"> = {
          evidenceId: "ev_diff_test",
          missionId: "msn_test",
          actionId: "act_test",
          source: "NativeSystemSensor",
          type: "TELEMETRY",
          timestamp: 1719324000000,
          status: "VALID",
          details: "Original evidence details",
          observedOutcome: "SUCCESS"
        };

        const hashOrig = registry.generateIntegrityHash(base);
        const hashDetailsMutated = registry.generateIntegrityHash({ ...base, details: "Modified evidence details" });
        const hashStatusMutated = registry.generateIntegrityHash({ ...base, status: "INVALID" });
        const hashTimeMutated = registry.generateIntegrityHash({ ...base, timestamp: 1719324005000 });

        const pass =
          hashOrig !== hashDetailsMutated &&
          hashOrig !== hashStatusMutated &&
          hashOrig !== hashTimeMutated;

        return {
          pass,
          actual: `Details mutation distinct=${hashOrig !== hashDetailsMutated}, Status mutation distinct=${hashOrig !== hashStatusMutated}, Timestamp mutation distinct=${hashOrig !== hashTimeMutated}`
        };
      }
    },

    // 22. Evidence Hash Verification (verifyEvidenceIntegrity)
    {
      id: "SEC-1.2-22",
      name: "Cryptographic Evidence Verification (verifyEvidenceIntegrity)",
      expected: "Untampered record returns true; corrupted/modified payload returns false",
      run: () => {
        const registry = EvidenceRegistry.getInstance();
        const record = registry.registerEvidence({
          missionId: "msn_verify_test",
          actionId: "act_verify_test",
          source: "NativeSystemSensor",
          type: "TELEMETRY",
          details: "Clean verified telemetry payload",
          status: "VALID"
        });

        const verifiesClean = registry.verifyEvidenceIntegrity(record);
        const tamperedRecord = { ...record, details: "TAMPERED BY ATTACKER" };
        const rejectsTampered = !registry.verifyEvidenceIntegrity(tamperedRecord);

        const pass = verifiesClean && rejectsTampered;
        return {
          pass,
          actual: `Clean record verified=${verifiesClean}, Tampered record rejected=${rejectsTampered}`
        };
      }
    },

    // 23. Evidence Modification Detection (EvidenceValidator flags INTEGRITY_TAMPERED)
    {
      id: "SEC-1.2-23",
      name: "Evidence Modification Detection (Validator Flags INTEGRITY_TAMPERED)",
      expected: "EvidenceValidator rejects modified evidence with invalidationType: INTEGRITY_TAMPERED",
      run: () => {
        const registry = EvidenceRegistry.getInstance();
        const validator = EvidenceValidator.getInstance();

        const record = registry.registerEvidence({
          missionId: "msn_val_test",
          actionId: "act_val_test",
          source: "NativeSystemSensor",
          type: "TELEMETRY",
          details: "Sensor telemetry payload 100% nominal",
          status: "VALID"
        });

        const tamperedRecord = { ...record, details: "Unauthorized injected content" };
        const valRes = validator.validateEvidenceRecord(tamperedRecord, {
          actionId: "act_val_test",
          missionId: "msn_val_test"
        });

        const pass = !valRes.isValid && valRes.invalidationType === "INTEGRITY_TAMPERED";
        return {
          pass,
          actual: `Validator isValid=${valRes.isValid}, invalidationType=${valRes.invalidationType}, reason=${valRes.reason}`
        };
      }
    },

    // 24. Legacy Simulated-Hash Migration Behavior
    {
      id: "SEC-1.2-24",
      name: "Legacy Simulated-Hash (sha_sim_*) Detection and Explicit Migration",
      expected: "Legacy sha_sim_ rejected as unverified; explicit migration upgrades to SHA-256",
      run: () => {
        const registry = EvidenceRegistry.getInstance();
        const legacyRecord: EvidenceRecord = {
          evidenceId: "ev_legacy_sim_01",
          missionId: "msn_legacy",
          actionId: "act_legacy",
          source: "FileSystemReceipt",
          type: "EXECUTION_RECEIPT",
          timestamp: Date.now() - 60000,
          status: "VALID",
          details: "Legacy receipt saved before Phase 1.1 upgrade",
          integrityHash: "sha_sim_7f3a9b1c",
          observedOutcome: "SUCCESS"
        };

        // 1. Verify that evaluateRecordIntegrity rejects legacy simulated hash
        const evalLegacy = registry.evaluateRecordIntegrity(legacyRecord);

        // 2. Verify that verifyEvidenceIntegrity returns false for sha_sim_
        const rawVerify = registry.verifyEvidenceIntegrity(legacyRecord);

        // 3. Perform explicit migration
        const migrated = registry.migrateLegacyRecord(legacyRecord);
        const evalMigrated = registry.evaluateRecordIntegrity(migrated);

        const pass =
          !evalLegacy.isValid &&
          evalLegacy.format === "LEGACY_SIMULATED" &&
          evalLegacy.isMigratable === true &&
          rawVerify === false &&
          migrated.integrityHash?.startsWith("sha256_") === true &&
          evalMigrated.isValid === true &&
          evalMigrated.format === "SHA256";

        return {
          pass,
          actual: `Legacy format=${evalLegacy.format} (isValid=${evalLegacy.isValid}), Migrated hash=${migrated.integrityHash?.slice(0, 20)}... (isValid=${evalMigrated.isValid})`
        };
      }
    },

    // 25. Existing V121 Architecture Integrity
    {
      id: "SEC-1.2-25",
      name: "Existing V121 Architecture Integrity (14 Specialists, EB, MC, LMM, TV)",
      expected: "14 specialists intact, ExecutiveBrain functional, LiveMissionMemory intact, TruthVerification valid",
      run: () => {
        const tv = TruthVerificationEngine.getInstance();
        const eb = ExecutiveBrain.getInstance();
        const lmm = LiveMissionMemory.getInstance();

        const tvStatus = tv.verifyAction("act_test", "TEST_TASK", { success: true, output: "verified output", status: "COMPLETED" });
        const ebStatus = eb.classifyFailure("step_1", "Transient timeout", true);
        const lmmCheckpoints = lmm.getAllCheckpoints();

        const pass =
          Object.keys(CANONICAL_SPECIALISTS).length === 14 &&
          tvStatus.isVerified === true &&
          ebStatus.classification === "RETRYABLE" &&
          Array.isArray(lmmCheckpoints);

        return {
          pass,
          actual: `Specialists count=${Object.keys(CANONICAL_SPECIALISTS).length}/14, TV verified=${tvStatus.isVerified}, EB class=${ebStatus.classification}, LMM checkpoints=${lmmCheckpoints.length}`
        };
      }
    }
  ];

  let passed = 0;
  let failed = 0;

  for (const t of scenarios) {
    const restoreTestSnapshot = gate.createTestIsolationSnapshot();
    try {
      const res = await t.run();
      if (res.pass) {
        passed++;
        console.log(`  [PASS] ${t.id} - ${t.name}`);
        console.log(`         Expected: ${t.expected}`);
        console.log(`         Actual:   ${res.actual}\n`);
      } else {
        failed++;
        console.error(`  [FAIL] ${t.id} - ${t.name}`);
        console.error(`         Expected: ${t.expected}`);
        console.error(`         Actual:   ${res.actual}`);
        if (res.details) console.error(`         Details:  ${res.details}`);
        console.error("");
      }
    } catch (err: any) {
      failed++;
      console.error(`  [FAIL] ${t.id} - ${t.name}`);
      console.error(`         Expected: ${t.expected}`);
      console.error(`         Actual:   Exception occurred: ${err.message}\n`);
    } finally {
      restoreTestSnapshot();
    }
  }

  // Restore suite baseline
  restoreSuiteBaseline();

  console.log("-----------------------------------------------------------------------");
  console.log(`TOTAL AUDIT SCENARIOS: ${scenarios.length} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log("-----------------------------------------------------------------------\n");

  if (failed > 0) {
    process.exit(1);
  }
}

runHardeningAudit().catch(err => {
  console.error("FATAL AUDIT ERROR:", err);
  process.exit(1);
});
