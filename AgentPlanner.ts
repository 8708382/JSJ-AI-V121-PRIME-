/**
 * JSJ AI V114 — Autonomous Agent Planner
 * Transforms user intents into structured Directed Acyclic Graph (DAG) task plans
 * with dependency awareness, safe concurrency, and verification checkpoints.
 */

import { TaskGraphV3, TaskGraphV3Node, RequestComplexity, AgentRole, SecurityRiskLevel } from "./types";
import { v114EventBus } from "./V114EventBus";

export class AgentPlanner {
  public static plan(userQuery: string, complexity: RequestComplexity): TaskGraphV3 {
    const graphId = "tg_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
    const nodes: TaskGraphV3Node[] = [];

    // Analyze intent keywords for dynamic planning
    const lower = userQuery.toLowerCase();
    const isImageRequest = /image|photo|picture|tasveer|draw|generate\s+image|poster|logo/i.test(lower);
    const isCodeRequest = /code|typescript|javascript|python|bug|debug|function|component|build|lint/i.test(lower);
    const isResearchRequest = /research|search|latest|news|compare|competitor|find\s+out|batao/i.test(lower);
    const isDeviceRequest = /torch|flashlight|battery|device|notification|vibrate|camera\s+status/i.test(lower);

    if (complexity === "SIMPLE") {
      // 1-step direct conversational plan
      nodes.push({
        id: "node_1",
        title: "Understand & Format Response",
        description: "Direct cognitive response synthesis with conversational guardrails.",
        agentRole: "CHAT_AGENT",
        tool: "format_response",
        dependencies: [],
        state: "READY",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 15000,
      });
    } else if (isImageRequest) {
      // Image workflow with verification
      nodes.push({
        id: "node_img_prompt",
        title: "Optimize Image Prompt & Style",
        description: "Refine user artistic intent, composition, and photorealistic parameters.",
        agentRole: "REASONING_AGENT",
        tool: "optimize_prompt",
        dependencies: [],
        state: "READY",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 10000,
      });

      nodes.push({
        id: "node_img_gen",
        title: "Execute Generative Image Synthesis",
        description: "Generate high-resolution visual artifact via Image Engine.",
        agentRole: "IMAGE_AGENT",
        tool: "generate_image",
        dependencies: ["node_img_prompt"],
        state: "WAITING_DEPS",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 30000,
      });

      nodes.push({
        id: "node_img_verify",
        title: "Verify Rendered Image Artifact",
        description: "Confirm genuine image URL generation and visual dimensions.",
        agentRole: "VERIFICATION_AGENT",
        tool: "verify_action",
        dependencies: ["node_img_gen"],
        state: "WAITING_DEPS",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 1,
        retryCount: 0,
        timeoutMs: 5000,
      });
    } else if (isResearchRequest) {
      // Parallel Research + Source Verification + Synthesis
      nodes.push({
        id: "node_res_search",
        title: "Gather Fresh Grounded Sources",
        description: "Perform live web queries and collect authoritative references.",
        agentRole: "RESEARCH_AGENT",
        tool: "search_web",
        dependencies: [],
        state: "READY",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: true,
        maxRetries: 3,
        retryCount: 0,
        timeoutMs: 20000,
      });

      nodes.push({
        id: "node_res_factcheck",
        title: "Cross-Check & Filter Claims",
        description: "Verify claims against multiple sources and flag any contradictions.",
        agentRole: "RESEARCH_AGENT",
        tool: "cross_verify",
        dependencies: ["node_res_search"],
        state: "WAITING_DEPS",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 15000,
      });

      nodes.push({
        id: "node_res_synth",
        title: "Synthesize Comprehensive Dossier",
        description: "Construct factual summary with explicit citations and confidence scores.",
        agentRole: "REASONING_AGENT",
        tool: "synthesize_dossier",
        dependencies: ["node_res_factcheck"],
        state: "WAITING_DEPS",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 1,
        retryCount: 0,
        timeoutMs: 15000,
      });
    } else if (isCodeRequest) {
      // Code Generation, Inspection, Test Verification
      nodes.push({
        id: "node_code_inspect",
        title: "Inspect Architecture & Syntax Requirements",
        description: "Examine target codebase conventions and required interfaces.",
        agentRole: "CODE_AGENT",
        tool: "ast_parse",
        dependencies: [],
        state: "READY",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: true,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 10000,
      });

      nodes.push({
        id: "node_code_gen",
        title: "Synthesize Production Implementation",
        description: "Generate clean, type-safe code adhering to strict architecture guidelines.",
        agentRole: "CODE_AGENT",
        tool: "generate_code",
        dependencies: ["node_code_inspect"],
        state: "WAITING_DEPS",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 20000,
      });

      nodes.push({
        id: "node_code_test",
        title: "Verify Compilation & Tests",
        description: "Verify that linting and compilation pass without syntax or type errors.",
        agentRole: "VERIFICATION_AGENT",
        tool: "verify_code",
        dependencies: ["node_code_gen"],
        state: "WAITING_DEPS",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 15000,
      });
    } else if (isDeviceRequest) {
      // Hardware Device Operation
      nodes.push({
        id: "node_dev_perm",
        title: "Check Device Hardware Permission",
        description: "Verify browser capability and user grant for requested device control.",
        agentRole: "SECURITY_AGENT",
        tool: "check_permission",
        dependencies: [],
        state: "READY",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 1,
        retryCount: 0,
        timeoutMs: 5000,
      });

      nodes.push({
        id: "node_dev_exec",
        title: "Execute Hardware Action",
        description: "Trigger DeviceBridge hardware call (e.g. torch, notification).",
        agentRole: "DEVICE_AGENT",
        tool: "device_hardware",
        dependencies: ["node_dev_perm"],
        state: "WAITING_DEPS",
        riskLevel: "MEDIUM",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 10000,
      });
    } else {
      // General Multi-Agent Collaborative Task Plan
      nodes.push({
        id: "node_plan_mem",
        title: "Retrieve Safe Context & Project Memory",
        description: "Retrieve relevant preferences, previous decisions, and project continuity context.",
        agentRole: "MEMORY_AGENT",
        tool: "retrieve_memory",
        dependencies: [],
        state: "READY",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: true,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 8000,
      });

      nodes.push({
        id: "node_plan_reason",
        title: "Cognitive Analysis & Deep Reasoning",
        description: "Perform structured decomposition and formulate analytical synthesis.",
        agentRole: "REASONING_AGENT",
        tool: "solve_math",
        dependencies: ["node_plan_mem"],
        state: "WAITING_DEPS",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 2,
        retryCount: 0,
        timeoutMs: 20000,
      });

      nodes.push({
        id: "node_plan_verif",
        title: "Fact & Sanity Verification",
        description: "Verify that analytical conclusions are mathematically and logically sound.",
        agentRole: "VERIFICATION_AGENT",
        tool: "verify_action",
        dependencies: ["node_plan_reason"],
        state: "WAITING_DEPS",
        riskLevel: "LOW",
        requiresConfirmation: false,
        canRunInParallel: false,
        maxRetries: 1,
        retryCount: 0,
        timeoutMs: 5000,
      });
    }

    const taskGraph: TaskGraphV3 = {
      id: graphId,
      goal: userQuery,
      userQuery,
      nodes,
      overallState: "READY",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedNodesCount: 0,
      totalNodesCount: nodes.length,
      estimatedTimeRemainingMs: nodes.length * 3000,
    };

    v114EventBus.publish({
      type: "PLAN_CREATED",
      action: `Created TaskGraph V3 with ${nodes.length} nodes for query: "${userQuery.slice(0, 40)}"`,
      status: "INFO",
      taskId: graphId,
      agentRole: "PLANNING_AGENT",
      metadata: { nodeCount: nodes.length, complexity }
    });

    return taskGraph;
  }
}
