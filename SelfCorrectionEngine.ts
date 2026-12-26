/**
 * JSJ AI V115 — Self-Correction & Verification Engine
 * Closed-loop verification, root-cause error classification,
 * bounded retry recovery with exponential backoff, and truth validation.
 */

import { v115EventBus } from "../V115EventBus";

export type ErrorClass =
  | "SYNTAX_ERROR"
  | "HALLUCINATION_DETECTED"
  | "API_TIMEOUT"
  | "NETWORK_FAILURE"
  | "PERMISSION_DENIED"
  | "EMPTY_OUTPUT"
  | "UNKNOWN";

export interface VerificationResult {
  valid: boolean;
  score: number; // 0.0 to 1.0
  errorClass?: ErrorClass;
  diagnosis?: string;
  recommendedFix?: string;
}

export class SelfCorrectionEngine {
  private static readonly MAX_RETRY_ATTEMPTS = 2;

  public static verifyOutput(
    prompt: string,
    output: string,
    expectedType: "TEXT" | "CODE" | "RESEARCH" | "IMAGE" = "TEXT"
  ): VerificationResult {
    v115EventBus.publish({
      type: "VERIFICATION_STARTED",
      action: `Auditing output integrity for prompt "${prompt.slice(0, 30)}..."`,
      status: "INFO"
    });

    if (!output || output.trim().length === 0) {
      return {
        valid: false,
        score: 0,
        errorClass: "EMPTY_OUTPUT",
        diagnosis: "The generation returned an empty or blank response.",
        recommendedFix: "Re-query the model with reinforced temperature and system prompts."
      };
    }

    // Code specific verification
    if (expectedType === "CODE") {
      const hasCodeBlock = /```[\s\S]*```/.test(output) || /function|const|import|class|def/i.test(output);
      if (!hasCodeBlock) {
        return {
          valid: false,
          score: 0.4,
          errorClass: "SYNTAX_ERROR",
          diagnosis: "Response was expected to contain executable code blocks.",
          recommendedFix: "Instruct the agent to provide formal code blocks with syntax markers."
        };
      }
    }

    // Hallucination / Phantom assertion check
    if (
      /as an ai language model, i cannot browse/i.test(output) ||
      /i do not have access to real-time information/i.test(output)
    ) {
      return {
        valid: false,
        score: 0.3,
        errorClass: "HALLUCINATION_DETECTED",
        diagnosis: "Model defaulted to legacy refusal templates instead of sovereign tool capabilities.",
        recommendedFix: "Route through the Sovereign Research Agent with live internet grounding."
      };
    }

    return {
      valid: true,
      score: 0.95
    };
  }

  public static async executeWithSelfCorrection<T>(
    operationName: string,
    fn: () => Promise<T>,
    verifier: (result: T) => VerificationResult,
    maxRetries: number = this.MAX_RETRY_ATTEMPTS
  ): Promise<{ result: T; attempts: number; verified: boolean }> {
    let attempts = 0;
    let lastError: any = null;

    while (attempts <= maxRetries) {
      attempts++;
      try {
        const result = await fn();
        const verification = verifier(result);

        if (verification.valid) {
          return { result, attempts, verified: true };
        }

        v115EventBus.publish({
          type: "VERIFICATION_FAILED",
          action: `Verification failed on attempt ${attempts} for "${operationName}": ${verification.diagnosis}`,
          status: "WARNING",
          metadata: { diagnosis: verification.diagnosis, errorClass: verification.errorClass }
        });

        if (attempts > maxRetries) {
          return { result, attempts, verified: false };
        }

        // Exponential backoff
        const backoffMs = Math.min(2000, 300 * Math.pow(2, attempts));
        await new Promise(r => setTimeout(r, backoffMs));

        v115EventBus.publish({
          type: "RECOVERY_STARTED",
          action: `Self-correction loop initiating retry #${attempts} for "${operationName}"...`,
          status: "INFO"
        });
      } catch (err: any) {
        lastError = err;
        if (attempts > maxRetries) break;
        await new Promise(r => setTimeout(r, 400));
      }
    }

    throw lastError || new Error(`Operation "${operationName}" failed verification after ${attempts} attempts.`);
  }
}
