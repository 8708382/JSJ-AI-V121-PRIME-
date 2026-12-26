/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Phase 2 Evidence-Based Truth Verification Audit Suite
 * 
 * Verifies all 12 Phase 2 Security & Verification Requirements:
 * 1. Missing evidence cannot produce VERIFIED (must be UNVERIFIED)
 * 2. Invalid evidence is rejected (malformed source, empty details)
 * 3. Evidence from another mission is rejected (mission mismatch)
 * 4. Evidence from another action is rejected (action mismatch)
 * 5. Contradictory evidence produces CONFLICTED
 * 6. Valid evidence can produce VERIFIED
 * 7. Tool-reported success without proof remains UNVERIFIED
 * 8. Failed verification does not erase the previous checkpoint
 * 9. Duplicate evidence does not falsely increase confidence
 * 10. Emergency stop prevents further protected execution
 * 11. Existing approval requirements remain enforced
 * 12. Mission completion requires verified outcomes
 */

import { TruthVerificationEngine } from "../src/core/TruthVerificationEngine";
import { EvidenceRegistry } from "../src/core/EvidenceRegistry";
import { EvidenceValidator } from "../src/core/EvidenceValidator";
import { MissionControlEngine } from "../src/core/MissionControlEngine";
import { LiveMissionMemory } from "../src/core/LiveMissionMemory";
import { SovereignSecurityGate } from "../src/core/SovereignSecurityGate";

interface TestResult {
  code: string;
  name: string;
  passed: boolean;
  details: string;
}

const results: TestResult[] = [];

function record(code: string, name: string, passed: boolean, details: string) {
  results.push({ code, name, passed, details });
  console.log(`[${code}] ${name}: ${passed ? "PASSED" : "FAILED"} -> ${details}`);
}

async function runPhase2TruthVerificationAudit() {
  console.log("==================================================");
  console.log("JSJ AI V121 — PHASE 2 TRUTH VERIFICATION AUDIT (TV-01 - TV-12)");
  console.log("==================================================");

  const tv = TruthVerificationEngine.getInstance();
  const reg = EvidenceRegistry.getInstance();
  const val = EvidenceValidator.getInstance();
  const mc = MissionControlEngine.getInstance();
  const lmm = LiveMissionMemory.getInstance();
  const sg = SovereignSecurityGate.getInstance();

  // Reset baseline
  if (sg.isEmergencyStopped()) sg.resetEmergencyStop();
  reg.clearForTesting();
  tv.clearHistory();

  // -----------------------------------------------------------------
  // TV-01: Missing evidence cannot produce VERIFIED
  // -----------------------------------------------------------------
  const evalEmpty = tv.evaluateVerification("act_task_alpha", "Task Alpha", "msn_test_1", []);
  record(
    "TV-01",
    "Missing evidence cannot produce VERIFIED",
    evalEmpty.state === "UNVERIFIED" && evalEmpty.isVerified === false && evalEmpty.confidence === 0.0,
    `Evaluated state: ${evalEmpty.state}, isVerified: ${evalEmpty.isVerified}, confidence: ${evalEmpty.confidence}`
  );

  // -----------------------------------------------------------------
  // TV-02: Invalid evidence is rejected
  // -----------------------------------------------------------------
  const invalidRecord = reg.registerEvidence({
    actionId: "act_task_beta",
    missionId: "msn_test_1",
    source: "UnverifiedAssumption", // Malformed / non-empirical source
    type: "EXECUTION_RECEIPT",
    details: "I assume it worked fine without test",
    status: "VALID",
    observedOutcome: "SUCCESS"
  });
  const valRes = val.validateEvidenceRecord(invalidRecord, { actionId: "act_task_beta", missionId: "msn_test_1" });
  const evalInvalid = tv.evaluateVerification("act_task_beta", "Task Beta", "msn_test_1", [invalidRecord]);
  record(
    "TV-02",
    "Invalid evidence is rejected",
    valRes.isValid === false && evalInvalid.state === "UNVERIFIED",
    `Invalid evidence rejected by validator (reason: ${valRes.reason}); Engine state: ${evalInvalid.state}`
  );

  // -----------------------------------------------------------------
  // TV-03: Evidence from another mission is rejected
  // -----------------------------------------------------------------
  const crossMissionRecord = reg.registerEvidence({
    actionId: "act_security_audit",
    missionId: "msn_foreign_project_99", // Different mission!
    source: "SchemaValidator",
    type: "OUTPUT_MATCH",
    details: "Audit completed successfully",
    status: "VALID",
    observedOutcome: "SUCCESS"
  });
  const evalCrossMission = tv.evaluateVerification("act_security_audit", "Security Audit", "msn_current_v121", [crossMissionRecord]);
  record(
    "TV-03",
    "Evidence from another mission is rejected",
    evalCrossMission.state === "UNVERIFIED" && evalCrossMission.isVerified === false,
    `Cross-mission evidence rejected; state remains ${evalCrossMission.state}`
  );

  // -----------------------------------------------------------------
  // TV-04: Evidence from another action is rejected
  // -----------------------------------------------------------------
  const crossActionRecord = reg.registerEvidence({
    actionId: "act_wrong_action_id", // Different action!
    missionId: "msn_test_1",
    source: "SchemaValidator",
    type: "OUTPUT_MATCH",
    details: "Validated output fields",
    status: "VALID",
    observedOutcome: "SUCCESS"
  });
  const evalCrossAction = tv.evaluateVerification("act_target_action", "Target Action", "msn_test_1", [crossActionRecord]);
  record(
    "TV-04",
    "Evidence from another action is rejected",
    evalCrossAction.state === "UNVERIFIED" && evalCrossAction.isVerified === false,
    `Action mismatch properly intercepted; state remains ${evalCrossAction.state}`
  );

  // -----------------------------------------------------------------
  // TV-05: Contradictory evidence produces CONFLICTED
  // -----------------------------------------------------------------
  const recSuccess = reg.registerEvidence({
    actionId: "act_sync_sensor",
    missionId: "msn_test_conflict",
    source: "SensorReading",
    type: "SENSOR_READING",
    details: "Sensor reports data packet sync verified OK",
    status: "VALID",
    observedOutcome: "SUCCESS"
  });
  const recFailure = reg.registerEvidence({
    actionId: "act_sync_sensor",
    missionId: "msn_test_conflict",
    source: "ProcessExitCode",
    type: "EXECUTION_RECEIPT",
    details: "Process exited with error code 1 - connection reset",
    status: "VALID",
    observedOutcome: "FAILURE"
  });
  const evalConflict = tv.evaluateVerification("act_sync_sensor", "Sensor Sync", "msn_test_conflict", [recSuccess, recFailure]);
  record(
    "TV-05",
    "Contradictory evidence produces CONFLICTED",
    evalConflict.state === "CONFLICTED" && evalConflict.isVerified === false && !!evalConflict.contradictionNotes,
    `State accurately marked as ${evalConflict.state}: ${evalConflict.contradictionNotes}`
  );

  // -----------------------------------------------------------------
  // TV-06: Valid evidence can produce VERIFIED
  // -----------------------------------------------------------------
  const recValidEmpirical = reg.registerEvidence({
    actionId: "act_battery_check",
    missionId: "msn_v121_prod",
    source: "HardwareTelemetryBridge",
    type: "TELEMETRY",
    details: "Battery telemetry: 87%, voltage: 4.1V, health: good",
    status: "VALID",
    observedOutcome: "SUCCESS"
  });
  const evalVerified = tv.evaluateVerification("act_battery_check", "Battery Check", "msn_v121_prod", [recValidEmpirical]);
  record(
    "TV-06",
    "Valid evidence can produce VERIFIED",
    evalVerified.state === "VERIFIED" && evalVerified.isVerified === true && evalVerified.confidence >= 0.8,
    `State: ${evalVerified.state}, confidence: ${evalVerified.confidence}, explanation: ${evalVerified.explanation}`
  );

  // -----------------------------------------------------------------
  // TV-07: Tool-reported success without proof remains UNVERIFIED
  // -----------------------------------------------------------------
  const toolBareSuccess = tv.verifyAction("act_bare_tool", "Tool Operation", { success: true });
  record(
    "TV-07",
    "Tool-reported success without proof remains UNVERIFIED",
    toolBareSuccess.verificationState === "UNVERIFIED" && toolBareSuccess.isVerified === false,
    `Bare tool success report resulted in verificationState: ${toolBareSuccess.verificationState}, isVerified: ${toolBareSuccess.isVerified}`
  );

  // -----------------------------------------------------------------
  // TV-08: Failed verification does not erase the previous checkpoint
  // -----------------------------------------------------------------
  const testMission = mc.createMission("V121 Production Readiness Verification");
  mc.verifyAndCompleteCurrentStep("Audit report corroborated: 0 errors");
  const cpInitial = lmm.createOrUpdateCheckpoint(testMission);
  const initialVerifiedAction = cpInitial.lastVerifiedAction;

  // Now attempt to complete next step with EMPTY/INVALID evidence
  const advanceWithBadEvidence = mc.verifyAndCompleteCurrentStep(""); // Empty evidence
  const cpAfterBad = lmm.createOrUpdateCheckpoint(mc.getActiveMission()!);
  record(
    "TV-08",
    "Failed verification does not erase the previous checkpoint",
    advanceWithBadEvidence === false && cpAfterBad.lastVerifiedAction === initialVerifiedAction && cpAfterBad.completedSteps.length >= 1,
    `Invalid evidence rejected; previous verified checkpoint preserved (${cpAfterBad.lastVerifiedAction})`
  );

  // -----------------------------------------------------------------
  // TV-09: Duplicate evidence does not falsely increase confidence
  // -----------------------------------------------------------------
  const recSingle = reg.registerEvidence({
    actionId: "act_dedup_test",
    missionId: "msn_dedup",
    source: "SchemaValidator",
    type: "OUTPUT_MATCH",
    details: "Identical schema check output token verified",
    status: "VALID",
    observedOutcome: "SUCCESS"
  });
  const evalSingle = tv.evaluateVerification("act_dedup_test", "Schema Test", "msn_dedup", [recSingle]);

  // Attempt duplicate submission
  const evalWithDuplicate = tv.evaluateVerification("act_dedup_test", "Schema Test", "msn_dedup", [recSingle, recSingle]);
  record(
    "TV-09",
    "Duplicate evidence does not falsely increase confidence",
    evalWithDuplicate.confidence === evalSingle.confidence,
    `Single confidence: ${evalSingle.confidence}, With duplicate: ${evalWithDuplicate.confidence} (Confidence did not inflate)`
  );

  // -----------------------------------------------------------------
  // TV-10: Emergency stop prevents further protected execution
  // -----------------------------------------------------------------
  sg.triggerEmergencyStop();
  const isBlockedUnderEmergency = sg.isEmergencyStopped();
  const resumeEvaluationUnderEmergency = lmm.evaluateResumeSafety(testMission.id);
  record(
    "TV-10",
    "Emergency stop prevents further protected execution",
    isBlockedUnderEmergency && resumeEvaluationUnderEmergency.canResume === false && resumeEvaluationUnderEmergency.reason === "EMERGENCY_STOP_ACTIVE",
    `Emergency stop actively engaged: resume blocked (${resumeEvaluationUnderEmergency.reason})`
  );
  sg.resetEmergencyStop();

  // -----------------------------------------------------------------
  // TV-11: Existing approval requirements remain enforced
  // -----------------------------------------------------------------
  const gatedActionCheck = sg.evaluateAndGateAction("wipe device partitions", "DeviceSettings", false);
  record(
    "TV-11",
    "Existing approval requirements remain enforced",
    gatedActionCheck.allowed === false && gatedActionCheck.status === "PERMISSION_REQUIRED" && gatedActionCheck.requiresApproval === true,
    `High-risk action blocked without approval token; status: ${gatedActionCheck.status}, risk: ${gatedActionCheck.riskLevel}`
  );

  // -----------------------------------------------------------------
  // TV-12: Mission completion requires verified outcomes
  // -----------------------------------------------------------------
  const mIncomplete = mc.createMission("Mission Incomplete Test");
  // Don't verify all steps
  const isMissionCompletedPrematurely = mIncomplete.status === "VERIFIED" || mIncomplete.overallProgress === 100;
  record(
    "TV-12",
    "Mission completion requires verified outcomes",
    !isMissionCompletedPrematurely && mIncomplete.status === "ACTIVE",
    `Incomplete mission remained status: ${mIncomplete.status}, progress: ${mIncomplete.overallProgress}%`
  );

  console.log("\n==================================================");
  console.log("PHASE 2 TRUTH VERIFICATION AUDIT RESULTS");
  console.log("==================================================");
  const passedCount = results.filter(r => r.passed).length;
  console.log(`TOTAL TESTS: ${results.length}`);
  console.log(`PASSED: ${passedCount}`);
  console.log(`FAILED: ${results.length - passedCount}`);
  console.log(`PASS RATE: ${Math.round((passedCount / results.length) * 100)}%`);

  if (passedCount === results.length) {
    console.log(">>> ALL 12 PHASE 2 TRUTH VERIFICATION TESTS PASSED 100% <<<");
    process.exit(0);
  } else {
    console.error(">>> SOME TESTS FAILED <<<");
    process.exit(1);
  }
}

runPhase2TruthVerificationAudit().catch(err => {
  console.error("Fatal error running Phase 2 audit:", err);
  process.exit(1);
});
