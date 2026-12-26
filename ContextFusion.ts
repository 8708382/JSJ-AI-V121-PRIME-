export class ContextFusion {
  public fuseContext(memories: string[], agentOutputs: string[], internetResults: string[]): string {
    let contextStr = "=== NEXUS COGNITIVE FUSION DATA ===\n";
    
    if (memories && memories.length > 0) {
      contextStr += "◆ SEMANTIC EPISODIC MEMORIES:\n";
      memories.forEach((m, i) => {
        contextStr += ` [Mem #${i + 1}] ${m}\n`;
      });
    }

    if (internetResults && internetResults.length > 0) {
      contextStr += "\n◆ REAL-TIME INTERNET GROUNDING:\n";
      internetResults.forEach((res, i) => {
        contextStr += ` [Search #${i + 1}] ${res}\n`;
      });
    }

    if (agentOutputs && agentOutputs.length > 0) {
      contextStr += "\n◆ RECURRENT AGENT SWARM SUMMARIES:\n";
      agentOutputs.forEach((out, i) => {
        contextStr += ` [Agent #${i + 1}] ${out}\n`;
      });
    }

    contextStr += "\n===================================";
    return contextStr;
  }
}
