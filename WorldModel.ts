export interface WorldEntity {
  id: string;
  name: string;
  type: string;
  status: string;
  attributes: Record<string, any>;
}

export interface EnvironmentalConstraint {
  id: string;
  rule: string;
  severity: "low" | "medium" | "high";
  active: boolean;
}

export class WorldModel {
  private entities: Map<string, WorldEntity> = new Map();
  private constraints: EnvironmentalConstraint[] = [];
  private lastUpdate: string = new Date().toISOString();

  constructor() {
    this.initializeDefaultEntities();
  }

  private initializeDefaultEntities() {
    // Boilerplate entities to represent SaaS environment
    const defaultEntities: WorldEntity[] = [
      {
        id: "sys_core",
        name: "Cognitive Core v39",
        type: "system",
        status: "OPTIMAL",
        attributes: { temperature: "38C", load: "12%", uptime: "99.999%" }
      },
      {
        id: "memory_bank",
        name: "Memory Network 3.0",
        type: "storage",
        status: "ACTIVE",
        attributes: { indexedItems: 1420, vectors: 256, syncState: "In-Sync" }
      },
      {
        id: "billing_server",
        name: "Billing & Subscription Hub",
        type: "platform",
        status: "SECURE",
        attributes: { currentTier: "Pro", monthlyUsage: "48%" }
      }
    ];

    defaultEntities.forEach(e => this.entities.set(e.id, e));

    this.constraints = [
      { id: "c1", rule: "API key must be configured for extreme actions", severity: "high", active: true },
      { id: "c2", rule: "Agent task recursion depth holds max 5 cycles", severity: "medium", active: true },
      { id: "c3", rule: "Audit log must register all agent transitions", severity: "high", active: true }
    ];
  }

  public getEntities(): WorldEntity[] {
    return Array.from(this.entities.values());
  }

  public getConstraints(): EnvironmentalConstraint[] {
    return this.constraints;
  }

  public addEntity(entity: WorldEntity) {
    this.entities.set(entity.id, entity);
    this.lastUpdate = new Date().toISOString();
  }

  public updateEntityStatus(id: string, status: string, attributes?: Record<string, any>) {
    const existing = this.entities.get(id);
    if (existing) {
      existing.status = status;
      if (attributes) {
        existing.attributes = { ...existing.attributes, ...attributes };
      }
      this.lastUpdate = new Date().toISOString();
    }
  }

  /**
   * Predicts the outcome of a swarm agent executing a specific command in this world context
   */
  public predictOutcome(action: string, context: Record<string, any>): {
    success: boolean;
    predictedStateSuffix: string;
    violatedConstraints: string[];
    confidence: number;
    resourceImpact: string;
  } {
    const violated: string[] = [];
    let confidence = 0.92;

    // Evaluate high level constraints
    if (action.toLowerCase().includes("delete") || action.toLowerCase().includes("purge")) {
      confidence = 0.75;
    }

    if (this.constraints.some(c => c.active && c.id === "c1" && !context.hasApiKey)) {
      violated.push("API Key configuration is missing for heavy multi-agent queries.");
    }

    const estimatedUsage = action.toLowerCase().includes("video") ? "High (Veo/Lyria Core loops)" : "Minimal CPU/Token usage";

    return {
      success: violated.length === 0,
      predictedStateSuffix: violated.length === 0 ? "STATE_STABLE" : "STATE_BLOCKED",
      violatedConstraints: violated,
      confidence,
      resourceImpact: estimatedUsage
    };
  }

  public serializeState(): string {
    return JSON.stringify({
      entities: this.getEntities(),
      constraints: this.constraints,
      lastUpdate: this.lastUpdate
    }, null, 2);
  }
}
