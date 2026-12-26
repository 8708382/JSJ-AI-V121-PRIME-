export interface AllocNode {
  name: string; // long_term, episodic, semantic, vector
  sizeKB: number;
  count: number;
  fillPercent: number;
}

export class MemoryAnalytics {
  private allocations: AllocNode[] = [
    { name: "Long-Term Memory Store", sizeKB: 142, count: 54, fillPercent: 12.5 },
    { name: "Episodic Narratives List", sizeKB: 1240, count: 284, fillPercent: 44.2 },
    { name: "Semantic Relationship Graph", sizeKB: 68, count: 32, fillPercent: 5.4 },
    { name: "High-Fidelity Vector Store", sizeKB: 840, count: 1200, fillPercent: 32.8 }
  ];

  public getAllocations(): AllocNode[] {
    return this.allocations;
  }
}
