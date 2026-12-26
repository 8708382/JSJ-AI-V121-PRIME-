export interface AnalyticsMetric {
  label: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  color: string;
}

export interface AgentPerformance {
  agentId: string;
  agentName: string;
  agentAvatar: string;
  tasksCompleted: number;
  successRate: number; // percentage
  savedHours: number;
  accuracy: number; // percentage
}

export const INITIAL_METRICS: AnalyticsMetric[] = [
  {
    label: "Total Tasks Completed",
    value: 1248,
    change: "+18.4% this week",
    isPositive: true,
    color: "#00E5FF" // Neon Cyan
  },
  {
    label: "Average Success Rate",
    value: "98.4%",
    change: "+1.2% versus last baseline",
    isPositive: true,
    color: "#00FF88" // AI Green
  },
  {
    label: "Cumulative Time Saved",
    value: "412 Hours",
    change: "+48 hrs computed yesterday",
    isPositive: true,
    color: "#7B61FF" // Quantum Purple
  },
  {
    label: "Cost Optimization Score",
    value: "95.2 / 100",
    change: "Highly optimized routing",
    isPositive: true,
    color: "#00FF88"
  }
];

export const INITIAL_PERFORMANCES: AgentPerformance[] = [
  {
    agentId: "sales-agent",
    agentName: "Astra Sales Agent",
    agentAvatar: "💼",
    tasksCompleted: 421,
    successRate: 98.2,
    savedHours: 110,
    accuracy: 97.4
  },
  {
    agentId: "support-agent",
    agentName: "Echo Customer Support",
    agentAvatar: "🎧",
    tasksCompleted: 588,
    successRate: 99.1,
    savedHours: 180,
    accuracy: 98.8
  },
  {
    agentId: "research-agent",
    agentName: "Nexus Deep Researcher",
    agentAvatar: "🔬",
    tasksCompleted: 145,
    successRate: 97.6,
    savedHours: 92,
    accuracy: 96.5
  },
  {
    agentId: "automation-agent",
    agentName: "Vector Cron Trigger",
    agentAvatar: "⚙️",
    tasksCompleted: 247,
    successRate: 100.0,
    savedHours: 54,
    accuracy: 100.0
  }
];
