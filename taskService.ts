import { apiRequest } from "./api";
import { Task } from "../shared/types/jsj";

export const taskService = {
  async getAllTasks(): Promise<{ success: boolean; tasks: Task[] }> {
    return apiRequest("/api/tasks");
  },

  async getActiveTasks(): Promise<{ success: boolean; tasks: Task[] }> {
    return apiRequest("/api/tasks/active");
  },

  async getTaskById(id: string): Promise<{ success: boolean; task: Task }> {
    return apiRequest(`/api/tasks/${id}`);
  },

  async createTask(prompt: string): Promise<{ success: boolean; task: Task }> {
    return apiRequest("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ prompt })
    });
  },

  async pauseTask(id: string): Promise<{ success: boolean; task: Task }> {
    return apiRequest(`/api/tasks/${id}/pause`, {
      method: "POST"
    });
  },

  async resumeTask(id: string): Promise<{ success: boolean; task: Task }> {
    return apiRequest(`/api/tasks/${id}/resume`, {
      method: "POST"
    });
  },

  async cancelTask(id: string): Promise<{ success: boolean; task: Task }> {
    return apiRequest(`/api/tasks/${id}/cancel`, {
      method: "POST"
    });
  }
};
