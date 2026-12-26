/**
 * JSJ AI V115 — Provider Health Manager
 * Real-time availability tracking across Gemini, OpenAI, Claude, DeepSeek, and Offline Sovereign Core.
 */

import { CircuitBreakerV2 } from "./CircuitBreakerV2";

export interface ProviderHealth {
  name: string;
  key: string;
  isAvailable: boolean;
  circuitState: string;
  avgLatencyMs: number;
  lastTested: string;
}

export class ProviderHealthManager {
  private static healthMap: Map<string, { avgLatency: number; lastChecked: string }> = new Map([
    ["gemini", { avgLatency: 280, lastChecked: new Date().toISOString() }],
    ["openai", { avgLatency: 420, lastChecked: new Date().toISOString() }],
    ["claude", { avgLatency: 510, lastChecked: new Date().toISOString() }],
    ["deepseek", { avgLatency: 480, lastChecked: new Date().toISOString() }],
    ["offline", { avgLatency: 5, lastChecked: new Date().toISOString() }]
  ]);

  public static isProviderAvailable(provider: string): boolean {
    if (provider === "offline") return true;
    return CircuitBreakerV2.isAllowed(provider);
  }

  public static recordLatency(provider: string, latencyMs: number) {
    const current = this.healthMap.get(provider) || { avgLatency: latencyMs, lastChecked: new Date().toISOString() };
    const smoothed = Math.round((current.avgLatency * 0.8) + (latencyMs * 0.2));
    this.healthMap.set(provider, { avgLatency: smoothed, lastChecked: new Date().toISOString() });
  }

  public static getAllProviderHealth(): ProviderHealth[] {
    const providers = ["gemini", "openai", "claude", "deepseek", "offline"];
    return providers.map(p => {
      const circuit = CircuitBreakerV2.getCircuitStatus(p);
      const data = this.healthMap.get(p);
      return {
        name: p.toUpperCase(),
        key: p,
        isAvailable: p === "offline" ? true : circuit.state !== "OPEN",
        circuitState: circuit.state,
        avgLatencyMs: data?.avgLatency || 100,
        lastTested: data?.lastChecked || new Date().toISOString()
      };
    });
  }
}
