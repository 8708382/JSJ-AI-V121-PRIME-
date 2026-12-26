export interface GraphNode {
  id: string;
  label: string;
  type: "User" | "Agent" | "Module" | "Feature" | "Platform";
  valency: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
  weight: number;
}

export class KnowledgeGraph {
  private nodes: Map<string, GraphNode> = new Map();
  private edges: Map<string, GraphEdge> = new Map();

  constructor() {
    this.seedDefaultKnowledge();
  }

  private seedDefaultKnowledge() {
    const defaultNodes: GraphNode[] = [
      { id: "owner_sohil", label: "Sohil Sir (Owner)", type: "User", valency: 5 },
      { id: "jsj_ai", label: "JSJ AI Platform v39", type: "Platform", valency: 8 },
      { id: "brain_core", label: "Multimodal Brain X", type: "Module", valency: 6 },
      { id: "memory_network", label: "Memory Network 3.0", type: "Module", valency: 4 },
      { id: "swarm_system", label: "Agent Swarm Coordinator", type: "Module", valency: 5 },
      { id: "auth_mgr", label: "AuthManager SaaS Layer", type: "Platform", valency: 3 },
      { id: "invoice_engine", label: "BillingEngine & Stripe Core", type: "Platform", valency: 3 },
      { id: "v38_video", label: "Video Studio Pro", type: "Feature", valency: 2 },
      { id: "copilot", label: "CodingAgent", type: "Agent", valency: 3 },
      { id: "researcher", label: "ResearchAgent", type: "Agent", valency: 3 },
    ];

    defaultNodes.forEach(n => this.nodes.set(n.id, n));

    const defaultEdges: GraphEdge[] = [
      { id: "e1", source: "owner_sohil", target: "jsj_ai", relationship: "OWNS_AND_EVOLVES", weight: 1.0 },
      { id: "e2", source: "jsj_ai", target: "brain_core", relationship: "RUNS_ON", weight: 0.95 },
      { id: "e3", source: "brain_core", target: "memory_network", relationship: "SYNCHRONIZES_WITH", weight: 0.88 },
      { id: "e4", source: "brain_core", target: "swarm_system", relationship: "DELEGATES_TO", weight: 0.92 },
      { id: "e5", source: "jsj_ai", target: "auth_mgr", relationship: "SECURED_BY", weight: 1.0 },
      { id: "e6", source: "jsj_ai", target: "invoice_engine", relationship: "MONETIZED_BY", weight: 0.8 },
      { id: "e7", source: "jsj_ai", target: "v38_video", relationship: "HOSTS_VIDEO", weight: 0.9 },
      { id: "e8", source: "swarm_system", target: "copilot", relationship: "SUPERVISES", weight: 0.85 },
      { id: "e9", source: "swarm_system", target: "researcher", relationship: "SUPERVISES", weight: 0.85 },
      { id: "e10", source: "owner_sohil", target: "invoice_engine", relationship: "SUBSCRIBED_TO_TIER", weight: 0.95 },
    ];

    defaultEdges.forEach(e => this.edges.set(e.id, e));
  }

  public getNodes(): GraphNode[] {
    return Array.from(this.nodes.values());
  }

  public getEdges(): GraphEdge[] {
    return Array.from(this.edges.values());
  }

  public addNode(node: GraphNode) {
    this.nodes.set(node.id, node);
  }

  public addEdge(edge: GraphEdge) {
    this.edges.set(edge.id, edge);
    this.incrementValency(edge.source);
    this.incrementValency(edge.target);
  }

  private incrementValency(nodeId: string) {
    const node = this.nodes.get(nodeId);
    if (node) {
      node.valency += 1;
    }
  }

  /**
   * Returns list of connected elements for any node
   */
  public queryConnections(nodeId: string): { node: GraphNode; rel: string; weight: number }[] {
    const connections: { node: GraphNode; rel: string; weight: number }[] = [];
    
    this.edges.forEach(e => {
      if (e.source === nodeId) {
        const targetNode = this.nodes.get(e.target);
        if (targetNode) {
          connections.push({ node: targetNode, rel: e.relationship, weight: e.weight });
        }
      } else if (e.target === nodeId) {
        const sourceNode = this.nodes.get(e.source);
        if (sourceNode) {
          connections.push({ node: sourceNode, rel: `INVERSE_${e.relationship}`, weight: e.weight });
        }
      }
    });

    return connections;
  }

  /**
   * Search for associative facts
   */
  public searchFacts(query: string): string[] {
    const queryLower = query.toLowerCase();
    const matches: string[] = [];

    this.edges.forEach(e => {
      const srcNode = this.nodes.get(e.source);
      const tgtNode = this.nodes.get(e.target);
      if (srcNode && tgtNode) {
        const factString = `${srcNode.label} --[${e.relationship}]--> ${tgtNode.label}`;
        if (
          factString.toLowerCase().includes(queryLower) ||
          srcNode.label.toLowerCase().includes(queryLower) ||
          tgtNode.label.toLowerCase().includes(queryLower) ||
          e.relationship.toLowerCase().includes(queryLower)
        ) {
          matches.push(factString);
        }
      }
    });

    return matches;
  }
}
