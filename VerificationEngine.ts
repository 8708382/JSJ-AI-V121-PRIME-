/**
 * JSJ AI V112 — Verification Engine
 * Verifies tool results, API responses, image buffers, hardware device outcomes, and calculations.
 * Returns VERIFIED, UNVERIFIED, or FAILED. Never fabricates verification states.
 */

import { VerificationResult, VerificationCheck, VerificationStatus } from "./types";
import { eventBusV112 } from "./EventBusV112";

export class VerificationEngine {
  private static instance: VerificationEngine;

  private constructor() {}

  public static getInstance(): VerificationEngine {
    if (!VerificationEngine.instance) {
      VerificationEngine.instance = new VerificationEngine();
    }
    return VerificationEngine.instance;
  }

  /**
   * Verifies an AI response, tool result, or media output
   */
  public verify(params: {
    type: "AI_TEXT" | "TOOL_RESULT" | "IMAGE_OUTPUT" | "DEVICE_ACTION" | "CALCULATION" | "TASK_COMPLETION";
    payload: any;
    expectedOutcome?: string;
  }): VerificationResult {
    eventBusV112.emit("VERIFICATION_STARTED", { type: params.type });

    const checks: VerificationCheck[] = [];
    let status: VerificationStatus = "VERIFIED";
    let reason = "All checks passed successfully.";

    switch (params.type) {
      case "IMAGE_OUTPUT": {
        const url = typeof params.payload === "string" ? params.payload : params.payload?.imageUrl || params.payload?.url;
        const hasUrl = Boolean(url && typeof url === "string");
        checks.push({
          name: "Image URL / Buffer Present",
          passed: hasUrl,
          details: hasUrl ? "Payload contains valid string reference." : "Missing image payload."
        });

        const isBase64OrHttp = Boolean(url && (url.startsWith("data:image/") || url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")));
        checks.push({
          name: "Valid Image Protocol",
          passed: isBase64OrHttp,
          details: isBase64OrHttp ? "Conforms to URI / Base64 specs." : "Malformed image URI."
        });

        if (!hasUrl || !isBase64OrHttp) {
          status = "FAILED";
          reason = "Image generation did not produce a valid image asset.";
        }
        break;
      }

      case "DEVICE_ACTION": {
        const actionStatus = params.payload?.status || params.payload?.actionResult?.status;
        const isSuccess = actionStatus === "SUCCESS";
        const isPermReq = actionStatus === "PERMISSION_REQUIRED";
        const isUnsupported = actionStatus === "UNSUPPORTED";

        checks.push({
          name: "Hardware Bridge Status",
          passed: isSuccess || isPermReq,
          details: `Reported status: ${actionStatus || "UNKNOWN"}`
        });

        if (isSuccess) {
          status = "VERIFIED";
          reason = "Device command verified executed on hardware bridge.";
        } else if (isPermReq) {
          status = "UNVERIFIED";
          reason = "Hardware action requires browser/system permission grant.";
        } else if (isUnsupported) {
          status = "FAILED";
          reason = "Requested hardware feature is not supported in current environment.";
        } else {
          status = "FAILED";
          reason = params.payload?.message || "Device operation returned error status.";
        }
        break;
      }

      case "CALCULATION": {
        const expression = params.payload?.expression;
        const result = params.payload?.result;
        try {
          // Reliable computation verification
          if (expression) {
            const sanitized = String(expression).replace(/[^0-9+\-*/().]/g, "");
            const evalResult = Function(`'use strict'; return (${sanitized})`)();
            const matches = Number(evalResult) === Number(result);
            checks.push({
              name: "Mathematical Equivalence Check",
              passed: matches,
              details: `Computed: ${evalResult}, Provided: ${result}`
            });
            if (!matches) {
              status = "FAILED";
              reason = `Math calculation check mismatch: expected ${evalResult}, got ${result}`;
            }
          } else {
            status = "UNVERIFIED";
            reason = "No verifiable mathematical expression provided.";
          }
        } catch (e: any) {
          status = "UNVERIFIED";
          reason = "Expression could not be safely verified computationally.";
        }
        break;
      }

      case "TOOL_RESULT": {
        const success = params.payload?.success !== false;
        const hasOutput = params.payload?.output !== null && params.payload?.output !== undefined;

        checks.push({
          name: "Tool Returned Successful Status",
          passed: success,
          details: success ? "Exit code clean." : (params.payload?.error || "Tool error recorded.")
        });
        checks.push({
          name: "Non-empty Payload",
          passed: hasOutput,
          details: hasOutput ? "Output payload received." : "Null output payload."
        });

        if (!success || !hasOutput) {
          status = "FAILED";
          reason = params.payload?.error || "Tool did not return a valid result.";
        }
        break;
      }

      case "TASK_COMPLETION": {
        const graph = params.payload;
        const allCompleted = graph?.steps?.every((s: any) => s.status === "completed" || s.status === "skipped");
        checks.push({
          name: "All Task DAG Steps Completed",
          passed: Boolean(allCompleted),
          details: allCompleted ? "100% of DAG steps reached terminal state." : "Incomplete steps remaining."
        });

        if (!allCompleted) {
          status = "UNVERIFIED";
          reason = "Task graph is still in progress or has pending steps.";
        }
        break;
      }

      case "AI_TEXT":
      default: {
        const text = typeof params.payload === "string" ? params.payload : params.payload?.reply || "";
        const isNonEmpty = text.trim().length > 0;
        const hasNoSecretLeak = !/sk-[a-zA-Z0-9_-]{20,}/.test(text) && !/AIza[0-9A-Za-z_-]{35}/.test(text);

        checks.push({
          name: "Non-empty Response",
          passed: isNonEmpty
        });
        checks.push({
          name: "Secret Masking Compliance",
          passed: hasNoSecretLeak,
          details: hasNoSecretLeak ? "No raw credentials leaked." : "Critical: detected potential credential pattern in output!"
        });

        if (!isNonEmpty) {
          status = "FAILED";
          reason = "Response payload is empty.";
        } else if (!hasNoSecretLeak) {
          status = "FAILED";
          reason = "Output blocked by secret protection filter.";
        }
        break;
      }
    }

    const verificationResult: VerificationResult = {
      status,
      checks,
      reason,
      confidence: status === "VERIFIED" ? 0.98 : status === "UNVERIFIED" ? 0.6 : 0.1,
      timestamp: new Date().toISOString()
    };

    eventBusV112.emit("VERIFICATION_COMPLETED", verificationResult);
    return verificationResult;
  }
}

export const verificationEngine = VerificationEngine.getInstance();
