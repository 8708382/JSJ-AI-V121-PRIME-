export interface AgentStatus {
  name: string;
  role: string;
  status: "active" | "standby" | "busy";
  currentTask: string;
  pingMs: number;
}

export class AgentMonitor {
  private statusList: AgentStatus[] = [
    { name: "NexusBrain", role: "Decision Supervisor", status: "active", currentTask: "Fusing cognitive contexts & priorities", pingMs: 14 },
    { name: "ResearchAgent", role: "Search Gounder", status: "standby", currentTask: "Idle", pingMs: 42 },
    { name: "CodingAgent", role: "Compiler Orchestrator", status: "busy", currentTask: "Analyzing Drizzle node schemas", pingMs: 38 },
    { name: "SecurityAgent", role: "Vault Guardian", status: "active", currentTask: "Auditing AES policy compliance", pingMs: 8 }
  ];

  public getStatusList(): AgentStatus[] {
    return this.statusList;
  }
}
