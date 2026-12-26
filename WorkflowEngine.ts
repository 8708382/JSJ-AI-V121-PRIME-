export interface WorkflowNode {
  id: string;
  name: string;
  status: "idle" | "running" | "success" | "skipped" | "failed";
  dependencies: string[];
  actionType: string;
}

export class WorkflowEngine {
  private nodes: WorkflowNode[] = [
    { id: "node_start", name: "Initialize Nexus Kernel", status: "success", dependencies: [], actionType: "system" },
    { id: "node_decrypt", name: "Resolve Encrypted Vault Secrets", status: "success", dependencies: ["node_start"], actionType: "security" },
    { id: "node_web_search", name: "Retrieve Real-time Google Search context", status: "idle", dependencies: ["node_decrypt"], actionType: "internet" },
    { id: "node_llm", name: "Compile Multi-Agent Unified Directive", status: "idle", dependencies: ["node_web_search"], actionType: "reasoning" },
    { id: "node_sync", name: "Synchronize Persistent Vector Store", status: "idle", dependencies: ["node_llm"], actionType: "memory" }
  ];

  public getNodes(): WorkflowNode[] {
    return this.nodes;
  }

  public stepAll() {
    this.nodes.forEach(node => {
      if (node.status === "idle") {
        const depsOk = node.dependencies.every(depId => {
          const depNode = this.nodes.find(n => n.id === depId);
          return depNode && depNode.status === "success";
        });

        if (depsOk) {
          node.status = "running";
          setTimeout(() => {
            node.status = "success";
          }, 400);
        }
      }
    });
  }
}
