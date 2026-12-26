import { Memory2Block, MemoryContextMatch } from "../types/v110";

export class MemoryIntelligenceEngine {
  /**
   * Evaluates memory importance based on content semantics
   */
  public static calculateDefaultImportance(key: string, value: string): number {
    const text = (key + " " + value).toLowerCase();
    if (text.includes("password") || text.includes("secret") || text.includes("deadline") || text.includes("identity") || text.includes("lead") || text.includes("family")) {
      return 9;
    }
    if (text.includes("project") || text.includes("architecture") || text.includes("prefer") || text.includes("dialect") || text.includes("sohil")) {
      return 8;
    }
    if (text.includes("reminder") || text.includes("call") || text.includes("grocery") || text.includes("meeting")) {
      return 6;
    }
    return 4;
  }

  /**
   * Cleans up expired temporary memories
   */
  public static purgeExpiredMemories(memories: Memory2Block[]): Memory2Block[] {
    const now = new Date();
    return memories.filter(m => {
      if (m.expiryType === "permanent") return true;
      if (!m.expiresAt) return true;
      const expiryDate = new Date(m.expiresAt);
      return expiryDate > now;
    });
  }

  /**
   * Context Ranking Engine:
   * Searches, matches and ranks stored memory blocks against user query
   */
  public static searchAndRankContext(
    query: string,
    memories: Memory2Block[],
    limit = 3
  ): {
    rankedMatches: MemoryContextMatch[];
    contextString: string;
    hasRelevantContext: boolean;
  } {
    if (!query || memories.length === 0) {
      return { rankedMatches: [], contextString: "", hasRelevantContext: false };
    }

    const cleanQuery = query.toLowerCase();
    const queryTokens = cleanQuery
      .replace(/[^\w\s]/gi, "")
      .split(/\s+/)
      .filter(t => t.length > 2);

    const matches: MemoryContextMatch[] = [];

    for (const mem of memories) {
      const memText = (mem.key + " " + mem.value).toLowerCase();
      let matchCount = 0;

      // Exact substring boost
      if (memText.includes(cleanQuery) || cleanQuery.includes(mem.key.toLowerCase())) {
        matchCount += 4;
      }

      // Token overlap
      for (const token of queryTokens) {
        if (memText.includes(token)) {
          matchCount += 1.5;
        }
      }

      if (matchCount > 0) {
        // Importance weighting (1-10) and Confidence factor (0-100)
        const importanceWeight = (mem.importance || 5) / 10;
        const confidenceWeight = (mem.confidence || 90) / 100;
        
        // Base relevance formula
        const rawScore = (matchCount / (queryTokens.length || 1)) * 50;
        const finalScore = Math.min(
          99,
          Math.round(rawScore * 0.5 + importanceWeight * 30 + confidenceWeight * 20)
        );

        if (finalScore >= 35) {
          matches.push({
            memory: mem,
            relevanceScore: finalScore,
            matchReason: `Matched keywords in [${mem.key}] (Importance: ${mem.importance}/10)`
          });
        }
      }
    }

    // Sort by highest relevance score
    matches.sort((a, b) => b.relevanceScore - a.relevanceScore);
    const topMatches = matches.slice(0, limit);

    const contextString = topMatches
      .map(m => `[Memory ID ${m.memory.id} (${m.memory.key})]: ${m.memory.value} (Confidence: ${m.memory.confidence}%, Importance: ${m.memory.importance}/10)`)
      .join("\n");

    return {
      rankedMatches: topMatches,
      contextString,
      hasRelevantContext: topMatches.length > 0
    };
  }

  /**
   * Generates a personalized prompt preamble with injected memory context
   */
  public static injectMemoryContext(userQuery: string, memories: Memory2Block[]): {
    augmentedPrompt: string;
    matchesUsed: MemoryContextMatch[];
  } {
    const { rankedMatches, contextString, hasRelevantContext } = this.searchAndRankContext(userQuery, memories);

    if (!hasRelevantContext) {
      return { augmentedPrompt: userQuery, matchesUsed: [] };
    }

    const preamble = `[SOVEREIGN MEMORY BRAIN INJECTION - USER CONTEXT]:\n${contextString}\n\n[USER QUERY]:\n${userQuery}`;
    return {
      augmentedPrompt: preamble,
      matchesUsed: rankedMatches
    };
  }
}
