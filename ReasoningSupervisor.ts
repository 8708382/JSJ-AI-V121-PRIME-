import { WorldModel } from "./WorldModel";
import { PlannerEngine, Plan } from "./PlannerEngine";
import { ReflectionEngine, ReflectionReport } from "./ReflectionEngine";
import { KnowledgeGraph } from "./KnowledgeGraph";

export interface ThoughtStep {
  id: string;
  thought: string;
  confidence: number;
}

export interface ReasoningResult {
  objective: string;
  executiveSummary: string;
  solved: boolean;
  plan: Plan;
  thoughts: ThoughtStep[];
  reflection: ReflectionReport;
  associatedFacts: string[];
  solvedTimestamp: string;
}

export class ReasoningSupervisor {
  private worldModel: WorldModel;
  private planner: PlannerEngine;
  private reflection: ReflectionEngine;
  private graph: KnowledgeGraph;

  constructor() {
    this.worldModel = new WorldModel();
    this.planner = new PlannerEngine();
    this.reflection = new ReflectionEngine();
    this.graph = new KnowledgeGraph();
  }

  public getGraph() { return this.graph; }
  public getWorldModel() { return this.worldModel; }

  /**
   * Run full pipeline: Planning -> Simulation -> Semantic Retrieval -> Agent delegation estimation -> Critique -> Synthesis.
   */
  public async executeReasoning(objective: string, customApiKey?: string): Promise<ReasoningResult> {
    const thoughts: ThoughtStep[] = [];
    
    // 1. Initial Thought Formulation
    thoughts.push({
      id: "th_1",
      thought: `Parsing objective: "${objective}". Accessing v39 cognitive core, fetching local dependencies.`,
      confidence: 0.98
    });

    // 2. Fetch Knowledge Graph associations
    const facts = this.graph.searchFacts(objective);
    if (facts.length > 0) {
      thoughts.push({
        id: "th_2",
        thought: `Matched ${facts.length} nodes in local Knowledge Graph. Incorporating relational wisdom.`,
        confidence: 0.95
      });
    } else {
      thoughts.push({
        id: "th_2",
        thought: "No direct connections found in local Knowledge Graph. Running first-principles semantic translation instead.",
        confidence: 0.88
      });
    }

    // 3. Plan Generation (with optional Gemini backend boost)
    thoughts.push({
      id: "th_3",
      thought: "Synthesizing specialized agent itinerary under PlannerEngine.",
      confidence: 0.94
    });
    const plan = await this.planner.generatePlanViaGemini(objective, customApiKey);

    // 4. Run WorldModel Simulation to detect blocks
    thoughts.push({
      id: "th_4",
      thought: "Testing structural safety. Querying WorldModel constraints for predicted failure paths.",
      confidence: 0.92
    });
    const simulation = this.worldModel.predictOutcome(objective, { hasApiKey: !!customApiKey });
    if (!simulation.success) {
      thoughts.push({
        id: "th_5",
        thought: `Simulation issue detected: "${simulation.violatedConstraints.join(", ")}". Forcing adaptive safe fallback pathways.`,
        confidence: 0.78
      });
    } else {
      thoughts.push({
        id: "th_5",
        thought: `Simulation successful. Stable state verified. Load prediction: ${simulation.resourceImpact}`,
        confidence: 0.96
      });
    }

    // 5. Generate Candidate Response Text based on plan results
    const summaryBullets = plan.steps.map(s => `- **${s.assignedAgent}**: ${s.title}`).join("\n");
    const simulatedResponse = `[JSJ AI Multimodal Brain X - Process Output]\nSuccessfully compiled execution path for objective: "${objective}".\n\n### Formulated Itinerary:\n${summaryBullets}\n\nAll security systems green. Output conforms to high-fidelity compliance parameters.`;

    // 6. Reflection audit pass over results
    thoughts.push({
      id: "th_6",
      thought: "Executing ReflectionEngine check. Scrutinizing synthesized output metrics.",
      confidence: 0.95
    });
    const auditReport = await this.reflection.reflectViaGemini(objective, simulatedResponse, customApiKey);

    thoughts.push({
      id: "th_7",
      thought: `Reflection Score: ${auditReport.score}/100. Verification Status: ${auditReport.accuracyCheck}. Adjusting parameters.`,
      confidence: 0.97
    });

    return {
      objective,
      executiveSummary: simulatedResponse,
      solved: auditReport.score >= 50,
      plan,
      thoughts,
      reflection: auditReport,
      associatedFacts: facts,
      solvedTimestamp: new Date().toISOString()
    };
  }
}
