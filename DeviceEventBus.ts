/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Event Bus
 * Event emitter and telemetry broadcaster integrated with core EventStream.
 */

import { EventStream } from "../core/EventStream";

export type V117EventType =
  | "DEVICE_INTENT_DETECTED"
  | "DEVICE_PLAN_CREATED"
  | "DEVICE_PERMISSION_REQUIRED"
  | "DEVICE_APPROVAL_REQUIRED"
  | "DEVICE_APPROVED"
  | "DEVICE_REJECTED"
  | "DEVICE_EXECUTION_STARTED"
  | "DEVICE_EXECUTION_COMPLETED"
  | "DEVICE_EXECUTION_FAILED"
  | "DEVICE_VERIFICATION_STARTED"
  | "DEVICE_VERIFICATION_COMPLETED"
  | "DEVICE_RECOVERY_STARTED"
  | "DEVICE_WORKFLOW_COMPLETED"
  | "DEVICE_BRIDGE_UNAVAILABLE";

export interface V117DeviceEvent {
  id: string;
  type: V117EventType;
  timestamp: string;
  payload: Record<string, any>;
}

type V117EventListener = (event: V117DeviceEvent) => void;

export class DeviceEventBus {
  private static instance: DeviceEventBus;
  private listeners: Set<V117EventListener> = new Set();
  private eventHistory: V117DeviceEvent[] = [];

  private constructor() {}

  public static getInstance(): DeviceEventBus {
    if (!DeviceEventBus.instance) {
      DeviceEventBus.instance = new DeviceEventBus();
    }
    return DeviceEventBus.instance;
  }

  public subscribe(listener: V117EventListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public emit(type: V117EventType, payload: Record<string, any>): V117DeviceEvent {
    const event: V117DeviceEvent = {
      id: "v117_evt_" + Math.random().toString(36).substring(2, 9),
      type,
      timestamp: new Date().toISOString(),
      payload
    };

    this.eventHistory.unshift(event);
    if (this.eventHistory.length > 200) {
      this.eventHistory.pop();
    }

    // Notify local subscribers
    this.listeners.forEach(listener => {
      try {
        listener(event);
      } catch (err) {
        console.error("[DeviceEventBus Listener Error]", err);
      }
    });

    // Pass through to core EventStream
    try {
      EventStream.getInstance().emit({
        type: type as any,
        payload
      });
    } catch {
      // Non-blocking
    }

    return event;
  }

  public getHistory(limit: number = 50): V117DeviceEvent[] {
    return this.eventHistory.slice(0, limit);
  }
}
