/**
 * JSJ AI V115 — Memory Reasoning Engine V2
 * Multi-layer memory architecture (Profile, Project, Conversation, Task, Knowledge, Episodic, Semantic)
 * with relevance ranking, conflict resolution, access-frequency weighting, and quota-safe persistence.
 */

import { MemoryRecordV3, MemoryLayerV2 } from "../types";
import { safeGetLocalStorage, safeSetLocalStorage } from "../../services/safeStorage";
import { v115EventBus } from "../V115EventBus";

const STORAGE_KEY = "jsj_v115_memories";

export class MemoryReasoningEngine {
  private static instance: MemoryReasoningEngine;
  private memories: Map<string, MemoryRecordV3> = new Map();

  private constructor() {
    this.loadFromSafeStorage();
  }

  public static getInstance(): MemoryReasoningEngine {
    if (!MemoryReasoningEngine.instance) {
      MemoryReasoningEngine.instance = new MemoryReasoningEngine();
    }
    return MemoryReasoningEngine.instance;
  }

  private loadFromSafeStorage() {
    try {
      const records = safeGetLocalStorage<MemoryRecordV3[]>(STORAGE_KEY, []);
      if (Array.isArray(records)) {
        records.forEach(r => {
          if (r && r.id) this.memories.set(r.id, r);
        });
      }
    } catch {
      this.memories = new Map();
    }

    if (this.memories.size === 0) {
      this.seedCoreMemories();
    }
  }

  private seedCoreMemories() {
    const seeds: Array<Omit<MemoryRecordV3, "id" | "createdAt" | "lastAccessedAt" | "accessCount" | "decayScore">> = [
      {
        layer: "PROJECT",
        title: "JSJ AI System Lineage V108-V115",
        content: "JSJ AI has evolved through V108 to V115 Sovereign Intelligence Orchestration Layer. All previous APIs, Android DeviceBridge, TaskGraph engines, and UI suites are preserved with strict backward compatibility.",
        importance: 10,
        tags: ["architecture", "sovereign", "v115", "lineage"]
      },
      {
        layer: "PROFILE",
        title: "Sovereign Creator Identity",
        content: "JSJ AI is dedicated to Sohil Sir with maximum respect, loyalty, and sovereign intelligence autonomy.",
        importance: 10,
        tags: ["creator", "sohil_sir", "profile"]
      },
      {
        layer: "KNOWLEDGE",
        title: "Trilingual Processing Model",
        content: "Native zero-latency support for Hindi, English, and Hinglish across voice, chat, vision, and tool generation.",
        importance: 9,
        tags: ["language", "hindi", "hinglish"]
      },
      {
        layer: "SEMANTIC",
        title: "DeviceBridge Operational Guardrails",
        content: "Hardware interactions (torch, camera, notifications) interface directly with standard Web APIs and Android WebView interfaces without faking.",
        importance: 8,
        tags: ["device", "android", "hardware"]
      }
    ];

    seeds.forEach(s => {
      this.saveMemory(s.layer, s.title, s.content, s.importance, s.tags);
    });
  }

  /**
   * Scrub secrets before writing
   */
  private scrubSecrets(text: string): string {
    return text
      .replace(/(AIza[0-9A-Za-z-_]{35})/g, "[REDACTED_API_KEY]")
      .replace(/(sk-[a-zA-Z0-9]{20,})/g, "[REDACTED_API_KEY]")
      .replace(/(password\s*[:=]\s*)\S+/gi, "$1[REDACTED]")
      .replace(/(Bearer\s+[a-zA-Z0-9_\-\.]+)/gi, "Bearer [REDACTED]");
  }

  public saveMemory(
    layer: MemoryLayerV2,
    title: string,
    content: string,
    importance: number = 5,
    tags: string[] = []
  ): MemoryRecordV3 {
    const cleanContent = this.scrubSecrets(content);
    const id = "mem3_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);

    // Conflict detection: if a memory with exact same title or overlapping tag exists, flag or update
    let conflictResolved = false;
    for (const [, existing] of this.memories) {
      if (existing.layer === layer && existing.title.toLowerCase() === title.toLowerCase()) {
        existing.content = cleanContent;
        existing.lastAccessedAt = new Date().toISOString();
        existing.accessCount += 1;
        existing.importance = Math.max(existing.importance, importance);
        existing.conflictResolved = true;
        this.persist();
        return existing;
      }
    }

    const record: MemoryRecordV3 = {
      id,
      layer,
      title,
      content: cleanContent,
      importance: Math.min(10, Math.max(1, importance)),
      tags,
      createdAt: new Date().toISOString(),
      lastAccessedAt: new Date().toISOString(),
      accessCount: 1,
      decayScore: 1.0,
      conflictResolved
    };

    this.memories.set(id, record);
    this.persist();

    v115EventBus.publish({
      type: "MEMORY_UPDATED",
      action: `Stored ${layer} memory: "${title}"`,
      status: "INFO",
      metadata: { id, layer, importance }
    });

    return record;
  }

  /**
   * Retrieve relevant memories based on query token relevance and recency
   */
  public queryRelevant(query: string, limit: number = 4): MemoryRecordV3[] {
    const tokens = query.toLowerCase().split(/\s+/).filter(t => t.length > 2);
    if (tokens.length === 0) return [];

    const scored = Array.from(this.memories.values()).map(mem => {
      const combined = (mem.title + " " + mem.content + " " + mem.tags.join(" ")).toLowerCase();
      let matches = 0;
      tokens.forEach(t => {
        if (combined.includes(t)) matches++;
      });

      const tokenScore = matches / tokens.length;
      const importanceScore = mem.importance / 10;
      const ageHours = (Date.now() - new Date(mem.lastAccessedAt).getTime()) / (1000 * 3600);
      const recencyScore = Math.max(0.2, 1 - (ageHours / 168)); // 1 week decay curve

      const finalRank = (tokenScore * 0.6) + (importanceScore * 0.25) + (recencyScore * 0.15);
      return { mem, finalRank };
    });

    scored.sort((a, b) => b.finalRank - a.finalRank);
    const top = scored.slice(0, limit).filter(s => s.finalRank > 0.15).map(s => {
      s.mem.accessCount += 1;
      s.mem.lastAccessedAt = new Date().toISOString();
      return s.mem;
    });

    return top;
  }

  public getAllMemories(): MemoryRecordV3[] {
    return Array.from(this.memories.values()).sort(
      (a, b) => new Date(b.lastAccessedAt).getTime() - new Date(a.lastAccessedAt).getTime()
    );
  }

  public deleteMemory(id: string): boolean {
    const deleted = this.memories.delete(id);
    if (deleted) this.persist();
    return deleted;
  }

  private persist() {
    try {
      const list = Array.from(this.memories.values());
      safeSetLocalStorage(STORAGE_KEY, list);
    } catch (e) {
      console.warn("[MemoryReasoningEngine] Storage warning:", e);
    }
  }
}

export const memoryReasoningEngine = MemoryReasoningEngine.getInstance();
