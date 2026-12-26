import { LongTermMemory, MemoryFact } from "./LongTermMemory";
import { EpisodicMemory, Episode } from "./EpisodicMemory";
import { SemanticMemory, SemanticConcept } from "./SemanticMemory";
import { VectorStore } from "./VectorStore";

export interface IntegratedSearchResults {
  longTermMatches: MemoryFact[];
  episodicMatches: Episode[];
  semanticMatches: SemanticConcept[];
  vectorMatches: any[];
}

export class MemoryIndexer {
  private longTerm: LongTermMemory;
  private episodic: EpisodicMemory;
  private semantic: SemanticMemory;
  private vectorStore: VectorStore;

  constructor() {
    this.longTerm = new LongTermMemory();
    this.episodic = new EpisodicMemory();
    this.semantic = new SemanticMemory();
    this.vectorStore = new VectorStore();
  }

  public getLongTerm() { return this.longTerm; }
  public getEpisodic() { return this.episodic; }
  public getSemantic() { return this.semantic; }
  public getVectorStore() { return this.vectorStore; }

  /**
   * Search across all memory databases.
   */
  public async searchAll(query: string, customApiKey?: string): Promise<IntegratedSearchResults> {
    const queryLower = query.toLowerCase();

    // 1. Local sub-string keyword mapping over longTerm memory
    const longTermMatches = this.longTerm.getFacts().filter(f => 
      f.fact.toLowerCase().includes(queryLower) || f.category.toLowerCase().includes(queryLower)
    );

    // 2. Chronological matches in Episodic memory
    const episodicMatches = this.episodic.getEpisodes().filter(e => 
      e.eventName.toLowerCase().includes(queryLower) || e.description.toLowerCase().includes(queryLower)
    );

    // 3. Concept matches in Semantic memory
    const semanticMatches = this.semantic.getConcepts().filter(c => 
      c.tag.toLowerCase().includes(queryLower) || c.definition.toLowerCase().includes(queryLower) || c.relations.some(r => r.toLowerCase().includes(queryLower))
    );

    // 4. Heavy numerical vector similarity search if embedding matches are needed
    const embeddingVec = await this.vectorStore.getEmbeddingVector(query, customApiKey);
    const vectorMatches = this.vectorStore.searchNearest(query, embeddingVec, 2);

    return {
      longTermMatches,
      episodicMatches,
      semanticMatches,
      vectorMatches
    };
  }

  /**
   * Create automated associations: take episodic actions and write them to permanent long-term insights.
   */
  public compileAssociations() {
    // Look at episodic timeline, extract active agents, and reinforce knowledge base
    const userEpisodes = this.episodic.getEpisodes().filter(e => e.agentRole === "User");
    if (userEpisodes.length > 3) {
      this.longTerm.addFact(
        `Automated Indexer Node: User has generated more than 3 active sessions in this thread. Category: habits.`,
        "custom"
      );
    }
  }
}
