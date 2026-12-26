export interface Episode {
  id: string;
  eventName: string;
  agentRole: "ResearchAgent" | "CodingAgent" | "MediaAgent" | "BusinessAgent" | "User" | "System";
  description: string;
  timestamp: string;
  metadata: Record<string, any>;
}

export class EpisodicMemory {
  private episodes: Episode[] = [];

  constructor() {
    this.seedEpisodes();
  }

  private seedEpisodes() {
    this.episodes = [
      {
        id: "ep_1",
        eventName: "Platform Evolution Milestone",
        agentRole: "System",
        description: "Evolved successfully from v38 Video Studio to v39 Multimodal Brain X under Sohil Sir's oversight.",
        timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        metadata: { version: "39.0", codebase: "stable" }
      },
      {
        id: "ep_2",
        eventName: "Cognitive Inquiry",
        agentRole: "User",
        description: "Inquired about advanced multi-agent orchestrations and billing logs integrations.",
        timestamp: new Date(Date.now() - 1800000).toISOString(), // 30 mins ago
        metadata: { channel: "chat_thread", uiTab: "Multimodal Brain" }
      }
    ];
  }

  public getEpisodes(): Episode[] {
    return this.episodes;
  }

  public recordEpisode(eventName: string, agentRole: Episode["agentRole"], description: string, metadata: Record<string, any> = {}) {
    const episode: Episode = {
      id: "ep_" + Math.random().toString(36).substr(2, 9),
      eventName,
      agentRole,
      description,
      timestamp: new Date().toISOString(),
      metadata
    };
    this.episodes.unshift(episode);
    return episode;
  }

  public clearAll() {
    this.episodes = [];
  }
}
