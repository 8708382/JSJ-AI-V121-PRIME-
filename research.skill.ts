import { SkillDefinition } from "./types";

export const ResearchSkill: SkillDefinition = {
  id: "skill_research_v110",
  name: "Deep Knowledge & Documentation Synthesis",
  version: "1.10.1",
  category: "ai",
  description: "Web crawling, academic paper breakdown, competitive benchmarking, and multi-source cross-verification.",
  assignedAgent: "research",
  iconName: "Search",
  enabled: true,
  author: "JSJ AI Core Team",
  requiredPermissions: ["INTERNET_ACCESS"],
  allowedActions: [
    {
      name: "synthesize_topic",
      description: "Generates a structured research dossier with cited references.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: ["INTERNET_ACCESS"],
      inputSchema: [
        { name: "query", type: "string", description: "Search query or research subject", required: true },
        { name: "depth", type: "string", description: "Depth of exploration (quick, standard, exhaustive)", required: false, defaultValue: "standard" }
      ],
      outputSchema: {
        type: "object",
        description: "{ summary: string, citations: string[], keyTakeaways: string[] }"
      }
    },
    {
      name: "benchmark_technologies",
      description: "Creates trade-off matrices between frameworks, tools, or architectures.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: [],
      inputSchema: [
        { name: "options", type: "array", description: "Array of frameworks/approaches to compare", required: true },
        { name: "criteria", type: "array", description: "Evaluation criteria (speed, cost, DX, scalability)", required: true }
      ],
      outputSchema: {
        type: "object",
        description: "{ comparisonMatrix: object, recommendation: string, tradeoffs: array }"
      }
    }
  ]
};
