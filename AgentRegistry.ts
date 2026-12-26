import { IAgent, CodingAgent, ResearchAgent, ImageAgent, DeviceAgent, BusinessAgent } from "../agents/SpecialistAgents";

export class AgentRegistry {
  private static instance: AgentRegistry;
  private agents: Map<string, IAgent> = new Map();

  private constructor() {
    this.register(new CodingAgent());
    this.register(new ResearchAgent());
    this.register(new ImageAgent());
    this.register(new DeviceAgent());
    this.register(new BusinessAgent());
  }

  public static getInstance(): AgentRegistry {
    if (!AgentRegistry.instance) {
      AgentRegistry.instance = new AgentRegistry();
    }
    return AgentRegistry.instance;
  }

  public register(agent: IAgent): void {
    this.agents.set(agent.id, agent);
  }

  public get(id: string): IAgent {
    const agent = this.agents.get(id);
    if (!agent) {
      // Fallback default agent
      return this.agents.get("coding")!;
    }
    return agent;
  }

  public getAll(): IAgent[] {
    return Array.from(this.agents.values());
  }

  public getByCapability(capability: string): IAgent[] {
    return this.getAll().filter(a => a.capabilities.includes(capability));
  }
}
