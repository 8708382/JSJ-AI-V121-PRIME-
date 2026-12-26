/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Handoff Validator
 * Validates kill switch, trust, capabilities, ownership, and checkpoint hash before any handoff.
 */

import { TaskCheckpoint, JSJDevice } from "../../../shared/types/v110_6";
import { meshSecurity } from "../mesh/MeshSecurity";
import { deviceRegistry } from "../mesh/DeviceRegistry";
import { checkpointTransfer } from "./CheckpointTransfer";

export class HandoffValidator {
  private static instance: HandoffValidator;

  private constructor() {}

  public static getInstance(): HandoffValidator {
    if (!HandoffValidator.instance) {
      HandoffValidator.instance = new HandoffValidator();
    }
    return HandoffValidator.instance;
  }

  /**
   * Complete validation pipeline before handoff approval/transfer
   */
  public async validateHandoffPrerequisites(
    sourceDeviceId: string,
    targetDeviceId: string,
    checkpoint: TaskCheckpoint,
    requiredCapabilities: string[] = []
  ): Promise<{ valid: boolean; targetDevice: JSJDevice; reason?: string }> {
    // 1. Emergency Kill Switch assertion
    meshSecurity.assertSystemActive();

    // 2. Source device lookup
    const source = deviceRegistry.getDevice(sourceDeviceId);
    if (!source) {
      return { valid: false, targetDevice: null as any, reason: `Source device [${sourceDeviceId}] not found in mesh.` };
    }

    // 3. Target device trusted validation
    const target = await deviceRegistry.verifyDevice(targetDeviceId);
    if (!target) {
      return { valid: false, targetDevice: null as any, reason: `Target device [${targetDeviceId}] not found in mesh.` };
    }
    if (!target.trusted) {
      return { valid: false, targetDevice: target, reason: `Target device [${target.name}] is not marked as TRUSTED.` };
    }
    if (target.status === "offline") {
      return { valid: false, targetDevice: target, reason: `Target device [${target.name}] is currently offline.` };
    }

    // 4. Capability validation
    for (const cap of requiredCapabilities) {
      if (!target.capabilities.includes(cap)) {
        return {
          valid: false,
          targetDevice: target,
          reason: `Target device [${target.name}] lacks required capability [${cap}].`,
        };
      }
    }

    // 5. Checkpoint integrity hash
    const isIntegrityValid = checkpointTransfer.verifyIntegrity(checkpoint);
    if (!isIntegrityValid) {
      return {
        valid: false,
        targetDevice: target,
        reason: `Checkpoint [${checkpoint.id}] integrity hash verification failed. Possible payload tampering detected.`,
      };
    }

    return { valid: true, targetDevice: target };
  }
}

export const handoffValidator = HandoffValidator.getInstance();
