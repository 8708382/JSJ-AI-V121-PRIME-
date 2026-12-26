export interface MemoryFact {
  id: string;
  fact: string;
  category: "user_info" | "system_rules" | "milestones" | "custom";
  strength: number; // 0.0 to 1.0 reinforcement degree
  createdDate: string;
}

export class LongTermMemory {
  private facts: MemoryFact[] = [];

  constructor() {
    this.facts = [
      {
        id: "lt_1",
        fact: "Owner of the platform is Sohil Sir (Sohil Boss). He appreciates extreme responsiveness, Urdu greetings, high quality and beautiful design layouts.",
        category: "user_info",
        strength: 1.0,
        createdDate: new Date().toISOString()
      },
      {
        id: "lt_2",
        fact: "The application is currently in v39: Multimodal Brain X. Focus is on SaaS authentication, subscription engines, billing logs, and self-reflection.",
        category: "system_rules",
        strength: 0.95,
        createdDate: new Date().toISOString()
      },
      {
        id: "lt_3",
        fact: "JSJ AI has achieved significant milestones: v35 Autonomous Agent, v36 Vision Fusion, v37 OmniConnect, v38 Video Studio Pro.",
        category: "milestones",
        strength: 0.9,
        createdDate: new Date().toISOString()
      }
    ];
  }

  public getFacts(): MemoryFact[] {
    return this.facts;
  }

  public addFact(factText: string, category: "user_info" | "system_rules" | "milestones" | "custom"): MemoryFact {
    const newFact: MemoryFact = {
      id: "fact_" + Math.random().toString(36).substr(2, 9),
      fact: factText,
      category,
      strength: 0.8,
      createdDate: new Date().toISOString()
    };
    this.facts.unshift(newFact);
    return newFact;
  }

  public reinforceFact(id: string) {
    const fact = this.facts.find(f => f.id === id);
    if (fact) {
      fact.strength = Math.min(1.0, fact.strength + 0.05);
    }
  }

  public forgetFact(id: string) {
    this.facts = this.facts.filter(f => f.id !== id);
  }

  public serialize(): string {
    return JSON.stringify(this.facts, null, 2);
  }
}
