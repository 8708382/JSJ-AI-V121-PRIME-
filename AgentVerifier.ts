/**
 * JSJ AI V114 — Agent Verifier (Verification Agent)
 * Audits outputs, tool execution outcomes, citations, and hallucination risks.
 */

import { v114EventBus } from "./V114EventBus";

export type VerificationStatus = "VERIFIED" | "PARTIAL" | "FAILED" | "UNKNOWN";

export interface VerificationReport {
  status: VerificationStatus;
  confidenceScore: number; // 0.0 - 1.0
  passedChecks: string[];
  failedChecks: string[];
  hallucinationDetected: boolean;
  notes: string;
}

export class AgentVerifier {
  public static verifyAction(
    actionName: string,
    toolOutput: any,
    assistantReply: string
  ): VerificationReport {
    const passedChecks: string[] = [];
    const failedChecks: string[] = [];
    let hallucinationDetected = false;

    // Check 1: Tool Output Validation
    if (toolOutput !== undefined && toolOutput !== null) {
      passedChecks.push("Tool execution returned non-null output.");
    } else {
      failedChecks.push("Tool execution returned null or undefined output.");
    }

    // Check 2: Image claim verification
    const claimsMadeImage = /generated an image|created this image|image banayi|photo generated/i.test(assistantReply);
    if (claimsMadeImage) {
      const hasRealImageOutput = !!(toolOutput?.imageUrl || toolOutput?.image || (typeof toolOutput === "string" && toolOutput.startsWith("data:image/")));
      if (hasRealImageOutput) {
        passedChecks.push("Visual artifact exists and matches conversational claim.");
      } else {
        failedChecks.push("Assistant claimed image generation, but no verified image URL was produced.");
        hallucinationDetected = true;
      }
    }

    // Check 3: Research Citations Check
    const hasCitationsInText = /\[(http|\d+)\]/i.test(assistantReply) || /Source:/i.test(assistantReply);
    if (actionName.includes("research") || actionName.includes("search")) {
      if (hasCitationsInText) {
        passedChecks.push("Research report contains explicit citations/references.");
      } else {
        failedChecks.push("Research report did not include explicit reference links.");
      }
    }

    // Check 4: Code block validity
    const hasCodeBlock = assistantReply.includes("```");
    if (actionName.includes("code")) {
      if (hasCodeBlock) {
        passedChecks.push("Code agent provided structured markdown code block.");
      } else {
        failedChecks.push("Code action expected markdown code block but none found.");
      }
    }

    let status: VerificationStatus = "VERIFIED";
    if (hallucinationDetected) {
      status = "FAILED";
    } else if (failedChecks.length > 0 && passedChecks.length > 0) {
      status = "PARTIAL";
    } else if (failedChecks.length > 0 && passedChecks.length === 0) {
      status = "FAILED";
    }

    const confidenceScore = Math.max(0.1, (passedChecks.length / Math.max(1, passedChecks.length + failedChecks.length)));

    const report: VerificationReport = {
      status,
      confidenceScore: Math.round(confidenceScore * 100) / 100,
      passedChecks,
      failedChecks,
      hallucinationDetected,
      notes: hallucinationDetected
        ? "Potential hallucination flagged: claimed action unsupported by verified output."
        : `Verified ${passedChecks.length} assertions successfully.`
    };

    v114EventBus.publish({
      type: "VERIFICATION_COMPLETED",
      action: `Action "${actionName}" verification concluded: ${status}`,
      status: status === "VERIFIED" ? "SUCCESS" : status === "PARTIAL" ? "WARNING" : "ERROR",
      metadata: { ...report }
    });

    return report;
  }
}
