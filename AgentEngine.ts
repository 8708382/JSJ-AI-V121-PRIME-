export interface AgentStep {
  id: string;
  name: string;
  status: "pending" | "processing" | "completed" | "failed";
  description: string;
  durationMs: number;
}

export interface AgentTask {
  id: string;
  title: string;
  objective: string;
  steps: AgentStep[];
  currentStepIndex: number;
  status: "idle" | "running" | "done" | "error";
  startedAt: string;
}

export class AgentEngine {
  /**
   * Generates a structural set of actions/steps based on the agent goal
   */
  static createAgentTask(goal: string): AgentTask {
    const defaultSteps: AgentStep[] = [
      {
        id: "step-1",
        name: "Retrieve Long-Term Memories",
        status: "pending",
        description: "Checking user facts ledger and system memories for personalized context.",
        durationMs: 800
      },
      {
        id: "step-2",
        name: "Run Semantic Web Search",
        status: "pending",
        description: `Triggering web search indexes for: "${goal}".`,
        durationMs: 1500
      },
      {
        id: "step-3",
        name: "Synthesize Multi-Model Pipeline",
        status: "pending",
        description: "Drafting optimized multi-model payloads (Gemini + DeepSeek).",
        durationMs: 1200
      },
      {
        id: "step-4",
        name: "Generate Sandboxed React Component",
        status: "pending",
        description: "Compiling HTML/CSS elements securely in the code evaluation module.",
        durationMs: 1800
      },
      {
        id: "step-5",
        name: "Synchronize Changes to Cloud Hub",
        status: "pending",
        description: "Backing up task logs and updating user activity counters.",
        durationMs: 1000
      }
    ];

    return {
      id: `task_${Date.now()}`,
      title: goal.length > 40 ? goal.substring(0, 38) + "..." : goal,
      objective: goal,
      steps: defaultSteps,
      currentStepIndex: 0,
      status: "idle",
      startedAt: new Date().toISOString()
    };
  }

  /**
   * Action trigger simulation executing the step sequence synchronously and yielding updates for state
   */
  static async runTaskStep(
    task: AgentTask,
    onStepUpdate: (taskState: AgentTask) => void
  ): Promise<AgentTask> {
    const updatedTask: AgentTask = { ...task, status: "running" };
    onStepUpdate(updatedTask);

    for (let i = 0; i < updatedTask.steps.length; i++) {
      updatedTask.currentStepIndex = i;
      updatedTask.steps[i].status = "processing";
      onStepUpdate({ ...updatedTask });

      // Wait the physical duration of the action
      await new Promise((resolve) => setTimeout(resolve, updatedTask.steps[i].durationMs));

      updatedTask.steps[i].status = "completed";
      onStepUpdate({ ...updatedTask });
    }

    updatedTask.status = "done";
    onStepUpdate({ ...updatedTask });
    return updatedTask;
  }
}
