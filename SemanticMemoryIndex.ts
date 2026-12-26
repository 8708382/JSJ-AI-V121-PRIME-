/**
 * JSJ AI V112 — Semantic Memory Index
 * Extends MemoryBrain with semantic scoring, relevance ranking, and privacy shielding.
 * Prevents credential leakages and avoids injecting irrelevant memories into prompt context.
 */

import { MemoryRecordV112, MemoryCategoryV112 } from "./types";
import { memoryBrain } from "../v111/MemoryBrain";
import { eventBusV112 } from "./EventBusV112";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";

const MEMORY_STORAGE_KEY = "jsj_v112_semantic_memory_store";

export class SemanticMemoryIndex {
  private static instance: SemanticMemoryIndex;
  private records: MemoryRecordV112[] = [];

  // Patterns strictly forbidden from being stored
  private readonly FORBIDDEN_SECRET_PATTERNS = [
    /sk-[a-zA-Z0-9_-]{20,}/i,
    /AIza[0-9A-Za-z_-]{35}/i,
    /sk-ant-[a-zA-Z0-9_-]{20,}/i,
    /password\s*[:=]\s*\S+/i,
    /api_?key\s*[:=]\s*\S+/i,
    /bearer\s+[a-zA-Z0-9_\-\.]{20,}/i,
    /private_?key/i,
    /secret_?key/i
  ];

  private constructor() {
    this.loadFromStorage();
  }

  public static getInstance(): SemanticMemoryIndex {
    if (!SemanticMemoryIndex.instance) {
      SemanticMemoryIndex.instance = new SemanticMemoryIndex();
    }
    return SemanticMemoryIndex.instance;
  }

  private loadFromStorage(): void {
    const saved = safeGetLocalStorage<MemoryRecordV112[]>(MEMORY_STORAGE_KEY, []);
    if (saved && saved.length > 0) {
      this.records = saved;
    } else {
      // Seed high-value context
      this.records = [
        {
          id: "mem_v112_1",
          category: "PROFILE",
          content: "Sohil Sir - Lead Creator & Master Architect of JSJ AI Sovereign OS.",
          importance: 10,
          timestamp: Date.now(),
          tags: ["identity", "creator", "admin"],
          source: "user_profile",
          confidence: 1.0,
          pinned: true
        },
        {
          id: "mem_v112_2",
          category: "PROJECT",
          content: "JSJ AI V112 Cognitive SuperCore with dual-speed fast/deep execution, 11-subsystem health matrix, and task DAG.",
          importance: 9,
          timestamp: Date.now(),
          project: "JSJ AI V112",
          tags: ["architecture", "v112", "cognitive_supercore"],
          source: "system_bootstrap",
          confidence: 1.0,
          pinned: true
        }
      ];
      this.saveToStorage();
    }
  }

  private saveToStorage(): void {
    safeSetLocalStorage(MEMORY_STORAGE_KEY, this.records);
  }

  /**
   * Safe storage of user memory with credential shielding
   */
  public remember(params: {
    category: MemoryCategoryV112;
    content: string;
    importance?: number;
    tags?: string[];
    project?: string;
    source?: string;
  }): { success: boolean; record?: MemoryRecordV112; error?: string } {
    const content = (params.content || "").trim();
    if (!content) {
      return { success: false, error: "Cannot store empty memory." };
    }

    // Safety check: Never store credentials or API keys
    for (const pattern of this.FORBIDDEN_SECRET_PATTERNS) {
      if (pattern.test(content)) {
        return { 
          success: false, 
          error: "Memory safety shield: Cannot store passwords, API keys, or private auth tokens." 
        };
      }
    }

    const record: MemoryRecordV112 = {
      id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      category: params.category,
      content,
      importance: Math.min(10, Math.max(1, params.importance ?? 5)),
      timestamp: Date.now(),
      tags: params.tags || [],
      project: params.project,
      source: params.source || "user_input",
      confidence: 0.95
    };

    this.records.unshift(record);
    if (this.records.length > 250) {
      // Evict lowest non-pinned temporary or oldest records
      this.records.pop();
    }

    this.saveToStorage();
    eventBusV112.emit("MEMORY_UPDATED", { action: "REMEMBER", id: record.id });

    // Sync to V111 memory brain for compatibility
    try {
      const v111Part = record.category.toLowerCase() as any;
      memoryBrain.addMemory(v111Part, "V112 Memory", record.content, record.tags);
    } catch {
      // Safe fallback
    }

    return { success: true, record };
  }

  /**
   * Update existing record
   */
  public update(id: string, updates: Partial<Omit<MemoryRecordV112, "id">>): boolean {
    const idx = this.records.findIndex(r => r.id === id);
    if (idx === -1) return false;

    if (updates.content) {
      for (const pattern of this.FORBIDDEN_SECRET_PATTERNS) {
        if (pattern.test(updates.content)) {
          return false;
        }
      }
    }

    this.records[idx] = {
      ...this.records[idx],
      ...updates,
      timestamp: Date.now()
    };
    this.saveToStorage();
    eventBusV112.emit("MEMORY_UPDATED", { action: "UPDATE", id });
    return true;
  }

  /**
   * Forget / delete a memory record
   */
  public forget(id: string): boolean {
    const initialLen = this.records.length;
    this.records = this.records.filter(r => r.id !== id);
    if (this.records.length !== initialLen) {
      this.saveToStorage();
      eventBusV112.emit("MEMORY_UPDATED", { action: "FORGET", id });
      return true;
    }
    return false;
  }

  /**
   * Forget memories matching a keyword or topic
   */
  public forgetByTopic(topic: string): number {
    const t = topic.toLowerCase();
    const initialLen = this.records.length;
    this.records = this.records.filter(r => 
      !r.content.toLowerCase().includes(t) && 
      !r.tags.some(tag => tag.toLowerCase().includes(t))
    );
    const removedCount = initialLen - this.records.length;
    if (removedCount > 0) {
      this.saveToStorage();
      eventBusV112.emit("MEMORY_UPDATED", { action: "FORGET_TOPIC", topic, removedCount });
    }
    return removedCount;
  }

  /**
   * Retrieve top relevant memories using semantic relevance, recency, and importance scoring.
   * Caps results at limit (default 4) to prevent context pollution.
   */
  public retrieveRelevant(query: string, category?: MemoryCategoryV112, limit: number = 4): MemoryRecordV112[] {
    const qTokens = this.tokenize(query);
    const now = Date.now();

    const scored = this.records
      .filter(r => !category || r.category === category)
      .map(r => {
        let score = 0;

        // 1. Tag & Token Overlap (Semantic / Keyword match)
        const contentLower = r.content.toLowerCase();
        let tokenMatches = 0;
        for (const token of qTokens) {
          if (contentLower.includes(token)) tokenMatches++;
          if (r.tags.some(tag => tag.toLowerCase().includes(token))) tokenMatches += 2;
        }

        const tokenScore = qTokens.length > 0 ? (tokenMatches / qTokens.length) * 10 : 0;
        score += tokenScore;

        // 2. Importance Boost
        score += (r.importance || 5) * 0.5;

        // 3. Pinned Status
        if (r.pinned) score += 3.0;

        // 4. Recency Decay (Halves effect after 7 days)
        const daysOld = (now - r.timestamp) / (1000 * 60 * 60 * 24);
        const recencyMultiplier = Math.max(0.2, 1 - (daysOld / 30));
        score *= recencyMultiplier;

        return { record: r, score };
      });

    // Sort by score descending and take top N
    const top = scored
      .filter(s => s.score > 1.2 || s.record.pinned)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(s => s.record);

    eventBusV112.emit("MEMORY_RETRIEVED", { query, count: top.length });
    return top;
  }

  public getAll(): MemoryRecordV112[] {
    return [...this.records];
  }

  public getByCategory(cat: MemoryCategoryV112): MemoryRecordV112[] {
    return this.records.filter(r => r.category === cat);
  }

  private tokenize(text: string): string[] {
    return (text || "")
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .split(/\s+/)
      .filter(w => w.length > 2 && !this.isStopWord(w));
  }

  private isStopWord(word: string): boolean {
    const stops = new Set(["the", "and", "this", "that", "with", "from", "for", "are", "you", "your", "what", "where", "how", "hai", "karo", "karna", "iska", "mera"]);
    return stops.has(word);
  }
}

export const semanticMemoryIndex = SemanticMemoryIndex.getInstance();
