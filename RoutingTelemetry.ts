/**
 * JSJ AI V115 — Routing Telemetry
 * Empirical telemetry logger for router classification times, model switchovers, and latency budgets.
 */

export interface RouteLog {
  id: string;
  timestamp: string;
  complexity: string;
  selectedProvider: string;
  selectedModel: string;
  decisionLatencyMs: number;
  circuitTripped: boolean;
}

export class RoutingTelemetry {
  private static logs: RouteLog[] = [];
  private static readonly MAX_LOGS = 50;

  public static record(entry: Omit<RouteLog, "id" | "timestamp">) {
    const log: RouteLog = {
      id: "rt_" + Date.now().toString(36),
      timestamp: new Date().toISOString(),
      ...entry
    };
    this.logs.unshift(log);
    if (this.logs.length > this.MAX_LOGS) {
      this.logs.pop();
    }
  }

  public static getAverageRoutingLatency(): number {
    if (this.logs.length === 0) return 1.5;
    const sum = this.logs.reduce((acc, l) => acc + l.decisionLatencyMs, 0);
    return Math.round((sum / this.logs.length) * 10) / 10;
  }

  public static getRecentLogs(count: number = 20): RouteLog[] {
    return this.logs.slice(0, count);
  }
}
