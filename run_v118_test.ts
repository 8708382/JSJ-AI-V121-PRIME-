/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Verification Runner Script (A to Z)
 */

import { V118VerificationSuite } from "../src/v118/V118VerificationSuite";

async function main() {
  console.log("=================================================");
  console.log("  JSJ AI V118 — SOVEREIGN DEVICE RELIABILITY &");
  console.log("  OBSERVABILITY AUTOMATED VERIFICATION MATRIX (A to Z)");
  console.log("=================================================");

  const suite = V118VerificationSuite.getInstance();
  const summary = await suite.runFullMatrix();

  for (const r of summary.results) {
    const symbol = r.status === "PASS" ? "✅ PASS" : r.status === "PARTIAL" ? "⚠️ PARTIAL" : "❌ FAIL";
    console.log(`[${r.code}] ${symbol} | [${r.name}] (${r.durationMs}ms)`);
    console.log(`    Detail: ${r.detail}`);
  }

  console.log("-------------------------------------------------");
  console.log(`Total Tests Executed: ${summary.total}`);
  console.log(`Passed:         ${summary.passed}`);
  console.log(`Failed:         ${summary.failed}`);
  console.log(`Partial:        ${summary.partial}`);
  console.log(`Blocked:        ${summary.blocked}`);
  console.log(`Not Configured: ${summary.notConfigured}`);
  console.log(`Overall Status: ${summary.overallStatus}`);
  console.log("-------------------------------------------------");

  if (summary.failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

main().catch((err) => {
  console.error("V118 Test Runner Error:", err);
  process.exit(1);
});
