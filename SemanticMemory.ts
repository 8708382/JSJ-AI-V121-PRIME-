export interface SemanticConcept {
  id: string;
  tag: string;
  definition: string;
  relations: string[];
}

export class SemanticMemory {
  private concepts: SemanticConcept[] = [];

  constructor() {
    this.concepts = [
      {
        id: "sem_1",
        tag: "gemini-3.5-flash",
        definition: "Lightweight, blazing fast multitask text model suited for high-speed multi-agent interactions, basic summaries, and translations.",
        relations: ["SaaS API", "Fast Response"]
      },
      {
        id: "sem_2",
        tag: "veo-3.1-lite-generate-preview",
        definition: "Generative video synthesis model supporting landscape and portrait clips (720p/1080p) under custom frame controls.",
        relations: ["Video Studio Pro", "Creative media"]
      },
      {
        id: "sem_3",
        tag: "Self-Reflection Core",
        definition: "A system wherein secondary LLM passes critique generated outputs before serving the primary workspace layer.",
        relations: ["ReflectionEngine", "ReasoningSupervisor"]
      },
      {
        id: "sem_4",
        tag: "Multi-Agent Swarm Swarms",
        definition: "Multiple specialized software roles targeting narrow objectives, reporting outcomes back to a central coordinator.",
        relations: ["SwarmCoordinator", "PlannerEngine"]
      }
    ];
  }

  public getConcepts(): SemanticConcept[] {
    return this.concepts;
  }

  public addConcept(tag: string, definition: string, relations: string[] = []): SemanticConcept {
    const concept: SemanticConcept = {
      id: "sem_" + Math.random().toString(36).substr(2, 9),
      tag,
      definition,
      relations
    };
    this.concepts.push(concept);
    return concept;
  }

  public queryConcept(tag: string): SemanticConcept | undefined {
    return this.concepts.find(c => c.tag.toLowerCase().includes(tag.toLowerCase()));
  }
}
