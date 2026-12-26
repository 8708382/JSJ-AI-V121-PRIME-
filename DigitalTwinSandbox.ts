import {
  DigitalTwinState,
  DigitalTwinSimulationResult,
  StateDiffItem,
} from "../../shared/types/v110_5";

export class DigitalTwinSandbox {
  private static instance: DigitalTwinSandbox;

  private twinState: DigitalTwinState = {
    syncedTimestamp: Date.now(),
    realSystemChecksum: "sha256-a9f82d1c7e6b04a9",
    twinSystemChecksum: "sha256-a9f82d1c7e6b04a9",
    isolatedDbActive: true,
    mockNetworkLatencyMs: 8,
  };

  private history: DigitalTwinSimulationResult[] = [
    {
      id: "dt-sim-301",
      timestamp: Date.now() - 1000 * 60 * 25,
      actionTitle: "Rotate Session Cryptographic Master Keys",
      sourceModule: "VaultManager",
      diffItems: [
        { key: "vault.activeKeyId", before: "key_v110_alpha", after: "key_v110_beta", impactLevel: "stateful" },
        { key: "vault.lastRotatedEpoch", before: 1714800000, after: Date.now(), impactLevel: "cosmetic" },
        { key: "tokens.activeSessionTokens", before: "valid", after: "re-signed with key_v110_beta", impactLevel: "stateful" },
      ],
      isSafe: true,
      unintendedSideEffects: [],
      decision: "APPROVED_FOR_EXECUTION",
      rollbackPlanHash: "rbk-98317eac-safe",
    },
    {
      id: "dt-sim-302",
      timestamp: Date.now() - 1000 * 60 * 6,
      actionTitle: "Batch Prune Stale Log Records & Compress DB",
      sourceModule: "MemoryOptimizer",
      diffItems: [
        { key: "db.table_logs_count", before: 14200, after: 1200, impactLevel: "destructive" },
        { key: "db.fileSizeBytes", before: 84900000, after: 14200000, impactLevel: "stateful" },
        { key: "db.freeSpaceReclaimedMb", before: 0, after: 70.7, impactLevel: "cosmetic" },
      ],
      isSafe: true,
      unintendedSideEffects: ["Log search beyond 30 days will require secondary cold archive fetch"],
      decision: "APPROVED_FOR_EXECUTION",
      rollbackPlanHash: "rbk-47120aef-archive",
    },
  ];

  private constructor() {}

  public static getInstance(): DigitalTwinSandbox {
    if (!DigitalTwinSandbox.instance) {
      DigitalTwinSandbox.instance = new DigitalTwinSandbox();
    }
    return DigitalTwinSandbox.instance;
  }

  public getTwinState(): DigitalTwinState {
    this.twinState.syncedTimestamp = Date.now();
    return { ...this.twinState };
  }

  public getHistory(): DigitalTwinSimulationResult[] {
    return [...this.history];
  }

  public simulateProposedAction(
    actionTitle: string,
    sourceModule: string,
    details?: any
  ): { sandboxId: string; isSafe: boolean; simulation: DigitalTwinSimulationResult } {
    const sim = this.simulateAction(actionTitle, sourceModule, [
      { key: "ui.rendering", before: "unmemoized", after: "memoized_lru", impactLevel: "stateful" },
      { key: "latency.ms", before: "180ms", after: "74ms", impactLevel: "cosmetic" }
    ]);
    return {
      sandboxId: sim.id,
      isSafe: sim.isSafe,
      simulation: sim
    };
  }

  public simulateAction(
    actionTitle: string,
    sourceModule: string,
    simulatedChanges: StateDiffItem[]
  ): DigitalTwinSimulationResult {
    const hasDestructive = simulatedChanges.some((item) => item.impactLevel === "destructive");
    const isSafe = !hasDestructive || simulatedChanges.length <= 5;

    const unintendedSideEffects: string[] = [];
    if (hasDestructive) {
      unintendedSideEffects.push("Irreversible record modification detected; state rollback required if interrupted.");
    }
    if (simulatedChanges.some((c) => c.key.includes("permission") || c.key.includes("auth"))) {
      unintendedSideEffects.push("Security permission baseline will be altered across active agent sessions.");
    }

    const decision = !isSafe
      ? "BLOCKED_POTENTIAL_HAZARD"
      : hasDestructive
      ? "REQUIRES_OVERRIDE"
      : "APPROVED_FOR_EXECUTION";

    const result: DigitalTwinSimulationResult = {
      id: `dt-sim-${Date.now()}`,
      timestamp: Date.now(),
      actionTitle,
      sourceModule,
      diffItems: simulatedChanges,
      isSafe,
      unintendedSideEffects,
      decision,
      rollbackPlanHash: `rbk-${Math.random().toString(36).substring(2, 10)}-snapshot`,
    };

    this.history.unshift(result);
    return result;
  }
}
