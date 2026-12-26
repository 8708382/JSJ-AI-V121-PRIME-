import { ResearchAgent, ResearchOutput } from "./ResearchAgent";
import { CodingAgent, CodingOutput } from "./CodingAgent";
import { MediaAgent, MediaOutput } from "./MediaAgent";
import { BusinessAgent, BusinessOutput } from "./BusinessAgent";

export interface SwarmReport {
  id: string;
  originalGoal: string;
  assignedTasks: { agentName: string; task: string; status: "success" | "delayed" }[];
  researchResult?: ResearchOutput;
  codingResult?: CodingOutput;
  mediaResult?: MediaOutput;
  businessResult?: BusinessOutput;
  unifiedFeedback: string;
  completedAt: string;
}

export class SwarmCoordinator {
  private researcher = new ResearchAgent();
  private coder = new CodingAgent();
  private mediaPro = new MediaAgent();
  private businessPro = new BusinessAgent();

  public getAgents() {
    return [
      { name: this.researcher.name, role: this.researcher.role, icon: this.researcher.icon },
      { name: this.coder.name, role: this.coder.role, icon: this.coder.icon },
      { name: this.mediaPro.name, role: this.mediaPro.role, icon: this.mediaPro.icon },
      { name: this.businessPro.name, role: this.businessPro.role, icon: this.businessPro.icon }
    ];
  }

  /**
   * Delegates specific sections of a goal to various members of the swarm.
   */
  public async coordinateSwarm(goal: string, activeAgentNames?: string[]): Promise<SwarmReport> {
    const reportId = "swarm_" + Math.random().toString(36).substr(2, 9);
    const assignedTasks: SwarmReport["assignedTasks"] = [];
    
    let researchResult: ResearchOutput | undefined;
    let codingResult: CodingOutput | undefined;
    let mediaResult: MediaOutput | undefined;
    let businessResult: BusinessOutput | undefined;

    const agentsToRun = activeAgentNames && activeAgentNames.length > 0 
      ? activeAgentNames 
      : ["ResearchAgent", "CodingAgent", "MediaAgent", "BusinessAgent"];

    // 1. Research Agent pass
    if (agentsToRun.includes("ResearchAgent")) {
      assignedTasks.push({ agentName: "ResearchAgent", task: `Harvest market research, specs and constraints for: "${goal}"`, status: "success" });
      researchResult = await this.researcher.execute(goal);
    }

    // 2. Coding Agent pass
    if (agentsToRun.includes("CodingAgent")) {
      assignedTasks.push({ agentName: "CodingAgent", task: `Generate TypeScript backend modules supporting: "${goal}"`, status: "success" });
      codingResult = await this.coder.execute(goal);
    }

    // 3. Media Agent pass
    if (agentsToRun.includes("MediaAgent")) {
      assignedTasks.push({ agentName: "MediaAgent", task: `Formulate cinematic promo designs, frames and prompts for: "${goal}"`, status: "success" });
      mediaResult = await this.mediaPro.execute(goal);
    }

    // 4. Business Agent pass
    if (agentsToRun.includes("BusinessAgent")) {
      assignedTasks.push({ agentName: "BusinessAgent", task: `Examine ROI and draft billing tiers for SaaS scaling: "${goal}"`, status: "success" });
      businessResult = await this.businessPro.execute(goal);
    }

    // Synthesize a beautiful cohesive unified feedback summary
    let unifiedFeedback = "All selected Swarm agents collaborated successfully.\n\n";
    if (researchResult) unifiedFeedback += `• **Research Insights**: ${researchResult.summaryParagraph}\n`;
    if (codingResult) unifiedFeedback += `• **Algorithm Specs**: Compiled ${codingResult.warnings.length} warning items cleanly.\n`;
    if (mediaResult) unifiedFeedback += `• **Media Concept**: Created prompt (${mediaResult.suggestedAspectRatio}) with estimated ${mediaResult.estimatedFrames} video frames.\n`;
    if (businessResult) unifiedFeedback += `• **Business Review**: Recommended Tier is *${businessResult.recommendingTier}* with estimated ${businessResult.roiEstimatePercentage}% structural ROI.\n`;

    return {
      id: reportId,
      originalGoal: goal,
      assignedTasks,
      researchResult,
      codingResult,
      mediaResult,
      businessResult,
      unifiedFeedback,
      completedAt: new Date().toISOString()
    };
  }
}
