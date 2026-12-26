import { apiRequest } from "./api";
import { 
  CapabilityToken, 
  DeadLetterTask, 
  AgentMessage, 
  Goal, 
  MemoryConflict, 
  MemoryConsolidationReport,
  TaskStepCheckpoint
} from "../shared/types/jsj";

export const capabilityService = {
  async getTokens(): Promise<{ success: boolean; tokens: CapabilityToken[] }> {
    return apiRequest("/api/capabilities");
  },

  async issueToken(data: { agentId: string; taskId: string; scopes: string[]; ttlMs?: number }): Promise<{ success: boolean; token: CapabilityToken }> {
    return apiRequest("/api/capabilities/issue", {
      method: "POST",
      body: JSON.stringify(data)
    });
  },

  async revokeToken(tokenId: string, reason?: string): Promise<{ success: boolean }> {
    return apiRequest("/api/capabilities/revoke", {
      method: "POST",
      body: JSON.stringify({ tokenId, reason })
    });
  }
};

export const healingService = {
  async getDLQ(): Promise<{ success: boolean; dlq: DeadLetterTask[] }> {
    return apiRequest("/api/healing/dlq");
  },

  async rollbackTask(taskId: string, checkpointId?: string): Promise<{
    success: boolean;
    restoredStepIndex: number;
    restoredCheckpoint?: TaskStepCheckpoint;
    message: string;
  }> {
    return apiRequest("/api/healing/rollback", {
      method: "POST",
      body: JSON.stringify({ taskId, checkpointId })
    });
  },

  async retryDLQ(taskId: string): Promise<{ success: boolean; task: any }> {
    return apiRequest("/api/healing/retry-dlq", {
      method: "POST",
      body: JSON.stringify({ taskId })
    });
  }
};

export const messagingService = {
  async getMessages(taskId?: string): Promise<{ success: boolean; messages: AgentMessage[] }> {
    const url = taskId ? `/api/agents/messages?taskId=${encodeURIComponent(taskId)}` : "/api/agents/messages";
    return apiRequest(url);
  },

  async sendMessage(data: {
    taskId: string;
    from: string;
    to: string;
    type: string;
    payload: any;
  }): Promise<{ success: boolean; message: AgentMessage }> {
    return apiRequest("/api/agents/messages", {
      method: "POST",
      body: JSON.stringify(data)
    });
  }
};

export const memoryConsolidationService = {
  async consolidate(): Promise<{ success: boolean; report: MemoryConsolidationReport }> {
    return apiRequest("/api/memories/consolidate", {
      method: "POST"
    });
  },

  async getConflicts(): Promise<{ success: boolean; conflicts: MemoryConflict[] }> {
    return apiRequest("/api/memories/conflicts");
  },

  async resolveConflict(conflictId: string, resolution: "overwrite" | "keep_both" | "merge" | "rejected"): Promise<{ success: boolean }> {
    return apiRequest("/api/memories/conflicts/resolve", {
      method: "POST",
      body: JSON.stringify({ conflictId, resolution })
    });
  }
};

export const goalService = {
  async getGoals(): Promise<{ success: boolean; goals: Goal[] }> {
    return apiRequest("/api/goals");
  },

  async createGoal(objective: string, category?: string): Promise<{ success: boolean; goal: Goal }> {
    return apiRequest("/api/goals", {
      method: "POST",
      body: JSON.stringify({ objective, category })
    });
  },

  async executeNextMilestone(goalId: string): Promise<{ success: boolean; goal?: Goal; task?: any }> {
    return apiRequest(`/api/goals/${goalId}/next-milestone`, {
      method: "POST"
    });
  }
};
