export class PatternAnalyzer {
  public analyzeText(input: string): { keywords: string[]; category: string; complexityScore: number } {
    const keywords: string[] = [];
    const text = input.toLowerCase();

    if (text.includes("secure") || text.includes("audit") || text.includes("key")) {
      keywords.push("Security", "Vault", "Audit Trail");
    }
    if (text.includes("image") || text.includes("creative") || text.includes("video")) {
      keywords.push("Creative Studio", "Media Synthesis");
    }
    if (text.includes("database") || text.includes("postgres") || text.includes("sql") || text.includes("schema")) {
      keywords.push("Durable Storage", "PostgreSQL");
    }

    let category = "General Ingress Query";
    if (keywords.length > 0) {
      category = `System ${keywords[0]} Vector`;
    }

    return {
      keywords,
      category,
      complexityScore: Math.min(100, Math.max(10, input.length * 0.3 + keywords.length * 15))
    };
  }
}
