import { apiRequest } from "./api";
import { Memory, RankedMemoryResult } from "../shared/types/jsj";

export const memoryService = {
  async getAllMemories(): Promise<{ success: boolean; memories: Memory[] }> {
    return apiRequest("/api/memories");
  },

  async searchMemories(query: string, topK: number = 5): Promise<{ success: boolean; results: RankedMemoryResult[] }> {
    return apiRequest(`/api/memories/search?q=${encodeURIComponent(query)}&topK=${topK}`);
  },

  async createMemory(memory: Partial<Memory>): Promise<{ success: boolean; memory: Memory }> {
    return apiRequest("/api/memories", {
      method: "POST",
      body: JSON.stringify(memory)
    });
  },

  async deleteMemory(id: string): Promise<{ success: boolean }> {
    return apiRequest(`/api/memories/${id}`, {
      method: "DELETE"
    });
  }
};
