/**
 * JSJ AI V113 — MemoryIntelligenceEngine
 * 5-tier memory persistence (Profile, Project, Conversation, Task, Knowledge).
 * Utilizes safeStorage / IndexedDB with strict secret redaction and quota protection.
 */

import { MemoryRecordV113, MemoryTypeV113 } from "./types";
import { 
  safeGetLocalStorage, 
  safeSetLocalStorage, 
  safeRemoveLocalStorage 
} from "../services/safeStorage";
import { v113EventBus } from "./V113EventBus";

const STORAGE_KEY = "jsj_v113_semantic_memories";

export class MemoryIntelligenceEngine {
  private static instance: MemoryIntelligenceEngine;
  private memories: Map<string, MemoryRecordV113> = new Map();

  private constructor() {
    this.loadFromStorage();
  }

  public static getInstance(): MemoryIntelligenceEngine {
    if (!MemoryIntelligenceEngine.instance) {
      MemoryIntelligenceEngine.instance = new MemoryIntelligenceEngine();
    }
    return MemoryIntelligenceEngine.instance;
  }

  private loadFromStorage(): void {
    try {
      const parsed = safeGetLocalStorage<MemoryRecordV113[]>(STORAGE_KEY, []);
      if (Array.isArray(parsed)) {
        parsed.forEach((m: MemoryRecordV113) => {
          if (m && m.id && m.content) {
            this.memories.set(m.id, m);
          }
        });
      }
    } catch (e) {
      console.warn("[MemoryIntelligence] Failed to read memories, starting fresh.");
    }

    // Seed initial project memory if empty
    if (this.memories.size === 0) {
      this.seedInitialMemories();
    }
  }

  private seedInitialMemories(): void {
    const seedRecords: Omit<MemoryRecordV113, "id" | "timestamp">[] = [
      {
        type: "PROJECT",
        content: "JSJ AI is dedicated to Sohil Sir. System operates in Sovereign OS mode.",
        importance: 10,
        tags: ["identity", "dedication", "sohil_sir"],
        source: "system",
        confidence: 1.0,
        pinned: true
      },
      {
        type: "PROJECT",
        content: "V113 Sovereign Intelligence Core operates with dual-speed routing and DAG task graphs.",
        importance: 9,
        tags: ["architecture", "v113", "core"],
        source: "system",
        confidence: 1.0,
        pinned: true
      },
      {
        type: "PROFILE",
        content: "Default interaction tone: respectful, intelligent, concise, Hindi/Hinglish friendly.",
        importance: 8,
        tags: ["tone", "language", "profile"],
        source: "profile_settings",
        confidence: 0.95
      }
    ];

    seedRecords.forEach(s => {
      const id = `mem_init_${Math.random().toString(36).slice(2, 9)}`;
      this.memories.set(id, {
        ...s,
        id,
        timestamp: Date.now()
      });
    });

    this.saveToStorage();
  }

  private saveToStorage(): void {
    try {
      const arr = Array.from(this.memories.values());
      safeSetLocalStorage(STORAGE_KEY, JSON.stringify(arr));
    } catch (e) {
      console.warn("[MemoryIntelligence] Storage write warning:", e);
    }
  }

  /**
   * Save a new memory with secret filtration
   */
  public remember(record: {
    type: MemoryTypeV113;
    content: string;
    importance?: number;
    tags?: string[];
    source?: string;
    pinned?: boolean;
  }): MemoryRecordV113 | null {
    // Safety check: Reject passwords, API keys, tokens
    const text = record.content;
    const isSensitive =
      /(\bAIza[0-9A-Za-z-_]{35}\b)|(\bsk-[A-Za-z0-9-_]{20,}\b)|(password\s*[:=]\s*\S+)|(secret_key|auth_token)/i.test(text);

    if (isSensitive) {
      console.warn("[MemoryIntelligence] Refused to store sensitive credentials.");
      return null;
    }

    const id = `mem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const newRecord: MemoryRecordV113 = {
      id,
      type: record.type,
      content: record.content.trim(),
      importance: record.importance ?? 5,
      timestamp: Date.now(),
      tags: record.tags || ["session"],
      source: record.source || "user_interaction",
      confidence: 0.95,
      pinned: record.pinned || false
    };

    this.memories.set(id, newRecord);
    this.saveToStorage();

    v113EventBus.emit("MEMORY_WRITE", { id, type: newRecord.type });
    return newRecord;
  }

  public getAll(): MemoryRecordV113[] {
    return Array.from(this.memories.values()).sort((a, b) => b.timestamp - a.timestamp);
  }

  public getByType(type: MemoryTypeV113): MemoryRecordV113[] {
    return this.getAll().filter(m => m.type === type);
  }

  public forget(id: string): boolean {
    const deleted = this.memories.delete(id);
    if (deleted) {
      this.saveToStorage();
      v113EventBus.emit("MEMORY_WRITE", { id, deleted: true });
    }
    return deleted;
  }

  public clearNonPinned(): number {
    let count = 0;
    for (const [id, m] of this.memories.entries()) {
      if (!m.pinned) {
        this.memories.delete(id);
        count++;
      }
    }
    this.saveToStorage();
    return count;
  }
}

export const memoryIntelligenceEngine = MemoryIntelligenceEngine.getInstance();
