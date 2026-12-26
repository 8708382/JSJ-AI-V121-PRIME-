import { LongTermMemory } from "./LongTermMemory";
import { EpisodicMemory } from "./EpisodicMemory";
import { SemanticMemory } from "./SemanticMemory";
import { VectorStore } from "./VectorStore";

export class MemoryFusion {
  private longTerm: LongTermMemory;
  private episodic: EpisodicMemory;
  private semantic: SemanticMemory;
  private vectorStore: VectorStore;

  constructor(lt: LongTermMemory, ep: EpisodicMemory, sem: SemanticMemory, vs: VectorStore) {
    this.longTerm = lt;
    this.episodic = ep;
    this.semantic = sem;
    this.vectorStore = vs;
  }

  public fuse(query: string): string[] {
    const results: string[] = [];

    // 1. Vector matching
    const vecMatched = this.vectorStore.searchVector(query, 1);
    if (vecMatched.length > 0) {
      results.push(`[Semantic Vector Match] ${vecMatched[0].text} (Match score: ${Math.round(vecMatched[0].score * 100)}%)`);
    }

    // 2. LongTerm priority traits
    const sortedFacts = this.longTerm.getFacts()
      .filter(f => f.importance >= 8);
    if (sortedFacts.length > 0) {
      results.push(`[Pre-empted Fact Traits] ${sortedFacts[0].fact}`);
    }

    // 3. Episodic narratives
    const episodes = this.episodic.getEpisodes();
    if (episodes.length > 0) {
      results.push(`[System Episodic Recall] Recalling: "${episodes[episodes.length - 1].narrative}" during ${episodes[episodes.length - 1].name}`);
    }

    return results;
  }
}
