export interface ExtractedPattern {
  id: string;
  pattern: string;
  confidence: number;
  frequency: number;
  optimizedPrompt: string;
}

export class LearningCore {
  private patterns: ExtractedPattern[] = [
    {
      id: "pat_sohil",
      pattern: 'User frequently starts tasks with high-priority "authenticated code summaries" addressed to Sohil Sir.',
      confidence: 0.98,
      frequency: 14,
      optimizedPrompt: "When writing summaries, strictly adopt the respectful style: prepend 'Prostrations to Sohil Sir', format with precise audit marks and security trail verification."
    },
    {
      id: "pat_charts",
      pattern: "Prefers visual Recharts dashboards or D3-driven layouts over plaintext bullet lists.",
      confidence: 0.92,
      frequency: 8,
      optimizedPrompt: "Always embed visual statistics widgets with gradient area charts to show systemic processing metrics."
    }
  ];

  public getPatterns(): ExtractedPattern[] {
    return this.patterns;
  }

  public learnFromInteraction(text: string): ExtractedPattern | null {
    const query = text.toLowerCase();
    
    if (query.includes("sohil") && query.includes("sir")) {
      const p = this.patterns.find(x => x.id === "pat_sohil");
      if (p) {
        p.frequency++;
        return p;
      }
    }

    if (query.includes("chart") || query.includes("graph") || query.includes("dashboard")) {
      const p = this.patterns.find(x => x.id === "pat_charts");
      if (p) {
        p.frequency++;
        return p;
      }
    }

    return null;
  }
}
