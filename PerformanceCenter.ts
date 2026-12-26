export interface PerformanceMetricNode {
  category: string; // "Reasoning Latency", "Acoustic TTS Latency", "Vector Cosine Search Map", "Encryption Roundtrip"
  averageMs: number;
  benchmarkTargetMs: number;
  health: "excellent" | "stable" | "needs-rebalancing";
}

export class PerformanceCenter {
  private benchmarks: PerformanceMetricNode[] = [
    { category: "Reasoning Latency", averageMs: 1420, benchmarkTargetMs: 2000, health: "excellent" },
    { category: "Acoustic TTS Latency", averageMs: 240, benchmarkTargetMs: 400, health: "excellent" },
    { category: "Vector Cosine Search Map", averageMs: 8, benchmarkTargetMs: 15, health: "excellent" },
    { category: "Encryption Roundtrip", averageMs: 2, benchmarkTargetMs: 5, health: "excellent" }
  ];

  public getBenchmarks(): PerformanceMetricNode[] {
    return this.benchmarks;
  }
}
