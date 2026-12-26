import { apiRequest } from "./api";
import { JSJAction } from "../shared/types/jsj";

export const actionService = {
  async executeAction(action: Partial<JSJAction>): Promise<{
    success: boolean;
    status: string;
    action: JSJAction;
    result?: any;
    error?: string;
  }> {
    return apiRequest("/api/actions", {
      method: "POST",
      body: JSON.stringify(action)
    });
  },

  async confirmAction(id: string): Promise<{ success: boolean; action?: JSJAction; result?: any; error?: string }> {
    return apiRequest(`/api/actions/${id}/confirm`, {
      method: "POST"
    });
  },

  async cancelAction(id: string): Promise<{ success: boolean }> {
    return apiRequest(`/api/actions/${id}/cancel`, {
      method: "POST"
    });
  },

  async getActionHistory(): Promise<{ success: boolean; actions: JSJAction[] }> {
    return apiRequest("/api/actions");
  }
};
