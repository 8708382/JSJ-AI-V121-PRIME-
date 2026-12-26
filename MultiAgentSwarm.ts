export interface SwarmAgentTask {
  agentName: string;
  avatar: string;
  status: "idle" | "working" | "done" | "failed";
  progress: number;
  log: string;
}

export interface SwarmTeam {
  teamId: string;
  name: string;
  description: string;
  icon: string;
  agents: string[]; // List of agent identifiers
  tasks: SwarmAgentTask[];
}

export class MultiAgentSwarmService {
  private swarmTeams: SwarmTeam[] = [
    {
      teamId: "growth",
      name: "Business Growth Team",
      description: "Launches Marketing, Sales, Research and Content Agents in parallel for exponential traffic expansion.",
      icon: "📈",
      agents: ["marketing-agent", "sales-agent", "research-agent", "content-agent"],
      tasks: [
        { agentName: "Nova Marketing Agent", avatar: "📢", status: "idle", progress: 0, log: "Ready to draft promotional copy" },
        { agentName: "Astra Sales Agent", avatar: "🛡️", status: "idle", progress: 0, log: "Ready to scan incoming conversion funnels" },
        { agentName: "Nexus Deep Researcher", avatar: "🔬", status: "idle", progress: 0, log: "Awaiting competitors web intelligence signals" },
        { agentName: "Muse Content Generator", avatar: "✍️", status: "idle", progress: 0, log: "Standing by for creative parameters" }
      ]
    },
    {
      teamId: "devops",
      name: "Development Fireteam",
      description: "Combines Sentinel Coding, Vector Automation and Nexus Deep Researcher for autonomous code patches.",
      icon: "⚡",
      agents: ["coding-agent", "automation-agent", "research-agent"],
      tasks: [
        { agentName: "Sentinel Coding Agent", avatar: "💻", status: "idle", progress: 0, log: "Ready to execute repository patch" },
        { agentName: "Vector Automation Agent", avatar: "⚙️", status: "idle", progress: 0, log: "Standing by for testing & deployment telemetry" },
        { agentName: "Nexus Deep Researcher", avatar: "🔬", status: "idle", progress: 0, log: "Analyzing API schemas and dependencies compatibility" }
      ]
    }
  ];

  public getTeams(): SwarmTeam[] {
    return this.swarmTeams;
  }

  public simulateSwarmStep(
    teamId: string, 
    onTick: (updatedTasks: SwarmAgentTask[]) => void,
    onComplete: () => void
  ) {
    const team = this.swarmTeams.find(t => t.teamId === teamId);
    if (!team) return;

    // Reset tasks status
    team.tasks = team.tasks.map(t => ({
      ...t,
      status: "working",
      progress: 0,
      log: "Booting agent workspace..."
    }));
    
    onTick([...team.tasks]);

    let completedCount = 0;
    const intervals: NodeJS.Timeout[] = [];

    team.tasks.forEach((task, index) => {
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 15) + 5;
        if (currentProgress >= 100) {
          currentProgress = 100;
          task.status = "done";
          task.log = `Task successfully verified and propagated to the main system!`;
          clearInterval(interval);
          completedCount++;
          if (completedCount === team.tasks.length) {
            onComplete();
          }
        } else {
          // Dynamic logs depending on progress steps
          if (currentProgress < 30) {
            task.log = `Synaptic ingestion in progress... (${currentProgress}%)`;
          } else if (currentProgress < 60) {
            task.log = `Processing active command matrices... (${currentProgress}%)`;
          } else if (currentProgress < 85) {
            task.log = `Collaborating on memory bus channels... (${currentProgress}%)`;
          } else {
            task.log = `Securing and encrypting final results... (${currentProgress}%)`;
          }
        }
        task.progress = currentProgress;
        onTick([...team.tasks]);
      }, 500 + index * 100);
      intervals.push(interval);
    });

    return () => {
      intervals.forEach(clearInterval);
    };
  }
}
