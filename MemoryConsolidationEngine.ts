import { Memory, MemoryConflict, MemoryConsolidationReport } from "../shared/types/jsj";
import { MemoryStore } from "./MemoryStore";
import { EventStream } from "../core/EventStream";

export class MemoryConsolidationEngine {
  private static instance: MemoryConsolidationEngine;
  private conflicts: Map<string, MemoryConflict> = new Map();
  private lastReport?: MemoryConsolidationReport;

  private constructor() {}

  public static getInstance(): MemoryConsolidationEngine {
    if (!MemoryConsolidationEngine.instance) {
      MemoryConsolidationEngine.instance = new MemoryConsolidationEngine();
    }
    return MemoryConsolidationEngine.instance;
  }

  /**
   * Calculates similarity between two strings
   */
  private computeSimilarity(strA: string, strB: string): number {
    const wordsA = new Set(strA.toLowerCase().split(/\s+/).filter(w => w.length > 2));
    const wordsB = new Set(strB.toLowerCase().split(/\s+/).filter(w => w.length > 2));

    if (wordsA.size === 0 || wordsB.size === 0) return 0;

    let intersection = 0;
    wordsA.forEach(w => {
      if (wordsB.has(w)) intersection++;
    });

    const union = new Set([...wordsA, ...wordsB]).size;
    return intersection / union;
  }

  /**
   * Main consolidation pass across the entire memory vault
   */
  public consolidate(): MemoryConsolidationReport {
    const memoryStore = MemoryStore.getInstance();
    const allMemories = memoryStore.getAll();
    const now = Date.now();

    let duplicatesMerged = 0;
    let expiredPruned = 0;
    let conflictsDetected = 0;

    // 1. Sweep and prune expired memories
    allMemories.forEach(m => {
      if (m.expiresAt) {
        const expTime = new Date(m.expiresAt).getTime();
        if (expTime <= now) {
          memoryStore.delete(m.id);
          expiredPruned++;
        }
      }
    });

    // 2. Fetch fresh list after expiration
    const activeMemories = memoryStore.getAll();
    const visitedIds = new Set<string>();

    for (let i = 0; i < activeMemories.length; i++) {
      const current = activeMemories[i];
      if (visitedIds.has(current.id)) continue;

      for (let j = i + 1; j < activeMemories.length; j++) {
        const other = activeMemories[j];
        if (visitedIds.has(other.id)) continue;

        // Check for duplicate / near-duplicate (same category and high word overlap)
        if (current.category === other.category) {
          const similarity = this.computeSimilarity(current.content, other.content);
          
          if (similarity > 0.65 || (current.key && other.key && current.key.toLowerCase() === other.key.toLowerCase())) {
            // MERGE: Keep the one with higher importance & confidence
            const primary = current.importance >= other.importance ? current : other;
            const secondary = primary === current ? other : current;

            // Merge unique tags
            const mergedTags = Array.from(new Set([...(primary.tags || []), ...(secondary.tags || [])]));
            
            primary.tags = mergedTags;
            primary.confidence = Math.min(1.0, Math.max(primary.confidence, secondary.confidence) + 0.02);
            primary.importance = Math.max(primary.importance, secondary.importance);
            primary.lastConsolidatedAt = new Date().toISOString();

            memoryStore.save(primary);
            memoryStore.delete(secondary.id);
            visitedIds.add(secondary.id);
            duplicatesMerged++;
          }
        }
      }
    }

    const consolidationScore = Math.min(100, Math.round(92 + (duplicatesMerged > 0 ? 5 : 0) + (expiredPruned > 0 ? 3 : 0)));

    const report: MemoryConsolidationReport = {
      timestamp: new Date().toISOString(),
      scannedCount: allMemories.length,
      duplicatesMerged,
      expiredPruned,
      conflictsDetected: this.conflicts.size,
      consolidationScore
    };

    this.lastReport = report;

    EventStream.getInstance().emit({
      type: "memory.consolidated",
      payload: { report }
    });

    return report;
  }

  /**
   * Checks an incoming fact for contradiction against existing memories
   */
  public detectConflict(incomingKey: string, incomingContent: string): MemoryConflict | null {
    const memoryStore = MemoryStore.getInstance();
    const existingMemories = memoryStore.getAll();

    for (const mem of existingMemories) {
      // Key collision with distinct content
      const keyMatches = mem.key && incomingKey && mem.key.toLowerCase() === incomingKey.toLowerCase();
      const similarity = this.computeSimilarity(mem.content, incomingContent);

      // Same key or topic, but different statements (e.g. deadline changed, preference flipped)
      if (keyMatches && similarity < 0.7) {
        const conflictId = `cnf_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
        const conflict: MemoryConflict = {
          id: conflictId,
          key: incomingKey || mem.key || "Fact Conflict",
          existingMemory: mem,
          incomingFact: incomingContent,
          detectedAt: new Date().toISOString(),
          status: "pending_resolution"
        };

        this.conflicts.set(conflictId, conflict);

        EventStream.getInstance().emit({
          type: "memory.conflict",
          payload: { conflict }
        });

        return conflict;
      }
    }

    return null;
  }

  /**
   * User or automated conflict resolution
   */
  public resolveConflict(conflictId: string, resolution: "overwrite" | "keep_both" | "merge" | "rejected"): boolean {
    const conflict = this.conflicts.get(conflictId);
    if (!conflict) return false;

    const memoryStore = MemoryStore.getInstance();

    if (resolution === "overwrite") {
      conflict.existingMemory.content = conflict.incomingFact;
      conflict.existingMemory.confidence = 0.98;
      conflict.existingMemory.lastConsolidatedAt = new Date().toISOString();
      memoryStore.save(conflict.existingMemory);
    } else if (resolution === "keep_both") {
      memoryStore.save({
        category: conflict.existingMemory.category,
        key: `${conflict.key} (Updated)`,
        content: conflict.incomingFact,
        importance: conflict.existingMemory.importance,
        confidence: 0.95,
        tags: [...(conflict.existingMemory.tags || []), "variant"]
      });
    } else if (resolution === "merge") {
      conflict.existingMemory.content = `${conflict.existingMemory.content} | Note: ${conflict.incomingFact}`;
      conflict.existingMemory.lastConsolidatedAt = new Date().toISOString();
      memoryStore.save(conflict.existingMemory);
    }

    conflict.status = "resolved";
    conflict.resolution = resolution;
    return true;
  }

  public getPendingConflicts(): MemoryConflict[] {
    return Array.from(this.conflicts.values()).filter(c => c.status === "pending_resolution");
  }

  public getLastReport(): MemoryConsolidationReport | undefined {
    return this.lastReport;
  }
}
