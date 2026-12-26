/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Failure Classification Engine
 * Categorizes device execution failures into deterministic failure classes.
 * Unknown failures safely default to UNKNOWN with automatic safe termination.
 */

import { FailureClassification } from "./types/reliability";

export class FailureClassificationEngine {
  private static instance: FailureClassificationEngine;

  private constructor() {}

  public static getInstance(): FailureClassificationEngine {
    if (!FailureClassificationEngine.instance) {
      FailureClassificationEngine.instance = new FailureClassificationEngine();
    }
    return FailureClassificationEngine.instance;
  }

  public classify(errorOrReason: any, context?: any): FailureClassification {
    const raw = String(errorOrReason?.message || errorOrReason?.reason || errorOrReason || "").toUpperCase();

    if (raw.includes("KILL SWITCH") || raw.includes("INJECTION") || raw.includes("APPROVAL_BYPASS") || raw.includes("UNAUTHORIZED")) {
      return "SECURITY";
    }

    if (raw.includes("REJECTED") || raw.includes("USER_CANCELLED") || raw.includes("CANCEL")) {
      return "USER_CANCELLED";
    }

    if (raw.includes("PERMISSION") || raw.includes("DENIED") || raw.includes("SECURITY_EXCEPTION")) {
      return "PERMISSION";
    }

    if (raw.includes("TIMEOUT") || raw.includes("TIMED OUT") || raw.includes("EXCEEDED")) {
      return "TIMEOUT";
    }

    if (raw.includes("BRIDGE_UNAVAILABLE") || raw.includes("DISCONNECTED") || raw.includes("BRIDGE") || raw.includes("JSINTERFACE")) {
      return "BRIDGE";
    }

    if (raw.includes("NETWORK") || raw.includes("OFFLINE") || raw.includes("FETCH_FAILED") || raw.includes("ECONNREFUSED")) {
      return "NETWORK";
    }

    if (raw.includes("PACKAGE") || raw.includes("APP_NOT_FOUND") || raw.includes("ACTIVITY_NOT_FOUND")) {
      return "APPLICATION";
    }

    if (raw.includes("HARDWARE") || raw.includes("SENSOR") || raw.includes("TORCH_HARDWARE_MISSING") || raw.includes("CAMERA_SENSOR_ERROR")) {
      return "HARDWARE";
    }

    if (raw.includes("BUSY") || raw.includes("TEMPORARY") || raw.includes("RETRYABLE") || raw.includes("TRANSIENT")) {
      return "TRANSIENT";
    }

    return "UNKNOWN";
  }

  public isRetryable(failureClass: FailureClassification, riskLevel: string): boolean {
    if (riskLevel === "HIGH" || riskLevel === "CRITICAL") {
      return false;
    }
    if (failureClass === "SECURITY" || failureClass === "USER_CANCELLED" || failureClass === "HARDWARE") {
      return false;
    }
    return failureClass === "TRANSIENT" || failureClass === "TIMEOUT" || failureClass === "BRIDGE";
  }
}
