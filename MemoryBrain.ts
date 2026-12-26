import { MemoryPartition, MemoryRecord } from "./types";
import { eventBus } from "./EventBus";
import { safeSetLocalStorage, safeGetLocalStorage, safeRemoveLocalStorage } from "../services/safeStorage";

const STORAGE_KEY_PREFIX = "jsj_v111_mem_";

export class MemoryBrain {
  private static instance: MemoryBrain;
  private partitions: Map<MemoryPartition, MemoryRecord[]> = new Map();
  private readonly MAX_PER_PARTITION = 50;

  private constructor() {
    this.initPartitions();
  }

  public static getInstance(): MemoryBrain {
    if (!MemoryBrain.instance) {
      MemoryBrain.instance = new MemoryBrain();
    }
    return MemoryBrain.instance;
  }

  private initPartitions() {
    const defaultPartitions: MemoryPartition[] = ["profile", "project", "conversation", "task", "temporary"];
    for (const p of defaultPartitions) {
      const stored = safeGetLocalStorage<MemoryRecord[]>(`${STORAGE_KEY_PREFIX}${p}`, []);
      if (stored && stored.length > 0) {
        this.partitions.set(p, stored);
      } else {
        // Seed helpful initial profile and project defaults
        const seeded: MemoryRecord[] = [];
        if (p === "profile") {
          seeded.push({
            id: "mem_prof_1",
            partition: "profile",
            title: "User Role",
            content: "Sohil Sir - Lead Creator & Architect of JSJ AI",
            tags: ["identity", "creator"],
            pinned: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
        } else if (p === "project") {
          seeded.push({
            id: "mem_proj_1",
            partition: "project",
            title: "JSJ AI V111 Evolution",
            content: "Production-grade AI Assistant and Sovereign OS layer with zero-downtime backward compatibility.",
            tags: ["architecture", "v111"],
            pinned: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
        }
        this.partitions.set(p, seeded);
        this.persistPartition(p);
      }
    }
  }

  private persistPartition(partition: MemoryPartition) {
    const list = this.partitions.get(partition) || [];
    const bounded = list.slice(0, this.MAX_PER_PARTITION);
    safeSetLocalStorage(`${STORAGE_KEY_PREFIX}${partition}`, bounded);
  }

  /**
   * Adds or updates a memory record with deduplication checks
   */
  public addMemory(
    partition: MemoryPartition,
    title: string,
    content: string,
    tags: string[] = [],
    pinned: boolean = false
  ): MemoryRecord {
    const list = this.partitions.get(partition) || [];
    const cleanContent = content.trim();

    // Check duplicate
    const existingIndex = list.findIndex(m => 
      m.content.toLowerCase() === cleanContent.toLowerCase() ||
      (m.title.toLowerCase() === title.toLowerCase() && m.title.length > 3)
    );

    let record: MemoryRecord;

    if (existingIndex >= 0) {
      // Update existing
      record = {
        ...list[existingIndex],
        title,
        content: cleanContent,
        tags: Array.from(new Set([...list[existingIndex].tags, ...tags])),
        pinned: pinned || list[existingIndex].pinned,
        updatedAt: new Date().toISOString()
      };
      list[existingIndex] = record;
    } else {
      // Create new
      record = {
        id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        partition,
        title: title.trim(),
        content: cleanContent,
        tags,
        pinned,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      // Keep pinned on top, then newest
      list.unshift(record);
    }

    // Sort: pinned first, then newest
    list.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

    if (list.length > this.MAX_PER_PARTITION) {
      // Prune unpinned oldest
      const unpinnedIndex = list.map((item, idx) => ({ item, idx })).reverse().find(x => !x.item.pinned);
      if (unpinnedIndex) {
        list.splice(unpinnedIndex.idx, 1);
      } else {
        list.pop();
      }
    }

    this.partitions.set(partition, list);
    this.persistPartition(partition);
    eventBus.emit("MEMORY_UPDATED", { partition, record });
    return record;
  }

  public getPartition(partition: MemoryPartition): MemoryRecord[] {
    return this.partitions.get(partition) || [];
  }

  public getAllMemories(): MemoryRecord[] {
    const all: MemoryRecord[] = [];
    for (const list of this.partitions.values()) {
      all.push(...list);
    }
    return all;
  }

  public deleteMemory(partition: MemoryPartition, id: string): boolean {
    const list = this.partitions.get(partition) || [];
    const index = list.findIndex(m => m.id === id);
    if (index >= 0) {
      list.splice(index, 1);
      this.partitions.set(partition, list);
      this.persistPartition(partition);
      eventBus.emit("MEMORY_UPDATED", { partition, deletedId: id });
      return true;
    }
    return false;
  }

  public togglePin(partition: MemoryPartition, id: string): boolean {
    const list = this.partitions.get(partition) || [];
    const item = list.find(m => m.id === id);
    if (item) {
      item.pinned = !item.pinned;
      item.updatedAt = new Date().toISOString();
      this.persistPartition(partition);
      eventBus.emit("MEMORY_UPDATED", { partition, record: item });
      return true;
    }
    return false;
  }

  public clearPartition(partition: MemoryPartition): void {
    // Keep pinned
    const list = this.partitions.get(partition) || [];
    const pinnedOnly = list.filter(m => m.pinned);
    this.partitions.set(partition, pinnedOnly);
    this.persistPartition(partition);
    eventBus.emit("MEMORY_UPDATED", { partition, cleared: true });
  }

  /**
   * Retrieves relevant context across partitions for an incoming user query,
   * bounded by a safe character limit so unnecessary history isn't sent to AI.
   */
  public getRelevantContext(query: string, maxChars: number = 1200): string {
    const lower = query.toLowerCase();
    const words = lower.split(/\s+/).filter(w => w.length > 2);
    const candidateRecords: { record: MemoryRecord; score: number }[] = [];

    for (const [part, list] of this.partitions.entries()) {
      for (const rec of list) {
        let score = rec.pinned ? 2 : 0;
        const recText = `${rec.title} ${rec.content} ${rec.tags.join(" ")}`.toLowerCase();
        for (const w of words) {
          if (recText.includes(w)) {
            score += 1;
          }
        }
        if (score > 0 || rec.pinned) {
          candidateRecords.push({ record: rec, score });
        }
      }
    }

    // Sort highest score first
    candidateRecords.sort((a, b) => b.score - a.score);

    let assembled = "";
    for (const item of candidateRecords) {
      const line = `[${item.record.partition.toUpperCase()}: ${item.record.title}] ${item.record.content}\n`;
      if ((assembled + line).length > maxChars) {
        break;
      }
      assembled += line;
    }

    return assembled.trim();
  }

  /**
   * Automatically extracts and summarizes facts from conversation turns
   */
  public summarizeAndStoreDialogue(userText: string, aiText: string): void {
    const lower = userText.toLowerCase();
    // Check if user stated a preference or fact
    if (lower.startsWith("my name is") || lower.includes("i prefer") || lower.includes("i like") || lower.includes("remember that")) {
      const fact = userText.length > 200 ? userText.slice(0, 197) + "..." : userText;
      this.addMemory("profile", "User Stated Fact", fact, ["learned", "preference"]);
    } else if (userText.length > 50 && !lower.startsWith("hi") && !lower.startsWith("hello")) {
      // Key project or conversation takeaway
      const title = userText.slice(0, 30) + "...";
      this.addMemory("conversation", title, userText.slice(0, 160), ["conversation_summary"]);
    }
  }
}

export const memoryBrain = MemoryBrain.getInstance();
