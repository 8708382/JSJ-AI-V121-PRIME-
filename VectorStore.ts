export interface VectorRecord {
  id: string;
  text: string;
  vector: number[];
  metadata: Record<string, any>;
}

export class VectorStore {
  private store: VectorRecord[] = [];

  constructor() {
    this.seedDefaultVectors();
  }

  private seedDefaultVectors() {
    // Standard mock vectors (10 dimensions for lightweight client calculation)
    this.store = [
      {
        id: "v_1",
        text: "Sohil Sir is the absolute owner, creator, and lead executive of JSJ AI platforms.",
        vector: [0.9, 0.1, 0.05, 0.3, 0.2, 0.1, 0.05, 0.4, 0.8, 0.15],
        metadata: { category: "profile", importance: "critical" }
      },
      {
        id: "v_2",
        text: "JSJ AI Video Studio Pro enables generative cinematic transitions and talking avatars.",
        vector: [0.1, 0.85, 0.8, 0.1, 0.05, 0.1, 0.9, 0.2, 0.1, 0.05],
        metadata: { category: "video", version: "38.0" }
      },
      {
        id: "v_3",
        text: "SaaS platform billing logs must map subscription tiers: Free, Pro, and custom Enterprise.",
        vector: [0.15, 0.1, 0.15, 0.9, 0.85, 0.8, 0.15, 0.1, 0.2, 0.88],
        metadata: { category: "billing", table: "pricing_plans" }
      },
      {
        id: "v_4",
        text: "Agent Swarm Systems deploy Research, Code, Media, and Business controllers in coordination.",
        vector: [0.3, 0.4, 0.3, 0.2, 0.1, 0.95, 0.4, 0.85, 0.3, 0.2],
        metadata: { category: "swarm", module: "SwarmCoordinator" }
      }
    ];
  }

  /**
   * Helper: compute cosine similarity of 2 vectors
   */
  public cosineSimilarity(a: number[], b: number[]): number {
    const len = Math.min(a.length, b.length);
    if (len === 0) return 0;
    
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < len; i++) {
      dotProduct += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  /**
   * Helper: Local text-token overlap similarity score (acts as fallback or enhancement)
   */
  public jaccardSimilarity(text1: string, text2: string): number {
    const s1 = new Set(text1.toLowerCase().split(/\s+/));
    const s2 = new Set(text2.toLowerCase().split(/\s+/));
    
    const intersection = new Set([...s1].filter(x => s2.has(x)));
    const union = new Set([...s1, ...s2]);
    
    return union.size === 0 ? 0 : intersection.size / union.size;
  }

  /**
   * Add a vector record to the store
   */
  public addRecord(record: VectorRecord) {
    this.store.push(record);
  }

  /**
   * Get closest match by vector similarity OR token-based text similarity
   */
  public searchNearest(queryText: string, targetVector?: number[], limit = 3): {
    record: VectorRecord;
    score: number;
    method: "vector_cosine" | "text_token";
  }[] {
    const results: { record: VectorRecord; score: number; method: "vector_cosine" | "text_token" }[] = [];

    for (const rec of this.store) {
      if (targetVector && targetVector.length > 0 && rec.vector.length > 0) {
        const score = this.cosineSimilarity(targetVector, rec.vector);
        results.push({ record: rec, score, method: "vector_cosine" });
      } else {
        // Fallback to text similarity matching
        const score = this.jaccardSimilarity(queryText, rec.text);
        results.push({ record: rec, score, method: "text_token" });
      }
    }

    // Sort descending by score
    return results.sort((a, b) => b.score - a.score).slice(0, limit);
  }

  /**
   * Fetches real high-fidelity embedding from `/api/v39/embed` or falls back gracefully
   */
  public async getEmbeddingVector(text: string, customApiKey?: string): Promise<number[]> {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (customApiKey) headers["x-gemini-api-key"] = customApiKey;

      const response = await fetch("/api/v39/embed", {
        method: "POST",
        headers,
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error("Embedding endpoint error");
      }

      const data = await response.json();
      return data.embedding;
    } catch (e) {
      console.warn("[VectorStore] API embedding failed. Generating synthesized vector:", e);
      // Synthesize a deterministic pseudo-vector based on char codes
      const vec: number[] = new Array(10).fill(0);
      for (let i = 0; i < text.length; i++) {
        vec[i % 10] += (text.charCodeAt(i) % 100) / 1000;
      }
      // Normalize vector
      const mag = Math.sqrt(vec.reduce((sum, val) => sum + val * val, 0));
      return mag === 0 ? vec : vec.map(v => v / mag);
    }
  }

  public getAll(): VectorRecord[] {
    return this.store;
  }
}
