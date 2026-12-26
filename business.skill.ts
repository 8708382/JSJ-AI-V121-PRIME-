import { SkillDefinition } from "./types";

export const BusinessSkill: SkillDefinition = {
  id: "skill_business_v110",
  name: "Monetization & Strategy Engine",
  version: "1.10.1",
  category: "business",
  description: "Unit economics projection, subscription tier design, CAC/LTV forecasting, and autonomous pitch crafting.",
  assignedAgent: "business",
  iconName: "TrendingUp",
  enabled: true,
  author: "JSJ AI Core Team",
  requiredPermissions: [],
  allowedActions: [
    {
      name: "calculate_unit_economics",
      description: "Calculates token costs, server margins, and pricing tier viability.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: [],
      inputSchema: [
        { name: "monthlyActiveUsers", type: "number", description: "Projected active users", required: true },
        { name: "avgTokensPerUser", type: "number", description: "Average monthly token consumption", required: false, defaultValue: 100000 },
        { name: "pricePerSubTierUSD", type: "number", description: "Subscription price per month", required: false, defaultValue: 9.99 }
      ],
      outputSchema: {
        type: "object",
        description: "{ grossMarginPercent: number, monthlyGrossProfit: number, breakevenUsers: number }"
      }
    },
    {
      name: "generate_pitch_deck_outline",
      description: "Creates an institutional investor pitch outline for AI startups.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: [],
      inputSchema: [
        { name: "productName", type: "string", description: "Product or company name", required: true },
        { name: "coreValueProp", type: "string", description: "One-line core differentiator", required: true }
      ],
      outputSchema: {
        type: "object",
        description: "{ slides: array, keyMoat: string, go促ToMarketPlan: string }"
      }
    }
  ]
};
