/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Mesh Security Layer
 * Enforces:
 * 1. Emergency Kill Switch assertion
 * 2. Trusted-device security checks
 * 3. Short-lived session tokens
 * 4. Scoped capability tokens
 * 5. Replay protection
 */

import crypto from "crypto";
import { EmergencyKillSwitch } from "../../v110_4/EmergencyKillSwitch";
import { JSJDevice, MeshSessionToken } from "../../../shared/types/v110_6";

export class MeshSecurity {
  private static instance: MeshSecurity;
  private sessionTokens: Map<string, MeshSessionToken> = new Map();
  private processedNonces: Set<string> = new Set();

  private constructor() {}

  public static getInstance(): MeshSecurity {
    if (!MeshSecurity.instance) {
      MeshSecurity.instance = new MeshSecurity();
    }
    return MeshSecurity.instance;
  }

  /**
   * Asserts system active under Emergency Kill Switch
   */
  public assertSystemActive(): void {
    EmergencyKillSwitch.getInstance().assertSystemActive();
  }

  /**
   * Validates device is trusted for sensitive operations
   */
  public assertDeviceTrusted(device: JSJDevice): void {
    this.assertSystemActive();
    if (!device.trusted) {
      throw new Error(`Security Violation: Device [${device.id} (${device.name})] is UNTRUSTED. Access to checkpoints, private memory, and scoped capabilities is strictly blocked.`);
    }
  }

  /**
   * Generates short-lived session token (1 hour TTL)
   */
  public createSessionToken(deviceId: string, userId: string, scopes: string[] = ["mesh:sync", "task:read"]): MeshSessionToken {
    this.assertSystemActive();
    const tokenStr = "mst_" + crypto.randomBytes(24).toString("hex");
    const now = Date.now();
    const sessionToken: MeshSessionToken = {
      token: tokenStr,
      deviceId,
      userId,
      createdAt: now,
      expiresAt: now + 60 * 60 * 1000, // 1 hour
      scopes,
    };
    this.sessionTokens.set(tokenStr, sessionToken);
    return sessionToken;
  }

  /**
   * Validates session token
   */
  public validateSessionToken(token: string): MeshSessionToken {
    this.assertSystemActive();
    const session = this.sessionTokens.get(token);
    if (!session) {
      throw new Error("Invalid or revoked session token.");
    }
    if (Date.now() > session.expiresAt) {
      this.sessionTokens.delete(token);
      throw new Error("Session token expired. Re-authentication required.");
    }
    return session;
  }

  /**
   * Replay protection validation
   */
  public verifyNonce(nonce: string, timestamp: number): boolean {
    const ageMs = Date.now() - timestamp;
    if (Math.abs(ageMs) > 5 * 60 * 1000) {
      throw new Error("Payload timestamp exceeds 5-minute replay window.");
    }
    if (this.processedNonces.has(nonce)) {
      throw new Error("Replay attack detected: Nonce has already been consumed.");
    }
    this.processedNonces.add(nonce);
    if (this.processedNonces.size > 10000) {
      // Clear half to prevent memory leaks
      const arr = Array.from(this.processedNonces);
      arr.slice(0, 5000).forEach((n) => this.processedNonces.delete(n));
    }
    return true;
  }

  /**
   * Cryptographic hash calculation (SHA-256)
   */
  public hashPayload(data: any): string {
    const str = typeof data === "string" ? data : JSON.stringify(data);
    return crypto.createHash("sha256").update(str).digest("hex");
  }
}

export const meshSecurity = MeshSecurity.getInstance();
