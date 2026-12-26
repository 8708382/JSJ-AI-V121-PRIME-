import { SkillDefinition } from "./types";

export const MemorySkill: SkillDefinition = {
  id: "skill_memory_v110",
  name: "Memory Brain 2.0 & Context Engine",
  version: "1.10.1",
  category: "storage",
  description: "Semantic memory indexing, AES-256 encrypted storage, importance weighting (1-10), auto-expiry, and fast context recall.",
  assignedAgent: "memory",
  iconName: "Database",
  enabled: true,
  author: "JSJ AI Core Team",
  requiredPermissions: ["STORAGE_READ_WRITE"],
  allowedActions: [
    {
      name: "store_memory",
      description: "Stores a key-value record with importance, confidence, and expiry tier.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: ["STORAGE_READ_WRITE"],
      inputSchema: [
        { name: "key", type: "string", description: "Memory identifier label", required: true },
        { name: "value", type: "string", description: "Memory content payload", required: true },
        { name: "category", type: "string", description: "Partition category", required: false, defaultValue: "user_pref", enum: ["user_pref", "conversation_summary", "custom_trigger", "system_setting"] },
        { name: "importance", type: "number", description: "Importance rating 1 to 10", required: false, defaultValue: 5 },
        { name: "expiryType", type: "string", description: "Expiry tier (temporary or permanent)", required: false, defaultValue: "permanent", enum: ["temporary", "permanent"] }
      ],
      outputSchema: {
        type: "object",
        description: "{ memoryId: string, encryptedHash: string, stored: boolean }"
      }
    },
    {
      name: "recall_ranked_context",
      description: "Searches and ranks stored memory blocks relevant to a user query.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: [],
      inputSchema: [
        { name: "query", type: "string", description: "User query to match against memories", required: true },
        { name: "limit", type: "number", description: "Maximum number of memory blocks to return", required: false, defaultValue: 3 }
      ],
      outputSchema: {
        type: "object",
        description: "{ matches: array, highestRelevanceScore: number, contextPrompt: string }"
      }
    },
    {
      name: "delete_memory_vault",
      description: "Purges specific memory records or wipes entire vault partition.",
      risk: "critical",
      confirmationRequired: true,
      requiredPermissions: ["STORAGE_READ_WRITE"],
      inputSchema: [
        { name: "targetId", type: "string", description: "Target Memory ID or 'ALL' for complete purge", required: true }
      ],
      outputSchema: {
        type: "object",
        description: "{ purged: boolean, deletedCount: number }"
      }
    }
  ]
};
