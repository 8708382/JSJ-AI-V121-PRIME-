import { WorldState, WorldStateResolution } from "../../shared/types/v110_5";

export class WorldStateEngine {
  private static instance: WorldStateEngine;

  private state: WorldState = {
    lastUpdated: Date.now(),
    userContext: {
      userId: "usr_sovereign_01",
      name: "Sovereign Operator",
      activeProject: "JSJ AI V121 Sovereign Intelligence",
      currentMode: "Sovereign Copilot",
      preferredLanguage: "Hinglish",
    },
    activeTasks: [
      {
        id: "task-0842",
        title: "Optimize API Latency & Compress SQLite DB Cache",
        agent: "Optimizer",
        progress: 68,
        status: "pending",
        priority: "HIGH",
        lastActive: Date.now() - 1000 * 60 * 18,
      },
      {
        id: "task-0843",
        title: "Scan Local Sandbox Code for OWASP Compliance",
        agent: "SecurityAuditor",
        progress: 94,
        status: "running",
        priority: "CRITICAL",
        lastActive: Date.now() - 1000 * 45,
      },
      {
        id: "task-0839",
        title: "Generate Vector Embeddings for Project Documentation",
        agent: "KnowledgeIndexer",
        progress: 100,
        status: "pending",
        priority: "MEDIUM",
        lastActive: Date.now() - 1000 * 60 * 55,
      },
    ],
    deviceState: {
      batteryLevel: 86,
      isCharging: true,
      networkType: "5G",
      cpuUsage: 14,
      memoryUsageMb: 412,
      storageRemainingGb: 68.4,
      thermalState: "nominal",
    },
    installedSkills: [
      { id: "skill-code-reviewer", name: "Autonomous Code Reviewer", enabled: true, permissions: ["fs_read", "diff_eval"] },
      { id: "skill-email-writer", name: "Executive Email Synthesizer", enabled: true, permissions: ["draft_write"] },
      { id: "skill-android-spec", name: "Android Native Bridge", enabled: true, permissions: ["device_hardware"] },
    ],
    currentPermissions: {
      "camera": false,
      "microphone": true,
      "sandbox_fs": true,
      "network_live": true,
      "production_write": false, // protected by policy
    },
    pendingApprovals: [
      {
        id: "appr-101",
        title: "Apply In-Memory Cache Tier to Express Router",
        risk: "MEDIUM",
        initiator: "Optimizer Agent",
        createdAt: Date.now() - 1000 * 60 * 10,
      },
      {
        id: "appr-102",
        title: "Authorize Direct Native File Write to /dist Bundle",
        risk: "HIGH",
        initiator: "Testing Lab",
        createdAt: Date.now() - 1000 * 60 * 2,
      },
    ],
    openWorkflows: [
      { id: "wf-morning", name: "Daily Standup & Production Health Diagnostic", status: "idle" },
      { id: "wf-ci-cd", name: "Automated Regression Test & Safe Sandbox Deploy", status: "running" },
    ],
    systemHealth: {
      status: "healthy",
      uptimeSeconds: 78920,
      circuitBreakersTripped: 0,
    },
  };

  private constructor() {}

  public static getInstance(): WorldStateEngine {
    if (!WorldStateEngine.instance) {
      WorldStateEngine.instance = new WorldStateEngine();
    }
    return WorldStateEngine.instance;
  }

  public getWorldState(): WorldState {
    this.state.lastUpdated = Date.now();
    return { ...this.state };
  }

  public async getState(userId?: string): Promise<WorldState> {
    this.state.lastUpdated = Date.now();
    if (userId) {
      this.state.userContext.userId = userId;
    }
    return { ...this.state };
  }

  public updateDeviceState(partial: Partial<WorldState["deviceState"]>): WorldState {
    this.state.deviceState = { ...this.state.deviceState, ...partial };
    this.state.lastUpdated = Date.now();
    return { ...this.state };
  }

  public updateSystemHealth(partial: Partial<WorldState["systemHealth"]>): WorldState {
    this.state.systemHealth = { ...this.state.systemHealth, ...partial };
    this.state.lastUpdated = Date.now();
    return { ...this.state };
  }

  public resolveQuery(query: string): WorldStateResolution {
    const q = query.toLowerCase().trim();

    // Pattern 1: Resume pending task (e.g. "wahi pending task continue karo")
    if (q.includes("pending") || q.includes("continue") || q.includes("wahi") || q.includes("resume") || q.includes("aage badhao")) {
      const pendingTask = this.state.activeTasks.find((t) => t.status === "pending") || this.state.activeTasks[0];
      return {
        query,
        identifiedEntity: pendingTask.title,
        entityType: "task",
        confidence: 0.96,
        targetId: pendingTask.id,
        recommendedAction: `Resume execution of task ${pendingTask.id} (${pendingTask.title}) under ${pendingTask.agent} control.`,
        explanation: `World State Engine matched natural reference 'wahi pending task' to '${pendingTask.title}' (ID: ${pendingTask.id}) which is currently paused at ${pendingTask.progress}% progress.`,
      };
    }

    // Pattern 2: Pending approvals check
    if (q.includes("approval") || q.includes("permission") || q.includes("allow") || q.includes("approve")) {
      const approval = this.state.pendingApprovals[0];
      return {
        query,
        identifiedEntity: approval ? approval.title : "No Pending Approvals",
        entityType: "approval",
        confidence: 0.94,
        targetId: approval ? approval.id : "none",
        recommendedAction: approval ? `Review and confirm risk tier (${approval.risk}) for ${approval.title}` : "System approvals clean.",
        explanation: `World State detected ${this.state.pendingApprovals.length} approval gates awaiting human operator confirmation.`,
      };
    }

    // Pattern 3: Battery or device check
    if (q.includes("battery") || q.includes("device") || q.includes("ram") || q.includes("cpu") || q.includes("temperature")) {
      return {
        query,
        identifiedEntity: `Device Hardware: ${this.state.deviceState.batteryLevel}% Battery, CPU ${this.state.deviceState.cpuUsage}%`,
        entityType: "device",
        confidence: 0.98,
        targetId: "hardware-telemetry",
        recommendedAction: "Maintain standard operating frequency; device thermals are nominal.",
        explanation: `World State telemetry reports battery at ${this.state.deviceState.batteryLevel}% (${this.state.deviceState.isCharging ? "Charging" : "Discharging"}), RAM consumption at ${this.state.deviceState.memoryUsageMb}MB.`,
      };
    }

    // Default: Match top open workflow or running task
    const topTask = this.state.activeTasks[0];
    return {
      query,
      identifiedEntity: topTask.title,
      entityType: "task",
      confidence: 0.82,
      targetId: topTask.id,
      recommendedAction: `Inspect and verify state for active task ${topTask.id}.`,
      explanation: `Contextual fallback mapped inquiry to most recent active workload in sovereign session state.`,
    };
  }

  public completeTask(taskId: string): void {
    const task = this.state.activeTasks.find((t) => t.id === taskId);
    if (task) {
      task.status = "running";
      task.progress = 100;
    }
  }
}
