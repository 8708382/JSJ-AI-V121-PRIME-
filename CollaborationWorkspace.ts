import { CollaborationProject, CollaborationAgent } from "../../shared/types/v110_4";

export class CollaborationWorkspace {
  private static instance: CollaborationWorkspace;
  private project: CollaborationProject;

  private constructor() {
    this.project = {
      id: "PROJ_COL_001",
      title: "Automated Android Battery Life Optimizer",
      status: "coding",
      agents: [
        {
          id: "ag_planner",
          role: "Planner",
          name: "Architect Prime",
          currentFocus: "Orchestrated DAG breakdown into 4 sub-modules",
          status: "done",
          avatar: "📐",
        },
        {
          id: "ag_researcher",
          role: "Research Agent",
          name: "Deep Scout",
          currentFocus: "Analyzed Android Doze mode APIs & WakeLock restrictions",
          status: "done",
          avatar: "🔍",
        },
        {
          id: "ag_coder",
          role: "Coding Agent",
          name: "Syntax Weaver",
          currentFocus: "Implementing BatteryGovernor.kt with coroutine dispatchers",
          status: "working",
          avatar: "⚡",
        },
        {
          id: "ag_reviewer",
          role: "Reviewer",
          name: "Sentinel Guard",
          currentFocus: "Waiting for pull request AST lint & memory leak analysis",
          status: "waiting",
          avatar: "🛡️",
        },
      ],
      sharedContext: [
        {
          id: "sc_1",
          key: "TARGET_API_LEVEL",
          value: "Android 14 (API 34) ForegroundServiceType.DATA_SYNC",
          updatedBy: "Planner",
          timestamp: Date.now() - 3600000,
        },
        {
          id: "sc_2",
          key: "DOZE_OPTIMIZATION_BENCHMARK",
          value: "Avoid PARTIAL_WAKE_LOCK during screen-off intervals longer than 45s",
          updatedBy: "Research Agent",
          timestamp: Date.now() - 2400000,
        },
        {
          id: "sc_3",
          key: "ACTIVE_BRANCH",
          value: "feature/sovereign-battery-governor",
          updatedBy: "Coding Agent",
          timestamp: Date.now() - 1200000,
        },
      ],
      outputArtifact: {
        filename: "BatteryGovernor.kt",
        content: `package com.jsj.ai.core.power

class BatteryGovernor(private val context: Context) {
    fun optimizePowerProfile(level: Int) {
        if (level <= 15) {
            throttleBackgroundSync()
            suspendWakeLocks()
        }
    }
}`,
        approved: false,
      },
    };
  }

  public static getInstance(): CollaborationWorkspace {
    if (!CollaborationWorkspace.instance) {
      CollaborationWorkspace.instance = new CollaborationWorkspace();
    }
    return CollaborationWorkspace.instance;
  }

  public getProject(): CollaborationProject {
    return { ...this.project };
  }

  public advanceStage(): CollaborationProject {
    if (this.project.status === "coding") {
      this.project.status = "reviewing";
      const coder = this.project.agents.find((a) => a.role === "Coding Agent");
      const reviewer = this.project.agents.find((a) => a.role === "Reviewer");
      if (coder) coder.status = "done";
      if (reviewer) {
        reviewer.status = "working";
        reviewer.currentFocus = "Executing AST syntax check and checking thread safety";
      }
    } else if (this.project.status === "reviewing") {
      this.project.status = "completed";
      const reviewer = this.project.agents.find((a) => a.role === "Reviewer");
      if (reviewer) reviewer.status = "done";
      if (this.project.outputArtifact) {
        this.project.outputArtifact.approved = true;
      }
    }
    return this.getProject();
  }

  public addContextItem(key: string, value: string, author: string): CollaborationProject {
    this.project.sharedContext.unshift({
      id: `sc_${Date.now()}`,
      key,
      value,
      updatedBy: author,
      timestamp: Date.now(),
    });
    return this.getProject();
  }
}
