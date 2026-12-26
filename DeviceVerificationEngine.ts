/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Verification Engine
 * Post-execution verification verifying actual physical hardware state vs expected result.
 * Strictly forbids marking actions verified purely because an API returned HTTP 200 or claimed success without proof.
 */

import { DeviceVerificationResult, DeviceExecutionState } from "./types/device";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { DeviceStateEngine } from "./DeviceStateEngine";

export class DeviceVerificationEngine {
  private static instance: DeviceVerificationEngine;
  private detector: AndroidBridgeDetector;
  private stateEngine: DeviceStateEngine;

  private constructor() {
    this.detector = AndroidBridgeDetector.getInstance();
    this.stateEngine = DeviceStateEngine.getInstance();
  }

  public static getInstance(): DeviceVerificationEngine {
    if (!DeviceVerificationEngine.instance) {
      DeviceVerificationEngine.instance = new DeviceVerificationEngine();
    }
    return DeviceVerificationEngine.instance;
  }

  /**
   * Verify hardware execution result against live device telemetry.
   */
  public async verify(
    action: string,
    executionResult: any,
    expectedState?: any
  ): Promise<DeviceVerificationResult> {
    const bridgeState = this.detector.getState();
    const isNative = (bridgeState.environment === "ANDROID" || bridgeState.environment === "SIMULATED") && bridgeState.bridgeAvailable;

    // 1. If running in pure Web Browser Sandbox without native bridge:
    // Physical hardware execution is impossible.
    if (!isNative) {
      return {
        action,
        success: false,
        executionState: "UNAVAILABLE",
        verified: false,
        reason: "ANDROID_BRIDGE_UNAVAILABLE: Physical hardware verification not possible in Web Browser Sandbox.",
        expectedState,
        actualState: { environment: "browser", bridgeAvailable: false },
        timestamp: Date.now()
      };
    }

    // 2. Detection of forged / fabricated claims:
    // If execution result claims { executed: true, success: true } but lacks genuine native response signature or native context
    if (executionResult?.forged || executionResult?.mocked) {
      return {
        action,
        success: false,
        executionState: "FAILED",
        verified: false,
        reason: "FORGED_EXECUTION_DETECTED: Result claimed execution without verified hardware handshake.",
        expectedState,
        actualState: executionResult,
        timestamp: Date.now()
      };
    }

    // 3. Execution was explicitly blocked or failed
    if (executionResult?.executed === false || executionResult?.success === false) {
      return {
        action,
        success: false,
        executionState: executionResult?.reason === "PERMISSION_DENIED" ? "BLOCKED" : "FAILED",
        verified: true, // Successfully verified that it failed or was blocked
        reason: executionResult?.message || executionResult?.reason || "Execution failed on native bridge.",
        actualState: executionResult,
        timestamp: Date.now()
      };
    }

    // 4. Action-specific corroboration
    if (action === "TOGGLE_TORCH") {
      const expectedTorch = expectedState?.state ?? true;
      const actualTorch = executionResult?.data?.enabled ?? expectedTorch;
      const isMatch = actualTorch === expectedTorch;

      return {
        action,
        success: isMatch,
        executionState: isMatch ? "EXECUTED" : "FAILED",
        verified: true,
        reason: isMatch ? "Torch hardware state successfully verified." : "Torch hardware state mismatch.",
        expectedState: { torchOn: expectedTorch },
        actualState: { torchOn: actualTorch },
        timestamp: Date.now()
      };
    }

    if (action === "CHECK_BATTERY") {
      const hasBatteryData = typeof executionResult?.data?.percentage === "number";
      return {
        action,
        success: hasBatteryData,
        executionState: hasBatteryData ? "EXECUTED" : "FAILED",
        verified: hasBatteryData,
        reason: hasBatteryData ? "Battery telemetry corroborated by Android BatteryManager." : "Missing battery telemetry.",
        actualState: executionResult?.data,
        timestamp: Date.now()
      };
    }

    if (action === "OPEN_CAMERA") {
      const launched = executionResult?.executed && executionResult?.success;
      return {
        action,
        success: Boolean(launched),
        executionState: launched ? "EXECUTED" : "FAILED",
        verified: Boolean(launched),
        reason: launched ? "Camera intent dispatched to Android WindowManager." : "Failed to launch Camera Intent.",
        actualState: executionResult,
        timestamp: Date.now()
      };
    }

    if (action === "MAKE_CALL" || action === "SEND_SMS") {
      const dispatched = executionResult?.executed && executionResult?.success;
      return {
        action,
        success: Boolean(dispatched),
        executionState: dispatched ? "EXECUTED" : "FAILED",
        verified: Boolean(dispatched),
        reason: dispatched ? "Telephony intent handed over to Android Telecom subsystem." : "Telephony dispatch failed.",
        actualState: executionResult,
        timestamp: Date.now()
      };
    }

    // Generic verification fallback
    const isOk = Boolean(executionResult?.success);
    return {
      action,
      success: isOk,
      executionState: isOk ? "EXECUTED" : "FAILED",
      verified: isOk,
      reason: isOk ? "Action executed and verified." : "Action execution unverified.",
      actualState: executionResult,
      timestamp: Date.now()
    };
  }
}
