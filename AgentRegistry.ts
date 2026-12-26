/**
 * JSJ AI V114 — Agent Registry
 * Manages the fleet of specialist agents, their roles, capabilities,
 * tool constraints, and runtime telemetry.
 */

import { AgentDescriptor, AgentRole, AgentCapability } from "./types";
import { v114EventBus } from "./V114EventBus";

export class AgentRegistryService {
  private agents: Map<AgentRole, AgentDescriptor> = new Map();

  constructor() {
    this.initializeAgents();
  }

  private initializeAgents() {
    const defaultAgents: AgentDescriptor[] = [
      {
        id: "agt_chat_01",
        name: "Sovereign Chat Specialist",
        role: "CHAT_AGENT",
        description: "Fluent multi-turn conversational interaction in English, Hindi, and Hinglish.",
        capabilities: ["CONVERSATION"],
        allowedTools: ["format_response", "translate_language", "summarize_text"],
        deniedTools: ["execute_shell", "device_hardware"],
        status: "IDLE",
        metrics: { tasksCompleted: 142, tasksFailed: 0, avgLatencyMs: 24, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_reason_02",
        name: "Cognitive Deep Reasoning Agent",
        role: "REASONING_AGENT",
        description: "Multi-step analytical decomposition, mathematical proofs, and logic verification.",
        capabilities: ["DEEP_REASONING"],
        allowedTools: ["solve_math", "formal_logic", "model_consensus"],
        deniedTools: ["execute_shell", "device_hardware"],
        status: "IDLE",
        metrics: { tasksCompleted: 88, tasksFailed: 1, avgLatencyMs: 165, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_research_03",
        name: "Live Grounded Research Agent",
        role: "RESEARCH_AGENT",
        description: "Real-time web queries, source quality filtering, claim extraction, and citation synthesis.",
        capabilities: ["WEB_SEARCH"],
        allowedTools: ["search_web", "extract_claims", "check_sources", "cross_verify"],
        deniedTools: ["device_hardware", "modify_files"],
        status: "IDLE",
        metrics: { tasksCompleted: 74, tasksFailed: 2, avgLatencyMs: 680, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_code_04",
        name: "Code Engineering & Diagnostic Agent",
        role: "CODE_AGENT",
        description: "TypeScript/JS/Android Kotlin synthesis, syntax diagnosis, and test verification.",
        capabilities: ["CODE_GENERATION", "CODE_ANALYSIS"],
        allowedTools: ["lint_code", "build_test", "ast_parse", "generate_patch"],
        deniedTools: ["device_camera", "device_torch"],
        status: "IDLE",
        metrics: { tasksCompleted: 53, tasksFailed: 0, avgLatencyMs: 410, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_vision_05",
        name: "Multimodal Vision Agent",
        role: "VISION_AGENT",
        description: "Visual inspection of screenshots, diagrams, UI layouts, and uploaded photography.",
        capabilities: ["VISION_ANALYSIS"],
        allowedTools: ["analyze_image", "extract_ocr", "inspect_ui"],
        deniedTools: ["execute_shell"],
        status: "IDLE",
        metrics: { tasksCompleted: 39, tasksFailed: 0, avgLatencyMs: 320, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_image_06",
        name: "Generative Studio & Image Agent",
        role: "IMAGE_AGENT",
        description: "Direct control over /api/generate-image, /api/edit-image, and activeImage canvas.",
        capabilities: ["IMAGE_GENERATION", "IMAGE_EDITING"],
        allowedTools: ["generate_image", "edit_image", "enhance_resolution", "segment_subject"],
        deniedTools: ["execute_shell", "device_hardware"],
        status: "IDLE",
        metrics: { tasksCompleted: 45, tasksFailed: 1, avgLatencyMs: 1200, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_plan_07",
        name: "Autonomous Planner Agent",
        role: "PLANNING_AGENT",
        description: "Decomposes complex requests into directed acyclic task graphs with parallel branches.",
        capabilities: ["TASK_PLANNING"],
        allowedTools: ["decompose_goal", "schedule_dag", "estimate_cost"],
        deniedTools: ["device_hardware"],
        status: "IDLE",
        metrics: { tasksCompleted: 96, tasksFailed: 0, avgLatencyMs: 42, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_task_08",
        name: "TaskGraph V3 Execution Agent",
        role: "TASK_AGENT",
        description: "Orchestrates DAG execution, checkpointing, pause/resume, and safe recovery.",
        capabilities: ["DAG_EXECUTION"],
        allowedTools: ["run_dag_node", "pause_task", "resume_task", "checkpoint_state"],
        deniedTools: [],
        status: "IDLE",
        metrics: { tasksCompleted: 110, tasksFailed: 1, avgLatencyMs: 95, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_mem_09",
        name: "Intelligent Memory Agent",
        role: "MEMORY_AGENT",
        description: "Safely stores and retrieves Profile, Project, Conversation, Task, and Knowledge records.",
        capabilities: ["MEMORY_READ_WRITE"],
        allowedTools: ["retrieve_memory", "write_memory", "rank_context", "prune_quota"],
        deniedTools: ["device_hardware"],
        status: "IDLE",
        metrics: { tasksCompleted: 215, tasksFailed: 0, avgLatencyMs: 12, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_device_10",
        name: "Device Hardware Agent",
        role: "DEVICE_AGENT",
        description: "Safe interface to hardware bridge (torch, notification, battery, camera hooks).",
        capabilities: ["DEVICE_HARDWARE"],
        allowedTools: ["device_torch", "device_notification", "device_info", "device_battery"],
        deniedTools: ["modify_files", "delete_database"],
        status: "IDLE",
        metrics: { tasksCompleted: 31, tasksFailed: 0, avgLatencyMs: 50, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_sec_11",
        name: "Security & Guardrails Agent",
        role: "SECURITY_AGENT",
        description: "Continuous audit of prompt injections, credential protection, and risk classification.",
        capabilities: ["SECURITY_AUDIT"],
        allowedTools: ["audit_prompt", "sanitize_secrets", "enforce_rate_limit", "verify_signature"],
        deniedTools: [],
        status: "IDLE",
        metrics: { tasksCompleted: 420, tasksFailed: 0, avgLatencyMs: 8, lastActive: new Date().toISOString() }
      },
      {
        id: "agt_verif_12",
        name: "Truth & Action Verification Agent",
        role: "VERIFICATION_AGENT",
        description: "Confirms tools executed successfully, real assets exist, and claims match realities.",
        capabilities: ["OUTPUT_VERIFICATION"],
        allowedTools: ["verify_action", "detect_hallucination", "inspect_asset_url"],
        deniedTools: [],
        status: "IDLE",
        metrics: { tasksCompleted: 180, tasksFailed: 0, avgLatencyMs: 38, lastActive: new Date().toISOString() }
      }
    ];

    defaultAgents.forEach(a => this.agents.set(a.role, a));
  }

  public getAllAgents(): AgentDescriptor[] {
    return Array.from(this.agents.values());
  }

  public getAgent(role: AgentRole): AgentDescriptor | undefined {
    return this.agents.get(role);
  }

  public updateAgentStatus(role: AgentRole, status: AgentDescriptor["status"], currentTaskId?: string) {
    const agent = this.agents.get(role);
    if (!agent) return;

    agent.status = status;
    agent.currentTaskId = currentTaskId;
    agent.metrics.lastActive = new Date().toISOString();

    v114EventBus.publish({
      type: "AGENT_STARTED",
      action: `Agent ${agent.name} status changed to ${status}`,
      status: "INFO",
      agentRole: role,
      taskId: currentTaskId,
      metadata: { status, currentTaskId }
    });
  }

  public recordCompletion(role: AgentRole, latencyMs: number, success: boolean) {
    const agent = this.agents.get(role);
    if (!agent) return;

    if (success) {
      agent.metrics.tasksCompleted += 1;
    } else {
      agent.metrics.tasksFailed += 1;
    }

    // rolling average
    agent.metrics.avgLatencyMs = Math.round((agent.metrics.avgLatencyMs * 0.8) + (latencyMs * 0.2));
    agent.metrics.lastActive = new Date().toISOString();
  }
}

export const agentRegistry = new AgentRegistryService();
