import { NexusAction } from "../typesv40";

export class DecisionEngine {
  public decideAction(objective: string): NexusAction[] {
    const actions: NexusAction[] = [];
    const query = objective.toLowerCase();

    // 1. Check for search intent
    if (query.includes("search") || query.includes("news") || query.includes("trend") || query.includes("google") || query.includes("find") || query.includes("web")) {
      actions.push({
        id: "act_search",
        type: "search",
        label: "Live Internet Query",
        confidence: 0.95,
        parameters: { q: objective }
      });
    }

    // 2. Check for speech / audio translation intent
    if (query.includes("voice") || query.includes("speech") || query.includes("clone") || query.includes("audio") || query.includes("podcast") || query.includes("speak") || query.includes("emotion")) {
      actions.push({
        id: "act_voice",
        type: "voice",
        label: "Speech Synthesis & Emotion Analyzer",
        confidence: 0.92,
        parameters: { text: objective }
      });
    }

    // 3. Check for creative generation intent
    if (query.includes("image") || query.includes("logo") || query.includes("banner") || query.includes("video") || query.includes("generate") || query.includes("poster") || query.includes("creative")) {
      actions.push({
        id: "act_creative",
        type: "creative",
        label: "AI Studio Synthesis Engine",
        confidence: 0.94,
        parameters: { prompt: objective }
      });
    }

    // 4. Default to standard core agent swarm
    actions.push({
      id: "act_agent_coordination",
      type: "agent",
      label: "Nexus Agent Coordination Loop",
      confidence: 0.89,
      parameters: { objective }
    });

    // 5. Always include security audit and learning
    actions.push({
      id: "act_sec_audit",
      type: "security",
      label: "Real-time Policy Compliance & Encryption",
      confidence: 0.99,
      parameters: { auditOnly: true }
    });

    actions.push({
      id: "act_evolution_learn",
      type: "learning",
      label: "Interactive Pattern Induction",
      confidence: 0.91,
      parameters: { content: objective }
    });

    return actions;
  }
}
