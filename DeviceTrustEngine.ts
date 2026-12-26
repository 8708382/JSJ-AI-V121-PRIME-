/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Device Trust Engine
 * Manages device authorization, trust verification, and privilege revocation.
 */

import { JSJDevice } from "../../../shared/types/v110_6";
import { EventIntelligenceBus } from "../../v110_5/EventIntelligenceBus";
import { SovereignAuditTimeline } from "../../v110_5/SovereignAuditTimeline";
import { meshSecurity } from "./MeshSecurity";

export class DeviceTrustEngine {
  private static instance: DeviceTrustEngine;

  private constructor() {}

  public static getInstance(): DeviceTrustEngine {
    if (!DeviceTrustEngine.instance) {
      DeviceTrustEngine.instance = new DeviceTrustEngine();
    }
    return DeviceTrustEngine.instance;
  }

  /**
   * Evaluates trust status and throws if device is not trusted
   */
  public verifyDevice(device: JSJDevice): JSJDevice {
    meshSecurity.assertDeviceTrusted(device);
    return device;
  }

  /**
   * Promotes device to trusted status after operator authorization
   */
  public approveTrust(device: JSJDevice, operatorId: string): JSJDevice {
    meshSecurity.assertSystemActive();
    device.trusted = true;

    EventIntelligenceBus.getInstance().publish(
      "device.trusted",
      "DeviceTrustEngine",
      { deviceId: device.id, type: device.type, name: device.name, approvedBy: operatorId }
    );

    SovereignAuditTimeline.getInstance().recordEvent({
      initiator: operatorId,
      agent: "DeviceTrustEngine",
      actionSummary: `Granted sovereign trust to device [${device.name}] (${device.id})`,
      permissionState: "TRUST_AUTHORIZED",
      beforeStateHash: "untrusted",
      afterStateHash: "trusted",
      resultStatus: "SUCCESS",
    });

    return device;
  }

  /**
   * Revokes device trust immediately
   */
  public revokeTrust(device: JSJDevice, operatorId: string, reason: string): JSJDevice {
    meshSecurity.assertSystemActive();
    device.trusted = false;

    EventIntelligenceBus.getInstance().publish(
      "device.revoked",
      "DeviceTrustEngine",
      { deviceId: device.id, name: device.name, revokedBy: operatorId, reason }
    );

    SovereignAuditTimeline.getInstance().recordEvent({
      initiator: operatorId,
      agent: "DeviceTrustEngine",
      actionSummary: `Revoked sovereign trust for device [${device.name}] (${device.id}). Reason: ${reason}`,
      permissionState: "TRUST_REVOKED",
      beforeStateHash: "trusted",
      afterStateHash: "untrusted",
      resultStatus: "SUCCESS",
    });

    return device;
  }
}

export const deviceTrustEngine = DeviceTrustEngine.getInstance();
