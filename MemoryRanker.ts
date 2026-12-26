import { Memory, RankedMemoryResult } from "../shared/types/jsj";

export class MemoryRanker {
  private static instance: MemoryRanker;

  private constructor() {}

  public static getInstance(): MemoryRanker {
    if (!MemoryRanker.instance) {
      MemoryRanker.instance = new MemoryRanker();
    }
    return MemoryRanker.instance;
  }

  /**
   * Calculates similarity/relevance between a query and memory content
   */
  public calculateRelevance(query: string, memory: Memory): number {
    const qTerms = query.toLowerCase().split(/\s+/).filter(t => t.length > 2);
    if (qTerms.length === 0) return 0.5;

    const content = (memory.content + " " + (memory.key || "") + " " + (memory.tags || []).join(" ")).toLowerCase();
    
    let matches = 0;
    for (const term of qTerms) {
      if (content.includes(term)) {
        matches++;
      }
    }

    const termOverlap = matches / qTerms.length;
    
    // Category boost
    let categoryBoost = 0;
    if (query.toLowerCase().includes("sohil") || query.toLowerCase().includes("mera") || query.toLowerCase().includes("my")) {
      if (memory.category === "profile") categoryBoost = 0.25;
    }
    if (query.toLowerCase().includes("project") || query.toLowerCase().includes("app") || query.toLowerCase().includes("jsj")) {
      if (memory.category === "project") categoryBoost = 0.25;
    }

    return Math.min(1, Math.max(0.1, termOverlap * 0.8 + categoryBoost + 0.1));
  }

  /**
   * Computes recency decay score (1.0 for recent, tapering off)
   */
  public calculateRecency(createdAtStr: string): number {
    const createdTime = new Date(createdAtStr).getTime();
    const now = Date.now();
    const ageHours = (now - createdTime) / (1000 * 60 * 60);

    if (ageHours <= 24) return 1.0;
    if (ageHours <= 72) return 0.9;
    if (ageHours <= 168) return 0.75;
    return Math.max(0.4, 1.0 - (ageHours / 720));
  }

  /**
   * Exact V110.1 Formula:
   * Memory Score = Relevance × Importance (normalized 0-1) × Confidence × Recency
   */
  public rank(query: string, memories: Memory[]): RankedMemoryResult[] {
    const now = new Date();

    // 1. Filter out expired memories
    const validMemories = memories.filter(m => {
      if (!m.expiresAt) return true; // Permanent memory
      const exp = new Date(m.expiresAt);
      return exp.getTime() > now.getTime();
    });

    // 2. Score each memory
    const scored: RankedMemoryResult[] = validMemories.map(m => {
      const relevance = this.calculateRelevance(query, m);
      const normalizedImportance = Math.min(1, Math.max(0.1, (m.importance || 8) / 10));
      const confidence = Math.min(1, Math.max(0.1, m.confidence !== undefined ? m.confidence : 0.95));
      const recency = this.calculateRecency(m.createdAt);

      const score = Number((relevance * normalizedImportance * confidence * recency).toFixed(4));

      return {
        memory: m,
        relevance,
        recency,
        score,
        matchReason: `Relevance: ${(relevance * 100).toFixed(0)}% • Imp: ${m.importance}/10 • Conf: ${(confidence * 100).toFixed(0)}% • Recency: ${(recency * 100).toFixed(0)}%`
      };
    });

    // 3. Sort descending by highest score
    return scored.sort((a, b) => b.score - a.score);
  }
}
