/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Battery & Thermal Guard
 * Prevents intensive autonomous device actions and long workflows under
 * battery depletion, thermal throttling, or critical storage pressure.
 */

import { BatteryHealthState, ThermalState, StoragePressureState } from "./types/reliability";

export interface GuardEvaluationResult {
  allowed: boolean;
  reason?: string;
  condition?: "LOW_BATTERY" | "CRITICAL_BATTERY" | "HIGH_TEMPERATURE" | "THERMAL_THROTTLING" | "LOW_STORAGE";
}

export class BatteryThermalGuard {
  private static instance: BatteryThermalGuard;

  private batteryLevel: number = 85;
  private isCharging: boolean = false;
  private temperatureCelsius: number = 32.5;
  private availableStorageMb: number = 4200;

  // Simulation flags for testing
  private mockBatteryOverride?: number;
  private mockThermalOverride?: ThermalState;
  private mockStorageOverride?: number;

  private constructor() {}

  public static getInstance(): BatteryThermalGuard {
    if (!BatteryThermalGuard.instance) {
      BatteryThermalGuard.instance = new BatteryThermalGuard();
    }
    return BatteryThermalGuard.instance;
  }

  public updateTelemetry(battery?: number, charging?: boolean, temp?: number, storageMb?: number): void {
    if (battery !== undefined) this.batteryLevel = battery;
    if (charging !== undefined) this.isCharging = charging;
    if (temp !== undefined) this.temperatureCelsius = temp;
    if (storageMb !== undefined) this.availableStorageMb = storageMb;
  }

  public getBatteryHealth(): BatteryHealthState {
    const level = this.mockBatteryOverride !== undefined ? this.mockBatteryOverride : this.batteryLevel;
    if (this.isCharging) return "CHARGING";
    if (level <= 5) return "CRITICAL_BATTERY";
    if (level <= 15) return "LOW_BATTERY";
    return "NORMAL";
  }

  public getThermalState(): ThermalState {
    if (this.mockThermalOverride) return this.mockThermalOverride;
    if (this.temperatureCelsius >= 48) return "THERMAL_THROTTLING";
    if (this.temperatureCelsius >= 42) return "HOT";
    if (this.temperatureCelsius >= 38) return "WARM";
    return "NORMAL";
  }

  public getStoragePressure(): StoragePressureState {
    const mb = this.mockStorageOverride !== undefined ? this.mockStorageOverride : this.availableStorageMb;
    if (mb <= 50) return "CRITICAL_STORAGE";
    if (mb <= 250) return "LOW_STORAGE";
    return "NORMAL";
  }

  /**
   * Evaluates whether an autonomous action or workflow is permitted under current device conditions
   */
  public evaluateSafety(isHeavyWorkflow: boolean = false): GuardEvaluationResult {
    const battery = this.getBatteryHealth();
    const thermal = this.getThermalState();
    const storage = this.getStoragePressure();

    if (battery === "CRITICAL_BATTERY") {
      return {
        allowed: false,
        condition: "CRITICAL_BATTERY",
        reason: "Device battery is critically low (≤5%). Hardware operations suspended to prevent abrupt shutdown."
      };
    }

    if (thermal === "THERMAL_THROTTLING") {
      return {
        allowed: false,
        condition: "THERMAL_THROTTLING",
        reason: "Device thermal throttling active (≥48°C). Actions halted to protect hardware integrity."
      };
    }

    if (thermal === "HOT" && isHeavyWorkflow) {
      return {
        allowed: false,
        condition: "HIGH_TEMPERATURE",
        reason: "Device temperature elevated (≥42°C). Multi-step autonomous pipeline paused until temperature normalizes."
      };
    }

    if (battery === "LOW_BATTERY" && isHeavyWorkflow && !this.isCharging) {
      return {
        allowed: false,
        condition: "LOW_BATTERY",
        reason: "Device battery is low (≤15%). Long-running autonomous workflows paused."
      };
    }

    if (storage === "CRITICAL_STORAGE") {
      return {
        allowed: false,
        condition: "LOW_STORAGE",
        reason: "Device storage critical (≤50MB). Cannot write temporary media or camera captures."
      };
    }

    return { allowed: true };
  }

  // Simulation controls for unit testing
  public setMockBattery(percent?: number): void {
    this.mockBatteryOverride = percent;
  }

  public setMockThermal(state?: ThermalState): void {
    this.mockThermalOverride = state;
  }

  public setMockStorage(mb?: number): void {
    this.mockStorageOverride = mb;
  }
}
