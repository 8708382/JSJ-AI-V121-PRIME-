import { Mission, MissionMilestoneV2, MissionProject } from "../../shared/types/v110_3";

export class MissionControlEngine {
  private static instance: MissionControlEngine;

  private missions: Mission[] = [
    {
      id: "MISSION-001",
      title: "World's Best Personal Autonomous AI OS",
      objective: "JSJ AI ko world's best sovereign, self-improving, and multi-device personal AI banana hai.",
      owner: "Sohil Sir",
      status: "active",
      overallProgress: 64,
      totalTasks: 28,
      completedTasks: 18,
      artifactsCount: 14,
      createdAt: "2026-08-25T08:00:00Z",
      updatedAt: new Date().toISOString(),
      reviewNotes: [
        "Core reasoning latency reduced to sub-350ms.",
        "Memory Brain 2.0 consolidation operational with zero loss.",
        "Multi-device sync pipeline active across Android & Web.",
      ],
      milestones: [
        {
          id: "MILE-01",
          missionId: "MISSION-001",
          order: 1,
          title: "AI Core & Hyper Reasoning",
          description: "Dual-model failover, Dynamic Model Router 2.0, Meta-Orchestrator architecture.",
          status: "completed",
          progress: 100,
          projects: [
            {
              id: "PRJ-101",
              missionId: "MISSION-001",
              title: "Meta-Orchestrator Blueprint",
              description: "Routing engine across Complexity, Risk, and Cost metrics.",
              status: "completed",
              assignedAgent: "system",
              progress: 100,
              taskIds: ["TASK-101", "TASK-102"],
              artifacts: [
                { id: "ART-1", name: "MetaRouterSchema.ts", type: "code", urlOrPath: "/src/core/v110_3/MetaOrchestrator.ts", createdAt: "2026-08-28" }
              ]
            }
          ]
        },
        {
          id: "MILE-02",
          missionId: "MISSION-001",
          order: 2,
          title: "Memory Brain & Knowledge Graph",
          description: "Episodic, semantic, entity-relationship graph, and automated conflict resolver.",
          status: "completed",
          progress: 100,
          projects: [
            {
              id: "PRJ-102",
              missionId: "MISSION-001",
              title: "Sovereign Knowledge Graph Engine",
              description: "Graph nodes for User, Devices, Projects, and Facts with versioning.",
              status: "completed",
              assignedAgent: "research",
              progress: 100,
              taskIds: ["TASK-103", "TASK-104"],
              artifacts: [
                { id: "ART-2", name: "KnowledgeGraph.json", type: "dataset", urlOrPath: "/storage/kg_v1.json", createdAt: "2026-08-29" }
              ]
            }
          ]
        },
        {
          id: "MILE-03",
          missionId: "MISSION-001",
          order: 3,
          title: "Agent Matrix & Self-Healing",
          description: "Agent Message Bus (AMP), Capability Tokens, and Dead-Letter Queue.",
          status: "completed",
          progress: 100,
          projects: [
            {
              id: "PRJ-103",
              missionId: "MISSION-001",
              title: "Autonomous Agent Protocol (AMP)",
              description: "P2P agent communication with signed payload envelopes.",
              status: "completed",
              assignedAgent: "coding",
              progress: 100,
              taskIds: ["TASK-105"],
              artifacts: []
            }
          ]
        },
        {
          id: "MILE-04",
          missionId: "MISSION-001",
          order: 4,
          title: "Android Intelligence & Action Engine",
          description: "Torch, Dialer, SMS, Battery, and screen control with zero-trust token guards.",
          status: "in_progress",
          progress: 80,
          projects: [
            {
              id: "PRJ-104",
              missionId: "MISSION-001",
              title: "Universal Hardware Action Engine",
              description: "Direct bridge to Android hardware APIs via WebUSB/Bridge.",
              status: "in_progress",
              assignedAgent: "device",
              progress: 80,
              taskIds: ["TASK-106", "TASK-107"],
              artifacts: []
            }
          ]
        },
        {
          id: "MILE-05",
          missionId: "MISSION-001",
          order: 5,
          title: "Multi-Device Sovereign Sync",
          description: "Seamless handoff between Android Phone, Desktop, Web Browser, and Tablet.",
          status: "in_progress",
          progress: 45,
          projects: [
            {
              id: "PRJ-105",
              missionId: "MISSION-001",
              title: "Cross-Device Task Continuity Handoff",
              description: "Live state sync across active client nodes without losing agent state.",
              status: "in_progress",
              assignedAgent: "system",
              progress: 45,
              taskIds: ["TASK-108"],
              artifacts: []
            }
          ]
        },
        {
          id: "MILE-06",
          missionId: "MISSION-001",
          order: 6,
          title: "Advanced Voice Intelligence 3.0",
          description: "Real-time speech interruption, contextual follow-ups, and multi-command split execution.",
          status: "pending",
          progress: 20,
          projects: [
            {
              id: "PRJ-106",
              missionId: "MISSION-001",
              title: "Audio Interruption & Anaphora Splitter",
              description: "Instant 'Ruko JSJ' listener and multi-intent action DAG parser.",
              status: "pending",
              assignedAgent: "system",
              progress: 20,
              taskIds: ["TASK-109"],
              artifacts: []
            }
          ]
        }
      ]
    }
  ];

  public static getInstance(): MissionControlEngine {
    if (!MissionControlEngine.instance) {
      MissionControlEngine.instance = new MissionControlEngine();
    }
    return MissionControlEngine.instance;
  }

  public getMissions(): Mission[] {
    return [...this.missions];
  }

  public getMissionById(id: string): Mission | undefined {
    return this.missions.find(m => m.id === id);
  }

  public createMission(title: string, objective: string, owner: string = "Sohil Sir"): Mission {
    const newMission: Mission = {
      id: `MISSION-${Date.now().toString().slice(-4)}`,
      title,
      objective,
      owner,
      status: "active",
      overallProgress: 10,
      totalTasks: 6,
      completedTasks: 0,
      artifactsCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reviewNotes: ["Autonomous mission initialized. Strategic breakdown generated."],
      milestones: [
        {
          id: `MILE-A-${Date.now()}`,
          missionId: "",
          order: 1,
          title: "Architecture & Feasibility Assessment",
          description: "Analyze technical hurdles, risk matrix, and resource requirements.",
          status: "in_progress",
          progress: 30,
          projects: [
            {
              id: `PRJ-A1`,
              missionId: "",
              title: "Strategic Specification",
              description: "Blueprint for milestone delivery.",
              status: "in_progress",
              assignedAgent: "system",
              progress: 30,
              taskIds: [],
              artifacts: []
            }
          ]
        },
        {
          id: `MILE-B-${Date.now()}`,
          missionId: "",
          order: 2,
          title: "Core Execution Phase",
          description: "Agentic implementation and automated validation.",
          status: "pending",
          progress: 0,
          projects: []
        },
        {
          id: `MILE-C-${Date.now()}`,
          missionId: "",
          order: 3,
          title: "Production Verification & Review Loop",
          description: "Benchmarking and deployment to production.",
          status: "pending",
          progress: 0,
          projects: []
        }
      ]
    };

    newMission.milestones.forEach(m => {
      m.missionId = newMission.id;
      m.projects.forEach(p => p.missionId = newMission.id);
    });

    this.missions.unshift(newMission);
    return newMission;
  }

  public advanceMilestone(missionId: string, milestoneId: string): Mission | undefined {
    const mission = this.missions.find(m => m.id === missionId);
    if (!mission) return undefined;

    const milestone = mission.milestones.find(m => m.id === milestoneId);
    if (milestone) {
      milestone.progress = Math.min(100, milestone.progress + 25);
      if (milestone.progress === 100) {
        milestone.status = "completed";
      } else {
        milestone.status = "in_progress";
      }
    }

    // Recalculate overall progress
    const totalProgress = mission.milestones.reduce((acc, m) => acc + m.progress, 0);
    mission.overallProgress = Math.round(totalProgress / mission.milestones.length);
    mission.updatedAt = new Date().toISOString();

    return mission;
  }
}
