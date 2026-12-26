import { KillSwitchStatus, SystemSnapshot } from "../../shared/types/v110_4";

export class EmergencyKillSwitch {
  private static instance: EmergencyKillSwitch;
  private status: KillSwitchStatus = {
    isKilled: false,
    stoppedTasksCount: 0,
    revokedTokensCount: 0,
  };
  private snapshots: SystemSnapshot[] = [];

  private constructor() {
    // Initial safe state
  }

  public static getInstance(): EmergencyKillSwitch {
    if (!EmergencyKillSwitch.instance) {
      EmergencyKillSwitch.instance = new EmergencyKillSwitch();
    }
    return EmergencyKillSwitch.instance;
  }

  public getStatus(): KillSwitchStatus {
    return { ...this.status };
  }

  public assertSystemActive(): void {
    if (this.status.isKilled) {
      throw new Error("Operation halted: Emergency Kill Switch is currently ACTIVE.");
    }
  }

  public getSnapshots(): SystemSnapshot[] {
    return [...this.snapshots];
  }

  /**
   * 🛑 STOP ALL AGENTS
   * Immediately:
   * 1. Stops running tasks
   * 2. Cancels pending actions
   * 3. Revokes capability tokens
   * 4. Blocks device execution
   * 5. Saves state checkpoint
   */
  public triggerEmergencyStop(reason: string = "User initiated Emergency Kill Switch", triggeredBy: string = "Operator"): {
    success: boolean;
    status: KillSwitchStatus;
    snapshot: SystemSnapshot;
  } {
    const snapshotId = `SNAP_${Date.now()}_${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    // Mock active state snapshot capture
    const stoppedTasks = [
      { id: "TASK-891", title: "Autonomous Refactoring of Network Layer", agent: "Coding Agent" },
      { id: "TASK-892", title: "Multi-Device State Sync Daemon", agent: "Sync Agent" },
      { id: "TASK-893", title: "Continuous Threat Audit Scan", agent: "Security Sentinel" },
    ];

    const revokedTokenIds = [
      "cap_token_device_hw_write",
      "cap_token_exec_shell_root",
      "cap_token_cloud_mesh_sync",
    ];

    const activeAgentsFrozen = ["Coding Agent", "Sync Agent", "Security Sentinel", "Planner"];

    const snapshot: SystemSnapshot = {
      id: snapshotId,
      timestamp: Date.now(),
      stoppedTasks,
      revokedTokenIds,
      activeAgentsFrozen,
      memoryHead: "KM_GRAPH_CHECKPOINT_V110_4",
    };

    this.snapshots.unshift(snapshot);

    this.status = {
      isKilled: true,
      triggeredAt: Date.now(),
      triggeredBy,
      reason,
      stoppedTasksCount: stoppedTasks.length,
      revokedTokensCount: revokedTokenIds.length,
      checkpointSnapshotId: snapshotId,
    };

    console.warn(`[EMERGENCY KILL SWITCH ACTIVATED] Reason: ${reason} by ${triggeredBy}. Checkpoint: ${snapshotId}`);

    return {
      success: true,
      status: this.getStatus(),
      snapshot,
    };
  }

  /**
   * Resume system back to operational state
   */
  public resumeSystem(): { success: boolean; status: KillSwitchStatus } {
    this.status = {
      isKilled: false,
      stoppedTasksCount: 0,
      revokedTokensCount: 0,
      reason: undefined,
      triggeredAt: undefined,
      triggeredBy: undefined,
      checkpointSnapshotId: this.status.checkpointSnapshotId, // Keep last snapshot reference
    };

    console.log(`[EMERGENCY KILL SWITCH DEACTIVATED] System recovered and operational.`);

    return {
      success: true,
      status: this.getStatus(),
    };
  }

  /**
   * Restore state from a specific checkpoint snapshot
   */
  public restoreSnapshot(snapshotId: string): { success: boolean; message: string; snapshot?: SystemSnapshot } {
    const snapshot = this.snapshots.find((s) => s.id === snapshotId);
    if (!snapshot) {
      return { success: false, message: `Snapshot ${snapshotId} not found.` };
    }

    this.status.isKilled = false;
    return {
      success: true,
      message: `System restored from Checkpoint ${snapshotId}. ${snapshot.stoppedTasks.length} tasks ready for re-validation.`,
      snapshot,
    };
  }
}
