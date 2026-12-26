/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Standalone Automated Test Runner
 */

import { V117VerificationSuite } from "../src/v117/V117VerificationSuite";

async function main() {
  console.log("\n=================================================");
  console.log("  JSJ AI V117 — SOVEREIGN AUTONOMOUS DEVICE INTELLIGENCE");
  console.log("  AUTOMATED VERIFICATION MATRIX (A to U)");
  console.log("=================================================\n");

  const suite = V117VerificationSuite.getInstance();
  const summary = await suite.runFullMatrix();

  summary.results.forEach((r, idx) => {
    const icon = r.status === "PASS" ? "✅" : r.status === "FAIL" ? "❌" : "⚠️";
    console.log(`[${r.code}] ${icon} ${r.status} | [${r.name}] (${r.durationMs}ms)`);
    console.log(`    Detail: ${r.detail}`);
  });

  console.log("\n-------------------------------------------------");
  console.log(`Total Tests Executed: ${summary.total}`);
  console.log(`Passed:         ${summary.passed}`);
  console.log(`Failed:         ${summary.failed}`);
  console.log(`Partial:        ${summary.partial}`);
  console.log(`Blocked:        ${summary.blocked}`);
  console.log(`Not Configured: ${summary.notConfigured}`);
  console.log(`Overall Status: ${summary.failed === 0 ? "PASS" : "FAIL"}`);
  console.log("-------------------------------------------------\n");

  if (summary.failed > 0) {
    process.exit(1);
  }
}

main().catch(err => {
  console.error("Test runner failed:", err);
  process.exit(1);
});
