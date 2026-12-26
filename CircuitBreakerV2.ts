/**
 * JSJ AI V115 — Circuit Breaker V2
 * Provider-level fault isolation with automatic recovery cooldowns and trip prevention.
 */

import { v115EventBus } from "../V115EventBus";

export interface CircuitState {
  failureCount: number;
  lastFailureTimestamp: number;
  state: "CLOSED" | "OPEN" | "HALF_OPEN";
  successCountInHalfOpen: number;
}

export class CircuitBreakerV2 {
  private static circuits: Map<string, CircuitState> = new Map();
  private static readonly FAILURE_THRESHOLD = 3;
  private static readonly RESET_TIMEOUT_MS = 45000; // 45 seconds

  private static getOrCreate(provider: string): CircuitState {
    let state = this.circuits.get(provider);
    if (!state) {
      state = {
        failureCount: 0,
        lastFailureTimestamp: 0,
        state: "CLOSED",
        successCountInHalfOpen: 0
      };
      this.circuits.set(provider, state);
    }
    return state;
  }

  public static isAllowed(provider: string): boolean {
    const circuit = this.getOrCreate(provider);
    if (circuit.state === "CLOSED") return true;

    if (circuit.state === "OPEN") {
      const now = Date.now();
      if (now - circuit.lastFailureTimestamp > this.RESET_TIMEOUT_MS) {
        // Cooldown passed: attempt probe in HALF_OPEN
        circuit.state = "HALF_OPEN";
        circuit.successCountInHalfOpen = 0;
        return true;
      }
      return false;
    }

    // If HALF_OPEN, allow limited testing
    return true;
  }

  public static recordSuccess(provider: string) {
    const circuit = this.getOrCreate(provider);
    if (circuit.state === "HALF_OPEN") {
      circuit.successCountInHalfOpen += 1;
      if (circuit.successCountInHalfOpen >= 2) {
        circuit.state = "CLOSED";
        circuit.failureCount = 0;
        v115EventBus.publish({
          type: "MODEL_SELECTED",
          action: `Circuit breaker CLOSED for ${provider} after successful recovery probe.`,
          status: "SUCCESS",
          metadata: { provider }
        });
      }
    } else {
      circuit.failureCount = 0;
      circuit.state = "CLOSED";
    }
  }

  public static recordFailure(provider: string, errorMsg?: string) {
    const circuit = this.getOrCreate(provider);
    circuit.failureCount += 1;
    circuit.lastFailureTimestamp = Date.now();

    if (circuit.failureCount >= this.FAILURE_THRESHOLD || circuit.state === "HALF_OPEN") {
      circuit.state = "OPEN";
      v115EventBus.publish({
        type: "MODEL_FAILED",
        action: `Circuit breaker TRIPPED to OPEN for provider '${provider}'. Switching to failover fallback.`,
        status: "WARNING",
        metadata: { provider, failures: circuit.failureCount, error: errorMsg }
      });
    }
  }

  public static getCircuitStatus(provider: string): { state: string; failures: number } {
    const circuit = this.getOrCreate(provider);
    return { state: circuit.state, failures: circuit.failureCount };
  }
}
