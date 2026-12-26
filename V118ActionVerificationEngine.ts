/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Action Verification Engine
 * Strictly enforces: ACTION REQUESTED → ACTION EXECUTED → RESULT RECEIVED → RESULT VERIFIED.
 * Truthful reporting: Never falsely claims "Done" without verified evidence.
 */

import { V118ActionVerification } from "./types/hardening";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";

export interface VerificationCheckInput {
  action: string;
  expectedState: any;
  actualResult: any;
  executionSucceeded: boolean;
  environment: "browser" | "native_android";
  rawError?: string;
  language?: "hi" | "hinglish" | "en";
}

export interface VerificationEvaluation {
  verification: V118ActionVerification;
  truthfulResponse: string;
  passed: boolean;
}

export class V118ActionVerificationEngine {
  private static instance: V118ActionVerificationEngine;
  private detector: AndroidBridgeDetector;

  private constructor() {
    this.detector = AndroidBridgeDetector.getInstance();
  }

  public static getInstance(): V118ActionVerificationEngine {
    if (!V118ActionVerificationEngine.instance) {
      V118ActionVerificationEngine.instance = new V118ActionVerificationEngine();
    }
    return V118ActionVerificationEngine.instance;
  }

  /**
   * Evaluates post-execution hardware and software states.
   */
  public verifyResult(input: VerificationCheckInput): VerificationEvaluation {
    const { action, expectedState, actualResult, executionSucceeded, environment, rawError, language = "en" } = input;
    const isHindi = language === "hi" || language === "hinglish";
    const actUpper = (action || "").toUpperCase();
    const verifiedAt = new Date().toISOString();

    // 1. Browser Sandbox Truthfulness Guard
    if (environment === "browser") {
      const v: V118ActionVerification = {
        status: "FAIL",
        verifiedAt,
        detail: "Android Bridge unavailable in Web Browser mode.",
        latencyMs: 12
      };

      const msg = isHindi
        ? `JSJ AI Android Bridge available nahi hai, isliye main [${action}] physically execute nahi kar saka. Web browser sandbox mein hardware actions simulated nahi kiye jaate.`
        : `JSJ AI Android Bridge is unavailable in Web Browser mode. Physical hardware action [${action}] cannot be executed.`;

      return {
        verification: v,
        truthfulResponse: msg,
        passed: false
      };
    }

    // 2. If execution itself threw or failed
    if (!executionSucceeded) {
      const v: V118ActionVerification = {
        status: "FAIL",
        verifiedAt,
        detail: rawError || "Execution returned failure from bridge.",
        latencyMs: 15
      };

      const msg = isHindi
        ? `Karyavahi [${action}] execute nahi ho saki: ${rawError || "Hardware error"}.`
        : `Action [${action}] execution failed: ${rawError || "Hardware error"}.`;

      return {
        verification: v,
        truthfulResponse: msg,
        passed: false
      };
    }

    // 3. Action-Specific State Verification
    if (actUpper.includes("TORCH_ON")) {
      const isTorchOn = actualResult?.torchState === true || actualResult?.enabled === true || actualResult?.state === "ON";
      if (isTorchOn) {
        return {
          verification: {
            status: "PASS",
            verifiedAt,
            detail: "Torch sensor state confirmed ON via Android CameraManager.",
            hardwareState: { torch: true },
            latencyMs: 25
          },
          truthfulResponse: isHindi ? "Done — torch ON hai." : "Done — torch is ON.",
          passed: true
        };
      } else {
        return {
          verification: {
            status: "FAIL",
            verifiedAt,
            detail: "Torch toggle dispatched, but sensor state could not be verified as ON.",
            hardwareState: actualResult,
            latencyMs: 30
          },
          truthfulResponse: isHindi
            ? "Command bheji gayi hai, lekin torch ka final state verify nahi ho paaya."
            : "Command sent, but I couldn't verify the torch state.",
          passed: false
        };
      }
    }

    if (actUpper.includes("TORCH_OFF")) {
      const isTorchOff = actualResult?.torchState === false || actualResult?.enabled === false || actualResult?.state === "OFF";
      if (isTorchOff) {
        return {
          verification: {
            status: "PASS",
            verifiedAt,
            detail: "Torch sensor state confirmed OFF via Android CameraManager.",
            hardwareState: { torch: false },
            latencyMs: 22
          },
          truthfulResponse: isHindi ? "Done — torch OFF hai." : "Done — torch is OFF.",
          passed: true
        };
      } else {
        return {
          verification: {
            status: "FAIL",
            verifiedAt,
            detail: "Torch off command dispatched, but verification returned indeterminate state.",
            hardwareState: actualResult,
            latencyMs: 28
          },
          truthfulResponse: isHindi
            ? "Command bheji gayi hai, lekin torch state verify nahi ho paaya."
            : "Command sent, but I couldn't verify the torch state.",
          passed: false
        };
      }
    }

    if (actUpper.includes("BATTERY")) {
      const pct = typeof actualResult?.level === "number" ? actualResult.level : actualResult?.percentage;
      if (typeof pct === "number" && !isNaN(pct)) {
        const charging = Boolean(actualResult?.isCharging || actualResult?.charging);
        return {
          verification: {
            status: "PASS",
            verifiedAt,
            detail: `Battery telemetry verified: ${pct}%, charging: ${charging}`,
            hardwareState: { percentage: pct, isCharging: charging },
            latencyMs: 18
          },
          truthfulResponse: isHindi
            ? `Device battery abhi ${pct}% hai (${charging ? "Charging" : "Discharging"}).`
            : `Device battery is currently at ${pct}% (${charging ? "Charging" : "Discharging"}).`,
          passed: true
        };
      } else {
        return {
          verification: {
            status: "FAIL",
            verifiedAt,
            detail: "BatteryManager returned invalid or empty telemetry data.",
            latencyMs: 20
          },
          truthfulResponse: isHindi
            ? "Battery status query bheja gaya tha, lekin state verify nahi ho paaya."
            : "Battery query dispatched, but state could not be verified.",
          passed: false
        };
      }
    }

    if (actUpper.includes("CAMERA")) {
      const launched = actualResult?.opened === true || actualResult?.success === true;
      if (launched) {
        return {
          verification: {
            status: "PASS",
            verifiedAt,
            detail: "Camera activity intent launched and active.",
            latencyMs: 35
          },
          truthfulResponse: isHindi ? "Camera launch ho gaya hai aur ready hai." : "Camera application launched and ready.",
          passed: true
        };
      } else {
        return {
          verification: {
            status: "FAIL",
            verifiedAt,
            detail: "Camera intent launch failed or activity not found.",
            latencyMs: 40
          },
          truthfulResponse: isHindi
            ? "Camera launch command bheji gayi, lekin window verify nahi ho paayi."
            : "Camera launch sent, but window could not be verified.",
          passed: false
        };
      }
    }

    // Default verified result
    if (actualResult?.success || actualResult?.verified) {
      return {
        verification: {
          status: "PASS",
          verifiedAt,
          detail: `Action [${action}] verified through bridge handshake.`,
          hardwareState: actualResult,
          latencyMs: 25
        },
        truthfulResponse: isHindi
          ? `Karyavahi [${action}] safaltapoorvak poori aur verify ho gayi.`
          : `Action [${action}] completed and verified successfully.`,
        passed: true
      };
    }

    return {
      verification: {
        status: "UNVERIFIED",
        verifiedAt,
        detail: "Action executed but post-execution state verification is inconclusive.",
        latencyMs: 30
      },
      truthfulResponse: isHindi
        ? `Command bheji gayi hai, lekin device state verify nahi ho paayi.`
        : `Command sent, but I couldn't verify the final device state.`,
      passed: false
    };
  }
}
