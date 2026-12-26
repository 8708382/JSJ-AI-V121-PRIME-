/**
 * JSJ AI V114 — Memory Intelligence V2
 * 5-tier memory manager (Profile, Project, Conversation, Task, Knowledge)
 * with automatic credential scrubbing and quota-safe storage persistence.
 */

import { MemoryRecordV2, MemoryCategoryV2 } from "./types";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";
import { v114EventBus } from "./V114EventBus";

const MEMORY_STORAGE_KEY = "jsj_v114_memories";

export class MemoryIntelligenceV2 {
  private memories: Map<string, MemoryRecordV2> = new Map();

  constructor() {
    this.loadMemories();
  }

  private loadMemories() {
    try {
      const records = safeGetLocalStorage<MemoryRecordV2[]>(MEMORY_STORAGE_KEY, []);
      if (Array.isArray(records)) {
        records.forEach(r => {
          if (r && r.id) {
            this.memories.set(r.id, r);
          }
        });
      }
    } catch {
      this.memories = new Map();
    }

    // Seed project continuity memory if empty
    if (this.memories.size === 0) {
      this.seedProjectContinuityMemory();
    }
  }

  private seedProjectContinuityMemory() {
    const seedRecords: Omit<MemoryRecordV2, "id" | "createdAt" | "lastAccessedAt">[] = [
      {
        category: "PROJECT",
        title: "JSJ AI Architecture & Version History",
        content: "JSJ AI has evolved from V108 through V114 Sovereign Agentic Intelligence. All previous version routes (/api/chat, /api/v110.6, /api/v111, /api/v112, /api/v113) and UI panels must remain backward compatible.",
        importance: 10,
        tags: ["architecture", "versions", "compatibility"]
      },
      {
        category: "PROJECT",
        title: "Active Device Bridge Capabilities",
        content: "DeviceBridge interfaces safely with camera, torch, notifications, and device info via web APIs and native Android WebView hooks without faking.",
        importance: 9,
        tags: ["device", "hardware", "android"]
      },
      {
        category: "KNOWLEDGE",
        title: "Language Processing Guidelines",
        content: "JSJ AI natively supports Hindi, English, and Hinglish with zero mode-switching required.",
        importance: 8,
        tags: ["languages", "hindi", "hinglish"]
      }
    ];

    seedRecords.forEach(r => {
      this.storeMemory(r.category, r.title, r.content, r.importance, r.tags);
    });
  }

  public storeMemory(
    category: MemoryCategoryV2,
    title: string,
    content: string,
    importance: number = 5,
    tags: string[] = []
  ): MemoryRecordV2 {
    // Secret scrubber
    const cleanContent = content.replace(/(AIza[0-9A-Za-z-_]{35}|sk-[0-9A-Za-z-_]{20,}|password\s*[:=]\s*\S+)/gi, "[REDACTED_SECRET]");

    const id = "mem_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
    const record: MemoryRecordV2 = {
      id,
      category,
      title,
      content: cleanContent,
      importance: Math.min(10, Math.max(1, importance)),
      tags,
      createdAt: new Date().toISOString(),
      lastAccessedAt: new Date().toISOString()
    };

    this.memories.set(id, record);
    this.saveToStorage();

    v114EventBus.publish({
      type: "MEMORY_WRITE",
      action: `Stored ${category} memory: "${title}"`,
      status: "INFO",
      metadata: { id, category, importance }
    });

    return record;
  }

  public retrieveRelevant(query: string, limit: number = 5): MemoryRecordV2[] {
    const tokens = query.toLowerCase().split(/\s+/).filter(t => t.length > 2);
    const all = Array.from(this.memories.values());

    // Score based on token overlap + importance
    const scored = all.map(mem => {
      const text = (mem.title + " " + mem.content + " " + mem.tags.join(" ")).toLowerCase();
      let matchCount = 0;
      tokens.forEach(t => {
        if (text.includes(t)) matchCount++;
      });

      const relevanceScore = tokens.length > 0 ? matchCount / tokens.length : 0;
      const finalScore = (relevanceScore * 0.7) + ((mem.importance / 10) * 0.3);

      return { mem, finalScore };
    });

    scored.sort((a, b) => b.finalScore - a.finalScore);
    const top = scored.slice(0, limit).map(s => {
      s.mem.lastAccessedAt = new Date().toISOString();
      return s.mem;
    });

    v114EventBus.publish({
      type: "MEMORY_READ",
      action: `Retrieved ${top.length} memories for query`,
      status: "INFO",
      metadata: { count: top.length }
    });

    return top;
  }

  public getAllMemories(): MemoryRecordV2[] {
    return Array.from(this.memories.values()).sort(
      (a, b) => new Date(b.lastAccessedAt).getTime() - new Date(a.lastAccessedAt).getTime()
    );
  }

  public deleteMemory(id: string): boolean {
    const existed = this.memories.delete(id);
    if (existed) {
      this.saveToStorage();
    }
    return existed;
  }

  private saveToStorage() {
    try {
      const records = Array.from(this.memories.values());
      safeSetLocalStorage(MEMORY_STORAGE_KEY, records);
    } catch (e) {
      console.warn("[MemoryIntelligenceV2] Failed to persist memories:", e);
    }
  }
}

export const memoryIntelligenceV2 = new MemoryIntelligenceV2();
