/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * V116 Real Verification Runner
 */

import { runV116FullVerification } from "../src/v116/V116VerificationSuite";

async function main() {
  console.log("=================================================");
  console.log("  JSJ AI V116 — SOVEREIGN ANDROID BRIDGE VERIFICATION");
  console.log("=================================================");

  const summary = await runV116FullVerification();

  console.log(`\nTotal Tests Executed: ${summary.totalTests}`);
  console.log(`Passed: ${summary.passedCount}`);
  console.log(`Failed: ${summary.failedCount}`);
  console.log(`Overall Status: ${summary.allPassed ? "PASS" : "FAIL"}\n`);

  summary.results.forEach((r, idx) => {
    const symbol = r.status === "PASS" ? "✅ PASS" : "❌ FAIL";
    console.log(`[${idx + 1}] ${symbol} | [${r.suite}] ${r.testName}`);
    console.log(`    Detail: ${r.message}`);
  });

  if (!summary.allPassed) {
    process.exit(1);
  }
}

main().catch(err => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
