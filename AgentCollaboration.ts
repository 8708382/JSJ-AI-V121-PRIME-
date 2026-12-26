import { Agent } from "./AgentRegistry";

export interface CollaborationStep {
  id: string;
  agentId: string;
  agentName: string;
  agentAvatar: string;
  action: string;
  status: "pending" | "processing" | "completed" | "failed";
  output?: string;
}

export interface SwarmGoal {
  id: string;
  goal: string;
  leaderAgentId: string;
  steps: CollaborationStep[];
  status: "idle" | "running" | "completed" | "failed";
}

export const PRESET_GOALS: SwarmGoal[] = [
  {
    id: "goal-1",
    goal: "Auto-compile customer research, design targeted email campaign, and qualify incoming sign-ups",
    leaderAgentId: "research-agent",
    status: "idle",
    steps: [
      {
        id: "step-1",
        agentId: "research-agent",
        agentName: "Nexus Deep Researcher",
        agentAvatar: "🔬",
        action: "Query global Indian cloud demand trends & build visual segment overview CSV",
        status: "pending"
      },
      {
        id: "step-2",
        agentId: "marketing-agent",
        agentName: "Nova Marketing Agent",
        agentAvatar: "📢",
        action: "Write direct mail personalized sequence leveraging high-ctr marketing hooks",
        status: "pending"
      },
      {
        id: "step-3",
        agentId: "sales-agent",
        agentName: "Astra Sales Agent",
        agentAvatar: "💼",
        action: "Monitor responses, run webhook qualification, and sync lead data to Google Sheet",
        status: "pending"
      }
    ]
  },
  {
    id: "goal-2",
    goal: "Inspect website error logs, patch codebase, run test suite, and deploy changes autonomously",
    leaderAgentId: "coding-agent",
    status: "idle",
    steps: [
      {
        id: "step-2-1",
        agentId: "coding-agent",
        agentName: "Sentinel Coding Copilot",
        agentAvatar: "💻",
        action: "Inject log monitoring agent and grep syntax error traces from environment",
        status: "pending"
      },
      {
        id: "step-2-2",
        agentId: "coding-agent",
        agentName: "Sentinel Coding Copilot",
        agentAvatar: "💻",
        action: "Run Vite ast validation, check for unclosed JSX nodes, and perform structural repair",
        status: "pending"
      },
      {
        id: "step-2-3",
        agentId: "automation-agent",
        agentName: "Vector Cron Trigger",
        agentAvatar: "⚙️",
        action: "Execute live npm build, trigger server reload, and ping developers on Slack",
        status: "pending"
      }
    ]
  }
];
