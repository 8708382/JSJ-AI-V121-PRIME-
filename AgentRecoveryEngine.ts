/**
 * JSJ AI V114 — Agent Recovery Engine
 * Detects failures, classifies root causes, executes retry policies with backoff,
 * and replans safely without infinite loops.
 */

import { TaskGraphV3Node } from "./types";
import { v114EventBus } from "./V114EventBus";

export type FailureClass = "TIMEOUT" | "RATE_LIMIT" | "PROVIDER_ERROR" | "PERMISSION_DENIED" | "SYNTAX_ERROR" | "UNKNOWN";

export interface RecoveryPlan {
  action: "RETRY_SAME" | "SWITCH_PROVIDER" | "DEGRADE_GRACEFULLY" | "ABORT";
  backoffMs: number;
  explanation: string;
}

export class AgentRecoveryEngine {
  private static MAX_TOTAL_RETRIES = 3;

  public static classifyError(errorMsg: string): FailureClass {
    const err = errorMsg.toLowerCase();
    if (err.includes("timeout") || err.includes("etimedout") || err.includes("timed out")) {
      return "TIMEOUT";
    }
    if (err.includes("429") || err.includes("quota") || err.includes("rate limit")) {
      return "RATE_LIMIT";
    }
    if (err.includes("500") || err.includes("503") || err.includes("bad gateway") || err.includes("overloaded")) {
      return "PROVIDER_ERROR";
    }
    if (err.includes("permission") || err.includes("denied") || err.includes("forbidden") || err.includes("unauthorized")) {
      return "PERMISSION_DENIED";
    }
    if (err.includes("syntax") || err.includes("unexpected token") || err.includes("parse error")) {
      return "SYNTAX_ERROR";
    }
    return "UNKNOWN";
  }

  public static formulateRecovery(node: TaskGraphV3Node, errorMsg: string): RecoveryPlan {
    const failureClass = this.classifyError(errorMsg);

    if (failureClass === "PERMISSION_DENIED") {
      return {
        action: "ABORT",
        backoffMs: 0,
        explanation: "Security permission denied; requires explicit user approval."
      };
    }

    if (node.retryCount >= Math.min(node.maxRetries, this.MAX_TOTAL_RETRIES)) {
      return {
        action: "DEGRADE_GRACEFULLY",
        backoffMs: 0,
        explanation: `Exhausted ${node.retryCount} retries. Switching to resilient local baseline.`
      };
    }

    if (failureClass === "RATE_LIMIT" || failureClass === "PROVIDER_ERROR") {
      const backoff = Math.pow(2, node.retryCount) * 1000;
      return {
        action: "SWITCH_PROVIDER",
        backoffMs: backoff,
        explanation: `Provider failed (${failureClass}). Switching to secondary provider after ${backoff}ms.`
      };
    }

    if (failureClass === "TIMEOUT") {
      return {
        action: "RETRY_SAME",
        backoffMs: 1500,
        explanation: "Operation timed out. Retrying with heightened priority."
      };
    }

    return {
      action: "RETRY_SAME",
      backoffMs: 1000,
      explanation: `Attempting retry ${node.retryCount + 1}/${node.maxRetries}.`
    };
  }
}
