/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Execution Policy
 * Enforces sovereign privacy rules, sensitive workload containment, and authorization checks.
 */

export class ExecutionPolicy {
  private static instance: ExecutionPolicy;

  private constructor() {}

  public static getInstance(): ExecutionPolicy {
    if (!ExecutionPolicy.instance) {
      ExecutionPolicy.instance = new ExecutionPolicy();
    }
    return ExecutionPolicy.instance;
  }

  /**
   * Asserts whether a task contains sensitive data that must remain local
   */
  public isConfidentialWorkload(taskPayload: any): boolean {
    const str = JSON.stringify(taskPayload).toLowerCase();
    return (
      str.includes("private_key") ||
      str.includes("password") ||
      str.includes("secret") ||
      str.includes("biometric") ||
      str.includes("financial_statement")
    );
  }

  /**
   * Checks if target is allowed for the given task
   */
  public isRoutePermitted(route: string, taskPayload: any, isTrustedDevice: boolean): { permitted: boolean; reason?: string } {
    if (this.isConfidentialWorkload(taskPayload)) {
      if (route === "cloud") {
        return {
          permitted: false,
          reason: "Policy Violation: Confidential workload must never be routed to external cloud unencrypted.",
        };
      }
      if (!isTrustedDevice) {
        return {
          permitted: false,
          reason: "Policy Violation: Confidential workload cannot be dispatched to an untrusted peer device.",
        };
      }
    }
    return { permitted: true };
  }
}

export const executionPolicy = ExecutionPolicy.getInstance();
