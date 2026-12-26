export interface PlanStep {
  id: string;
  stepNumber: number;
  title: string;
  assignedAgent: "ResearchAgent" | "CodingAgent" | "MediaAgent" | "BusinessAgent";
  status: "pending" | "running" | "completed" | "failed";
  estimatedDurationMs: number;
  outputKey: string;
  validationRule: string;
}

export interface Plan {
  id: string;
  originalObjective: string;
  steps: PlanStep[];
  createdTimestamp: string;
  status: "idle" | "planning" | "approved" | "executing" | "complete" | "failed";
}

export class PlannerEngine {
  /**
   * Generates a structural breakdown of actions to satisfy an objective.
   */
  public generatePlan(objective: string): Plan {
    const planId = "plan_" + Math.random().toString(36).substr(2, 9);
    
    // Core decomposition algorithm (simulated heuristic matching)
    const steps: PlanStep[] = [];
    const objectiveLower = objective.toLowerCase();

    if (objectiveLower.includes("code") || objectiveLower.includes("app") || objectiveLower.includes("bug")) {
      steps.push(
        {
          id: "step_1",
          stepNumber: 1,
          title: "Analyze codebase, search symbols, and parse import constraints.",
          assignedAgent: "ResearchAgent",
          status: "pending",
          estimatedDurationMs: 1200,
          outputKey: "research_spec",
          validationRule: "research_spec.length > 50"
        },
        {
          id: "step_2",
          stepNumber: 2,
          title: "Synthesize target TypeScript modules and verify file existence constraints.",
          assignedAgent: "CodingAgent",
          status: "pending",
          estimatedDurationMs: 2500,
          outputKey: "synthesized_code",
          validationRule: "synthesized_code.includes('export')"
        },
        {
          id: "step_3",
          stepNumber: 3,
          title: "Build, verify compiler success, and execute lint tools.",
          assignedAgent: "CodingAgent",
          status: "pending",
          estimatedDurationMs: 1800,
          outputKey: "compile_logs",
          validationRule: "compile_logs.success === true"
        }
      );
    } else if (objectiveLower.includes("video") || objectiveLower.includes("image") || objectiveLower.includes("media") || objectiveLower.includes("creative")) {
      steps.push(
        {
          id: "step_1",
          stepNumber: 1,
          title: "Deconstruct creative prompt and build structured scenic instructions.",
          assignedAgent: "ResearchAgent",
          status: "pending",
          estimatedDurationMs: 1100,
          outputKey: "scenic_data",
          validationRule: "scenic_data.scenes.length > 0"
        },
        {
          id: "step_2",
          stepNumber: 2,
          title: "Synthesize cinematic assets using Veo & Lyria media pipelines.",
          assignedAgent: "MediaAgent",
          status: "pending",
          estimatedDurationMs: 3500,
          outputKey: "media_assets",
          validationRule: "media_assets.items.length >= 1"
        },
        {
          id: "step_3",
          stepNumber: 3,
          title: "Apply color correction overlays, stitch clips, and export stream outputs.",
          assignedAgent: "MediaAgent",
          status: "pending",
          estimatedDurationMs: 2000,
          outputKey: "rendered_video",
          validationRule: "rendered_video.url !== ''"
        }
      );
    } else if (objectiveLower.includes("market") || objectiveLower.includes("business") || objectiveLower.includes("audit") || objectiveLower.includes("money") || objectiveLower.includes("pricing")) {
      steps.push(
        {
          id: "step_1",
          stepNumber: 1,
          title: "Query active market databases, audit indexes, and gather usage trends.",
          assignedAgent: "ResearchAgent",
          status: "pending",
          estimatedDurationMs: 1500,
          outputKey: "market_research",
          validationRule: "market_research.dataPoints.length > 5"
        },
        {
          id: "step_2",
          stepNumber: 2,
          title: "Formulate pricing plans, SaaS subscription structure, and financial estimates.",
          assignedAgent: "BusinessAgent",
          status: "pending",
          estimatedDurationMs: 2200,
          outputKey: "financial_model",
          validationRule: "financial_model.tiers.length >= 2"
        },
        {
          id: "step_3",
          stepNumber: 3,
          title: "Publish compliance audits, register usage trackers, and draft invoice configurations.",
          assignedAgent: "BusinessAgent",
          status: "pending",
          estimatedDurationMs: 1500,
          outputKey: "compliance_status",
          validationRule: "compliance_status.published === true"
        }
      );
    } else {
      // General multi-disciplinary agent plan
      steps.push(
        {
          id: "step_1",
          stepNumber: 1,
          title: "Research semantic memories, knowledge graphs, and general context.",
          assignedAgent: "ResearchAgent",
          status: "pending",
          estimatedDurationMs: 1000,
          outputKey: "general_research",
          validationRule: "general_research.text !== ''"
        },
        {
          id: "step_2",
          stepNumber: 2,
          title: "Design functional solution draft, custom algorithms, or structures.",
          assignedAgent: "CodingAgent",
          status: "pending",
          estimatedDurationMs: 1500,
          outputKey: "draft_solutions",
          validationRule: "draft_solutions.hasContent"
        },
        {
          id: "step_3",
          stepNumber: 3,
          title: "Formulate business launch sheets, export reports, and confirm logs.",
          assignedAgent: "BusinessAgent",
          status: "pending",
          estimatedDurationMs: 1200,
          outputKey: "business_reports",
          validationRule: "business_reports.ready"
        }
      );
    }

    return {
      id: planId,
      originalObjective: objective,
      steps,
      createdTimestamp: new Date().toISOString(),
      status: "approved"
    };
  }

  /**
   * Hits the backend real Gemini pipeline to design an optimized plan.
   */
  public async generatePlanViaGemini(objective: string, customApiKey?: string): Promise<Plan> {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (customApiKey) {
        headers["x-gemini-api-key"] = customApiKey;
      }

      const response = await fetch("/api/v39/plan", {
        method: "POST",
        headers,
        body: JSON.stringify({ objective })
      });

      if (!response.ok) {
        throw new Error("Backend planning failed, reverting to high-fidelity cognitive deconstruction.");
      }

      const data = await response.json();
      return data.plan;
    } catch (e) {
      console.warn("[PlannerEngine] Gemini call failed, using heuristic model:", e);
      return this.generatePlan(objective);
    }
  }
}
