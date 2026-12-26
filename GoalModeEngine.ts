import { Goal, GoalMilestone, Task } from "../shared/types/jsj";
import { Orchestrator } from "./Orchestrator";
import { TaskStore } from "./TaskStore";
import { EventStream } from "./EventStream";

export class GoalModeEngine {
  private static instance: GoalModeEngine;
  private goals: Map<string, Goal> = new Map();

  private constructor() {
    this.seedDefaultGoals();
  }

  public static getInstance(): GoalModeEngine {
    if (!GoalModeEngine.instance) {
      GoalModeEngine.instance = new GoalModeEngine();
    }
    return GoalModeEngine.instance;
  }

  private seedDefaultGoals() {
    const defaultGoal: Goal = {
      id: "goal_jsj_android_pinnacle",
      title: "JSJ AI ko Android ka best personal AI assistant banana hai",
      objective: "Architect a sovereign, offline-first, permission-guarded multi-agent AI assistant tailored for Android hardware and user workflows.",
      category: "product",
      status: "active",
      overallProgress: 64,
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
      updatedAt: new Date().toISOString(),
      targetCompletionDate: new Date(Date.now() + 14 * 86400000).toISOString(),
      milestones: [
        {
          id: "m_1",
          title: "Memory 2.0 & Context Engine Upgrade",
          description: "4-partition vault, relevance*importance*confidence*recency ranking, and memory consolidation.",
          order: 1,
          status: "completed",
          progress: 100,
          targetAgent: "memory",
          tasksCount: 2,
          completedTasksCount: 2,
          generatedTaskIds: ["TASK-11043"]
        },
        {
          id: "m_2",
          title: "Specialist Multi-Agent Matrix & Messaging Protocol",
          description: "5 specialist agents communicating over typed AgentMessage envelope with Capability Tokens.",
          order: 2,
          status: "completed",
          progress: 100,
          targetAgent: "coding",
          tasksCount: 3,
          completedTasksCount: 3,
          generatedTaskIds: ["TASK-11042"]
        },
        {
          id: "m_3",
          title: "Android Native Integration & Safe Telecom Bridge",
          description: "Camera2 Flashlight, TelecomManager dialer, and SmsManager transport with permission gatekeeper.",
          order: 3,
          status: "in_progress",
          progress: 70,
          targetAgent: "device",
          tasksCount: 2,
          completedTasksCount: 1,
          generatedTaskIds: ["TASK-11044"]
        },
        {
          id: "m_4",
          title: "Self-Healing Engine & Dead-Letter Recovery",
          description: "Exponential retry backoff, agent fallback, and checkpoint rollback mechanisms.",
          order: 4,
          status: "in_progress",
          progress: 45,
          targetAgent: "research",
          tasksCount: 2,
          completedTasksCount: 1,
          generatedTaskIds: []
        },
        {
          id: "m_5",
          title: "Sovereign Voice & Continuous Learning Loop",
          description: "Sub-50ms local wake word detection, Hinglish natural synthesis, and automated metric audit.",
          order: 5,
          status: "pending",
          progress: 0,
          targetAgent: "business",
          tasksCount: 1,
          completedTasksCount: 0,
          generatedTaskIds: []
        }
      ]
    };

    this.goals.set(defaultGoal.id, defaultGoal);
  }

  public getAllGoals(): Goal[] {
    return Array.from(this.goals.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public getGoalById(id: string): Goal | undefined {
    return this.goals.get(id);
  }

  /**
   * Goal Analyzer: Deconstructs high-level objective into Milestone DAG
   */
  public async createGoal(objective: string, category: Goal["category"] = "product"): Promise<Goal> {
    const goalId = "goal_" + Math.random().toString(36).substring(2, 9);
    const shortTitle = objective.length > 55 ? objective.substring(0, 52) + "..." : objective;

    // Analyze intent & generate milestones
    const milestones: GoalMilestone[] = [
      {
        id: `ms_${goalId}_1`,
        title: "Requirement Audit & Architectural Blueprint",
        description: `Deep research & blueprint formulation for: "${shortTitle}"`,
        order: 1,
        status: "in_progress",
        progress: 20,
        targetAgent: "research",
        tasksCount: 1,
        completedTasksCount: 0,
        generatedTaskIds: []
      },
      {
        id: `ms_${goalId}_2`,
        title: "Core Execution & Component Synthesis",
        description: "Specialist coding agent synthesizes modules, endpoints, and bridges.",
        order: 2,
        status: "pending",
        progress: 0,
        targetAgent: "coding",
        tasksCount: 2,
        completedTasksCount: 0,
        generatedTaskIds: []
      },
      {
        id: `ms_${goalId}_3`,
        title: "Permission & Hardware Safety Validation",
        description: "Verify allowlists, risk tiers, and capability token constraints.",
        order: 3,
        status: "pending",
        progress: 0,
        targetAgent: "device",
        tasksCount: 1,
        completedTasksCount: 0,
        generatedTaskIds: []
      },
      {
        id: `ms_${goalId}_4`,
        title: "Deliverable Review & Sovereign Benchmark Report",
        description: "Business & validation agent audits metrics and produces final audit report.",
        order: 4,
        status: "pending",
        progress: 0,
        targetAgent: "business",
        tasksCount: 1,
        completedTasksCount: 0,
        generatedTaskIds: []
      }
    ];

    const goal: Goal = {
      id: goalId,
      title: shortTitle,
      objective,
      category,
      status: "active",
      overallProgress: 10,
      milestones,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.goals.set(goal.id, goal);

    EventStream.getInstance().emit({
      type: "goal.created",
      payload: { goal }
    });

    // Auto-trigger milestone 1 execution
    this.executeNextMilestone(goal.id);

    return goal;
  }

  /**
   * Kicks off the next active milestone in the DAG
   */
  public async executeNextMilestone(goalId: string): Promise<{ success: boolean; goal?: Goal; task?: Task }> {
    const goal = this.goals.get(goalId);
    if (!goal) return { success: false };

    const activeMilestone = goal.milestones.find(m => m.status === "in_progress" || m.status === "pending");
    if (!activeMilestone) {
      goal.status = "completed";
      goal.overallProgress = 100;
      EventStream.getInstance().emit({
        type: "goal.completed",
        payload: { goal }
      });
      return { success: true, goal };
    }

    activeMilestone.status = "in_progress";

    // Spawn task for this milestone
    const orchestrator = Orchestrator.getInstance();
    const taskTitle = `[${goal.title}] ${activeMilestone.title}`;
    const runResult = await orchestrator.execute(taskTitle);

    activeMilestone.completedTasksCount += 1;
    activeMilestone.generatedTaskIds.push(runResult.task.id);
    activeMilestone.progress = 100;
    activeMilestone.status = "completed";

    // Recalculate goal overall progress
    const totalMilestones = goal.milestones.length;
    const completedCount = goal.milestones.filter(m => m.status === "completed").length;
    goal.overallProgress = Math.round((completedCount / totalMilestones) * 100);
    goal.updatedAt = new Date().toISOString();

    if (goal.overallProgress === 100) {
      goal.status = "completed";
      EventStream.getInstance().emit({
        type: "goal.completed",
        payload: { goal }
      });
    } else {
      EventStream.getInstance().emit({
        type: "goal.progress",
        payload: { goal, activeMilestone }
      });
    }

    return {
      success: true,
      goal,
      task: runResult.task
    };
  }
}
