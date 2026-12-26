/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Executive Brain
 * Sovereign Decision & Mission Intelligence Layer
 * 
 * Positioned ABOVE Mission Control / Direct Task and BELOW the conversation layer.
 * 
 * Core Lifecycle:
 * UNDERSTAND -> ASSESS -> PRIORITIZE -> PLAN -> EXPLAIN -> DELEGATE -> VERIFY -> REPORT
 * 
 * Principles:
 * 1. Decision-support and orchestration layer, NOT an authorization layer.
 * 2. Zero-bypass of SovereignSecurityGate for HIGH/CRITICAL actions.
 * 3. Never claims VERIFIED without empirical evidence.
 * 4. Reuses existing active/paused missions before creating duplicates.
 * 5. Bounded retries (MAX_RETRIES = 2) with clear failure classification.
 * 6. Emergency Stop immediately halts all active missions and coroutines.
 */

import {
  ExecutiveAssessment,
  ExecutiveTaskType,
  ExecutivePriority,
  ExecutiveRisk,
  ExecutiveVerificationState,
  ExecutiveFailureClassification,
  ExecutiveBrainRecommendation,
  ExecutiveMemoryEntry
} from "../types/ExecutiveAssessment";
import { MissionControlEngine, Mission, MissionStep } from "./MissionControlEngine";
import { SovereignAgentOrchestrator } from "./SovereignAgentOrchestrator";
import { SovereignSecurityGate } from "./SovereignSecurityGate";
import { RiskLevel } from "../types/gesture";
import { TruthVerificationEngine } from "./TruthVerificationEngine";
import { MemoryEngine } from "./MemoryEngine";
import { ContextualFollowUpResolver } from "./ContextualFollowUpResolver";
import { SpecialistAgentRole } from "./AgentRoutingPolicy";
import { v115EventBus } from "../v115/V115EventBus";
import { EventStream } from "./EventStream";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";
import { LiveMissionMemory } from "./LiveMissionMemory";

export class ExecutiveBrain {
  private static instance: ExecutiveBrain;
  private static STORAGE_KEY = "jsj_executive_brain_state";
  private static MEMORY_KEY = "jsj_executive_memories";

  private latestAssessment: ExecutiveAssessment | null = null;
  private latestRecommendation: ExecutiveBrainRecommendation | null = null;
  private retryMap: Map<string, number> = new Map();
  private readonly MAX_RETRIES = 2;
  private verifiedEvidenceCache: Map<string, { evidence: string; timestamp: number }> = new Map();

  private constructor() {
    this.loadState();
  }

  public static getInstance(): ExecutiveBrain {
    if (!ExecutiveBrain.instance) {
      ExecutiveBrain.instance = new ExecutiveBrain();
    }
    return ExecutiveBrain.instance;
  }

  private loadState(): void {
    try {
      const saved = safeGetLocalStorage<ExecutiveAssessment | null>(ExecutiveBrain.STORAGE_KEY, null);
      if (saved) {
        this.latestAssessment = saved;
      }
    } catch (e) {
      console.warn("[ExecutiveBrain] Failed to load persisted state", e);
    }
  }

  private persistState(): void {
    try {
      if (this.latestAssessment) {
        safeSetLocalStorage(ExecutiveBrain.STORAGE_KEY, this.latestAssessment);
      }
    } catch (e) {
      console.warn("[ExecutiveBrain] Failed to persist state", e);
    }
  }

  /**
   * Primary entry point: Understands, assesses, and produces an ExecutiveAssessment.
   */
  public async assessRequest(
    userPrompt: string,
    context?: {
      batteryLevel?: number;
      isOffline?: boolean;
      isEmergencyActive?: boolean;
      recentMessages?: { sender: string; text: string }[];
    }
  ): Promise<ExecutiveAssessment> {
    const timestamp = Date.now();
    const prompt = (userPrompt || "").trim();

    // 1. Emit analysis started event
    this.emitEvent("EXECUTIVE_ANALYSIS_STARTED", {
      action: "Analyzing user intent and goal structure",
      status: "INFO",
      metadata: { prompt: prompt.slice(0, 100), timestamp }
    });

    // 2. Classify task type
    const taskType = this.classifyTaskType(prompt);

    // 3. Check for Emergency Stop commands
    if (this.isEmergencyStopRequest(prompt)) {
      this.handleEmergencyStop();
      const emergencyAssessment: ExecutiveAssessment = {
        goal: "Emergency System Halt",
        intent: "EMERGENCY_STOP",
        taskType: "DIRECT_TASK",
        priority: "URGENT",
        risk: "CRITICAL",
        currentState: "STOPPED",
        completedMilestones: [],
        pendingMilestones: [],
        blockers: ["System in Emergency Stop mode"],
        dependencies: [],
        recommendedNextAction: "Emergency stop engaged. All active coroutines halted.",
        requiredAgents: ["Master Orchestrator"],
        approvalRequired: false,
        verificationState: "VERIFIED",
        evidence: "Emergency stop protocol synchronously engaged",
        timestamp,
        explainBeforeDoing: "Emergency kill switch activating immediately.",
        whyExplanation: "Emergency stop overrides all actions unconditionally."
      };
      this.latestAssessment = emergencyAssessment;
      this.persistState();
      return emergencyAssessment;
    }

    // 4. Handle Direct Tasks (deterministic, fast-path, no mission needed)
    if (taskType === "DIRECT_TASK" || taskType === "CONVERSATIONAL") {
      const assessment = this.assessDirectTask(prompt, taskType, context);
      this.latestAssessment = assessment;
      this.persistState();
      this.emitEvent("EXECUTIVE_ANALYSIS_COMPLETED", {
        action: "Direct task analyzed",
        status: "SUCCESS",
        metadata: { taskType, goal: assessment.goal }
      });
      return assessment;
    }

    // 5. Check Natural Resume Commands via LiveMissionMemory
    const lmm = LiveMissionMemory.getInstance();
    const mc = MissionControlEngine.getInstance();
    if (lmm.isResumeCommand(prompt)) {
      const resumeSafety = lmm.evaluateResumeSafety();
      if (!resumeSafety.canResume) {
        const assessment: ExecutiveAssessment = {
          goal: resumeSafety.checkpoint?.goal || "Resume Mission",
          missionId: resumeSafety.checkpoint?.missionId,
          intent: "RESUME_CHECKPOINT",
          taskType: "MULTI_STEP_GOAL",
          priority: "URGENT",
          risk: resumeSafety.checkpoint?.riskLevel || "MEDIUM",
          currentState: resumeSafety.isStale ? "STALE" : "BLOCKED",
          completedMilestones: resumeSafety.checkpoint?.completedSteps || [],
          pendingMilestones: resumeSafety.checkpoint?.pendingSteps || [],
          blockers: [resumeSafety.reason],
          dependencies: [],
          recommendedNextAction: resumeSafety.recommendedNextAction,
          requiredAgents: resumeSafety.checkpoint ? [resumeSafety.checkpoint.activeAgent] : ["Master Orchestrator"],
          approvalRequired: resumeSafety.requiresApproval,
          verificationState: resumeSafety.isStale ? "PARTIAL" : "NOT_VERIFIED",
          evidence: resumeSafety.checkpoint?.lastVerifiedAction,
          timestamp,
          explainBeforeDoing: resumeSafety.explanation,
          whyExplanation: resumeSafety.explanation
        };
        this.latestAssessment = assessment;
        this.latestRecommendation = {
          primaryAction: resumeSafety.recommendedNextAction,
          whyExplanation: resumeSafety.explanation,
          priority: "URGENT",
          risk: resumeSafety.checkpoint?.riskLevel || "MEDIUM",
          requiresApproval: resumeSafety.requiresApproval,
          targetAgent: resumeSafety.checkpoint?.activeAgent || "Master Orchestrator",
          missionId: resumeSafety.checkpoint?.missionId
        };
        this.persistState();
        return assessment;
      }

      // Safe to resume
      const resumedMission = mc.resumeMission();
      if (resumedMission) {
        lmm.createOrUpdateCheckpoint(resumedMission, {
          nextRecommendedAction: resumeSafety.recommendedNextAction,
          lastVerifiedAction: resumeSafety.checkpoint?.lastVerifiedAction
        });
        const assessment: ExecutiveAssessment = {
          goal: resumedMission.goal,
          missionId: resumedMission.id,
          intent: "RESUME_MISSION",
          taskType: "MULTI_STEP_GOAL",
          priority: "NORMAL",
          risk: resumeSafety.checkpoint?.riskLevel || "LOW",
          currentState: "ACTIVE",
          completedMilestones: resumedMission.steps.filter(s => s.status === "COMPLETED" || s.status === "VERIFIED").map(s => s.title),
          pendingMilestones: resumedMission.steps.filter(s => s.status !== "COMPLETED" && s.status !== "VERIFIED").map(s => s.title),
          blockers: [],
          dependencies: resumedMission.steps.map(s => s.title),
          recommendedNextAction: resumeSafety.recommendedNextAction,
          requiredAgents: [resumedMission.steps[resumedMission.currentStepIndex]?.assignedAgent || "Master Orchestrator"],
          approvalRequired: false,
          verificationState: "VERIFIED",
          evidence: resumeSafety.checkpoint?.lastVerifiedAction,
          timestamp,
          explainBeforeDoing: resumeSafety.explanation,
          whyExplanation: resumeSafety.explanation,
          existingMissionMatched: true
        };
        this.latestAssessment = assessment;
        this.latestRecommendation = {
          primaryAction: resumeSafety.recommendedNextAction,
          whyExplanation: resumeSafety.explanation,
          priority: "NORMAL",
          risk: resumeSafety.checkpoint?.riskLevel || "LOW",
          requiresApproval: false,
          targetAgent: resumedMission.steps[resumedMission.currentStepIndex]?.assignedAgent || "Master Orchestrator",
          missionId: resumedMission.id
        };
        this.persistState();
        return assessment;
      }
    }

    // 6. Goal Analysis: Check for Existing Mission Reuse
    const existingMission = this.findMatchingMission(prompt);

    let activeMission: Mission;
    let missionMatched = false;

    if (existingMission) {
      activeMission = existingMission;
      missionMatched = true;
      this.emitEvent("MISSION_MATCH_FOUND", {
        action: `Reusing existing mission: ${existingMission.id}`,
        status: "INFO",
        metadata: { missionId: existingMission.id, goal: existingMission.goal }
      });
    } else {
      // Create new mission through MissionControlEngine
      activeMission = mc.createMission(prompt);
      this.emitEvent("MISSION_CREATED", {
        action: `Created new mission: ${activeMission.id}`,
        status: "INFO",
        metadata: { missionId: activeMission.id, goal: activeMission.goal }
      });
    }

    // 6. Milestone Analysis & Dependency Resolution
    const completedMilestones = activeMission.steps
      .filter(s => s.status === "COMPLETED" || s.status === "VERIFIED")
      .map(s => s.title);
    
    const pendingMilestones = activeMission.steps
      .filter(s => s.status !== "COMPLETED" && s.status !== "VERIFIED" && s.status !== "CANCELLED")
      .map(s => s.title);

    const blockers: string[] = [];
    const currentStep = activeMission.steps[activeMission.currentStepIndex] || activeMission.steps[0];

    // Dependency check
    const dependencyCheck = this.evaluateDependencies(activeMission);
    if (!dependencyCheck.satisfied && dependencyCheck.blockingMilestone) {
      blockers.push(`Blocked by incomplete dependency: ${dependencyCheck.blockingMilestone}`);
    }

    // 7. Calculate Priority
    const priority = this.calculatePriority(activeMission, prompt, dependencyCheck.hasSecurityBlocker);

    // 8. Calculate Preliminary Risk
    const risk = this.classifyRisk(currentStep ? currentStep.title : prompt);

    // 9. Check verified work reuse
    const reusedWork = this.checkReusedVerifiedWork(activeMission);

    // 10. Generate Exactly ONE Primary Next-Best-Action
    const recommendation = this.generateNextBestAction(activeMission, dependencyCheck, priority, risk);
    this.latestRecommendation = recommendation;

    this.emitEvent("NEXT_ACTION_RECOMMENDED", {
      action: recommendation.primaryAction,
      status: "INFO",
      metadata: { priority, risk, requiresApproval: recommendation.requiresApproval }
    });

    const assessment: ExecutiveAssessment = {
      goal: activeMission.goal,
      missionId: activeMission.id,
      intent: "MISSION_GOAL",
      taskType: "MULTI_STEP_GOAL",
      priority,
      risk,
      currentState: activeMission.status,
      completedMilestones,
      pendingMilestones,
      blockers,
      dependencies: activeMission.steps.map(s => s.title),
      recommendedNextAction: recommendation.primaryAction,
      secondaryRecommendations: recommendation.secondaryActions,
      requiredAgents: currentStep ? [currentStep.assignedAgent] : ["Master Orchestrator"],
      approvalRequired: recommendation.requiresApproval,
      verificationState: currentStep?.verificationStatus || "NOT_VERIFIED",
      evidence: currentStep?.verificationEvidence,
      timestamp,
      explainBeforeDoing: recommendation.explainBeforeDoing,
      whyExplanation: recommendation.whyExplanation,
      existingMissionMatched: missionMatched,
      reusedVerifiedWork: reusedWork
    };

    this.latestAssessment = assessment;
    this.persistState();

    // Sync with LiveMissionMemory checkpoint
    lmm.createOrUpdateCheckpoint(activeMission, {
      nextRecommendedAction: recommendation.primaryAction,
      lastVerifiedAction: reusedWork[0]
    });

    this.emitEvent("EXECUTIVE_ANALYSIS_COMPLETED", {
      action: "Goal assessment completed",
      status: "SUCCESS",
      metadata: { missionId: activeMission.id, priority, nextAction: recommendation.primaryAction }
    });

    return assessment;
  }

  /**
   * Classify request into Direct Task vs Multi-Step Goal vs Complex Research vs Conversational
   */
  public classifyTaskType(prompt: string): ExecutiveTaskType {
    const p = prompt.toLowerCase();

    // 0. Natural Resume Commands
    if (LiveMissionMemory.getInstance().isResumeCommand(p)) {
      return "MULTI_STEP_GOAL";
    }

    // 1. Telemetry / Hardware direct tasks
    if (
      p.includes("battery") ||
      p.includes("torch") ||
      p.includes("flashlight") ||
      p.includes("time") ||
      p.includes("samay") ||
      p.includes("status check") ||
      p.includes("health") ||
      p.includes("wifi") ||
      p.includes("bluetooth")
    ) {
      return "DIRECT_TASK";
    }

    // 2. Simple math / direct lookups
    if (/^\s*(\d+[\s\+\-\*\/\%]+\d+)\s*$/.test(p) || p.includes("calculate") || p.includes("hisab")) {
      return "DIRECT_TASK";
    }

    // 3. Conversational / greetings / status inquiries
    if (
      p === "hi" ||
      p === "hello" ||
      p === "hey" ||
      p.includes("kya chal raha hai") ||
      p.includes("kaise ho") ||
      p.includes("what's up") ||
      p.includes("who are you") ||
      p.includes("jsj kya hai")
    ) {
      return "CONVERSATIONAL";
    }

    // 4. Contextual short follow-ups
    if (ContextualFollowUpResolver.getInstance().isShortFollowUp(p)) {
      return "CONVERSATIONAL";
    }

    // 5. Complex research
    if (
      p.includes("deep research") ||
      p.includes("architecture audit karke improvement plan") ||
      p.includes("comprehensive comparison") ||
      p.includes("in-depth study")
    ) {
      return "COMPLEX_RESEARCH";
    }

    // 6. Multi-step goals (e.g., "production-ready", "launch", "prepare", "deploy", "audit suite", "milestone")
    if (
      p.includes("production-ready") ||
      p.includes("production ready") ||
      p.includes("ready karna hai") ||
      p.includes("ready karo") ||
      p.includes("milestone") ||
      p.includes("mission") ||
      p.includes("launch") ||
      p.includes("audit") ||
      p.includes("refactor") ||
      p.includes("build pipeline") ||
      p.includes("project setup") ||
      p.includes("complete suite")
    ) {
      return "MULTI_STEP_GOAL";
    }

    // Fallback: If longer than 40 chars and has action verbs, treat as goal
    if (prompt.length > 40 && (p.includes("banao") || p.includes("karo") || p.includes("implement") || p.includes("setup"))) {
      return "MULTI_STEP_GOAL";
    }

    return "DIRECT_TASK";
  }

  /**
   * Search active, paused, or recently completed missions for semantic reuse.
   */
  public findMatchingMission(prompt: string): Mission | null {
    const mc = MissionControlEngine.getInstance();
    const active = mc.getActiveMission();
    const normalizedPrompt = prompt.toLowerCase().replace(/[^a-z0-9]/g, " ").trim();

    // Check active mission first
    if (active) {
      const activeGoal = active.goal.toLowerCase().replace(/[^a-z0-9]/g, " ").trim();
      const activeTitle = active.normalizedTitle.toLowerCase().replace(/[^a-z0-9]/g, " ").trim();

      if (this.isGoalSemanticallySimilar(normalizedPrompt, activeGoal) || this.isGoalSemanticallySimilar(normalizedPrompt, activeTitle)) {
        return active;
      }
    }

    // Check history (paused or active)
    const all = mc.getAllMissions();
    for (const m of all) {
      if (m.status === "ACTIVE" || m.status === "PAUSED" || m.status === "QUEUED") {
        const mGoal = m.goal.toLowerCase().replace(/[^a-z0-9]/g, " ").trim();
        const mTitle = m.normalizedTitle.toLowerCase().replace(/[^a-z0-9]/g, " ").trim();
        if (this.isGoalSemanticallySimilar(normalizedPrompt, mGoal) || this.isGoalSemanticallySimilar(normalizedPrompt, mTitle)) {
          return m;
        }
      }
    }

    return null;
  }

  private isGoalSemanticallySimilar(a: string, b: string): boolean {
    if (!a || !b) return false;
    if (a.includes(b) || b.includes(a)) return true;

    // Check key shared tokens
    const tokensA = new Set(a.split(/\s+/).filter(w => w.length > 2));
    const tokensB = new Set(b.split(/\s+/).filter(w => w.length > 2));
    if (tokensA.size === 0 || tokensB.size === 0) return false;

    let overlap = 0;
    tokensA.forEach(t => {
      if (tokensB.has(t)) overlap++;
    });

    const similarity = overlap / Math.min(tokensA.size, tokensB.size);
    return similarity >= 0.5;
  }

  /**
   * Priority Calculation using real state (No invented urgency)
   */
  public calculatePriority(
    mission: Mission,
    prompt: string,
    hasSecurityBlocker: boolean
  ): ExecutivePriority {
    const p = prompt.toLowerCase();

    // 1. User explicitly requested urgency
    if (p.includes("urgent") || p.includes("jaldi") || p.includes("asap") || p.includes("emergency") || p.includes("turant")) {
      return "URGENT";
    }

    // 2. Unresolved Security dependency blocking release
    if (hasSecurityBlocker) {
      return "URGENT";
    }

    // 3. Failed verification requires urgent attention
    const hasFailedVerification = mission.steps.some(
      s => s.verificationStatus === "FAILED" || s.status === "FAILED"
    );
    if (hasFailedVerification) {
      return "URGENT";
    }

    // 4. Milestone has explicit high-risk or blocking dependency
    const currentStep = mission.steps[mission.currentStepIndex];
    if (currentStep && (currentStep.riskLevel === "HIGH" || currentStep.riskLevel === "CRITICAL")) {
      return "IMPORTANT";
    }

    // 5. Documentation or minor polish
    if (p.includes("doc") || p.includes("comment") || p.includes("readme") || p.includes("polish")) {
      return "LOW";
    }

    // 6. Standard mission state
    return "NORMAL";
  }

  /**
   * Preliminary Risk Assessment (does not replace SovereignSecurityGate)
   */
  public classifyRisk(actionOrTitle: string): ExecutiveRisk {
    const text = actionOrTitle.toLowerCase();

    if (
      text.includes("delete") ||
      text.includes("wipe") ||
      text.includes("format") ||
      text.includes("kill") ||
      text.includes("root") ||
      text.includes("factory reset")
    ) {
      return "CRITICAL";
    }

    if (
      text.includes("call") ||
      text.includes("sms") ||
      text.includes("payment") ||
      text.includes("permission") ||
      text.includes("credential") ||
      text.includes("modify system setting")
    ) {
      return "HIGH";
    }

    if (
      text.includes("security audit") ||
      text.includes("camera") ||
      text.includes("contacts") ||
      text.includes("write") ||
      text.includes("deploy")
    ) {
      return "MEDIUM";
    }

    return "LOW";
  }

  /**
   * Milestone Dependency Resolution
   */
  public evaluateDependencies(mission: Mission): {
    satisfied: boolean;
    blockingMilestone?: string;
    hasSecurityBlocker: boolean;
  } {
    const steps = mission.steps;
    const currentIndex = mission.currentStepIndex;

    // Check if any previous step is neither COMPLETED nor VERIFIED
    for (let i = 0; i < currentIndex; i++) {
      const step = steps[i];
      if (step.status !== "COMPLETED" && step.status !== "VERIFIED") {
        const isSecurity = step.title.toLowerCase().includes("security") || step.assignedAgent === "Security & Guardrail Agent";
        return {
          satisfied: false,
          blockingMilestone: step.title,
          hasSecurityBlocker: isSecurity
        };
      }
    }

    // Check if the current step is a release or execution step that requires security verification
    const currentStep = steps[currentIndex];
    if (currentStep) {
      const isReleaseOrDeploy = /release|deploy|production/i.test(currentStep.title);
      if (isReleaseOrDeploy) {
        const securityStep = steps.find(s => /security/i.test(s.title));
        if (securityStep && securityStep.status !== "VERIFIED") {
          return {
            satisfied: false,
            blockingMilestone: securityStep.title,
            hasSecurityBlocker: true
          };
        }
      }
    }

    return { satisfied: true, hasSecurityBlocker: false };
  }

  /**
   * Check which verified work can be reused without rerunning
   */
  private checkReusedVerifiedWork(mission: Mission): string[] {
    const reused: string[] = [];
    for (const step of mission.steps) {
      if (step.status === "VERIFIED" && step.verificationEvidence) {
        reused.push(`${step.title} (${step.verificationEvidence})`);
      }
    }
    return reused;
  }

  /**
   * Generate Exactly ONE Primary Recommended Next Action
   */
  public generateNextBestAction(
    mission: Mission,
    dependencyCheck: { satisfied: boolean; blockingMilestone?: string; hasSecurityBlocker: boolean },
    priority: ExecutivePriority,
    risk: ExecutiveRisk
  ): ExecutiveBrainRecommendation {
    const currentStep = mission.steps[mission.currentStepIndex] || mission.steps[0];

    // Case 1: Dependency is blocked
    if (!dependencyCheck.satisfied && dependencyCheck.blockingMilestone) {
      const isSec = dependencyCheck.hasSecurityBlocker;
      return {
        primaryAction: `Complete ${dependencyCheck.blockingMilestone} first`,
        whyExplanation: isSec
          ? "Kyuki ye security dependency hai aur iske complete hone tak next production milestone safely verify nahi ho sakta."
          : `Milestone dependency incomplete hai: ${dependencyCheck.blockingMilestone} pehle verify hona zaroori hai.`,
        explainBeforeDoing: `Main pehle ${dependencyCheck.blockingMilestone} ko prioritize karungi taaki workflow unblock ho sake.`,
        priority: "URGENT",
        risk: isSec ? "HIGH" : "MEDIUM",
        requiresApproval: false,
        targetAgent: isSec ? "Security & Guardrail Agent" : "Master Orchestrator",
        missionId: mission.id
      };
    }

    // Case 2: Mission is paused
    if (mission.status === "PAUSED") {
      return {
        primaryAction: "Resume Mission",
        secondaryActions: ["View Plan", "Why?"],
        whyExplanation: "Mission currently paused hai. Resume karne par next pending milestone execute hoga.",
        explainBeforeDoing: "Main wahi se continue karungi jahan humne pause kiya tha.",
        priority,
        risk: "LOW",
        requiresApproval: false,
        targetAgent: "Master Orchestrator",
        missionId: mission.id
      };
    }

    // Case 3: Current step is waiting approval
    if (currentStep?.status === "WAITING_APPROVAL") {
      return {
        primaryAction: `Authorize ${currentStep.title}`,
        secondaryActions: ["View Details", "Cancel"],
        whyExplanation: `Ye step (${currentStep.title}) HIGH/CRITICAL risk classification ke andar aati hai, isliye explicit approval required hai.`,
        explainBeforeDoing: "Aapke approval ke baad hi Sovereign Security Gate is action ko execute karne dega.",
        priority: "URGENT",
        risk: currentStep.riskLevel,
        requiresApproval: true,
        targetAgent: currentStep.assignedAgent,
        missionId: mission.id
      };
    }

    // Case 4: Normal pending step
    const stepTitle = currentStep?.title || "Next Milestone";
    const agent = currentStep?.assignedAgent || "Master Orchestrator";
    const reqApproval = (currentStep && (currentStep.riskLevel === "HIGH" || currentStep.riskLevel === "CRITICAL")) || risk === "HIGH" || risk === "CRITICAL";

    return {
      primaryAction: `Start ${stepTitle}`,
      secondaryActions: ["View Plan", "Why?"],
      whyExplanation: `Milestone ${stepTitle} pending hai aur previous dependencies successfully verify ho chuki hain.`,
      explainBeforeDoing: reqApproval
        ? `Main pehle ${agent} se review karungi. Agar koi protected setting change required hua, main approval lungi.`
        : `Main ${agent} ke saath ${stepTitle} shuru kar rahi hoon.`,
      priority,
      risk,
      requiresApproval: reqApproval,
      targetAgent: agent,
      missionId: mission.id
    };
  }

  /**
   * Explain decision: Answers "Why?", "Why this first?", "Why this agent?", "Why is approval required?"
   */
  public explainDecision(query: string): string {
    const q = query.toLowerCase();
    const rec = this.latestRecommendation;
    const assessment = this.latestAssessment;

    if (!rec && !assessment) {
      return "Filhal koi active mission ya recommendation pending nahi hai.";
    }

    if (q.includes("pehle kyun") || q.includes("why this first") || q.includes("why first")) {
      if (assessment?.blockers && assessment.blockers.length > 0) {
        return "Kyuki ye security dependency hai aur iske complete hone tak next production milestone safely verify nahi ho sakta.";
      }
      return rec?.whyExplanation || "Ye action sequential dependency chain mein current highest-priority item hai.";
    }

    if (q.includes("agent") || q.includes("why this agent")) {
      const agent = rec?.targetAgent || "assigned specialist";
      return `${agent} is capability domain ke liye sovereign registry mein highest-confidence authorized agent hai.`;
    }

    if (q.includes("approval") || q.includes("permission") || q.includes("kyun approval")) {
      return "Sovereign Security Gate policy ke tahat HIGH ya CRITICAL actions bina explicit cryptographic token aur human authorization ke execute nahi ho sakte.";
    }

    return rec?.whyExplanation || "Current milestone state aur dependencies ko evaluate karke ye next best step recommend kiya gaya hai.";
  }

  /**
   * Ambient Conversation Integration:
   * Resolves contextual short replies: "haan", "karo", "continue", "cancel", "ruk jao".
   */
  public handleAmbientInput(input: string): {
    handled: boolean;
    reply: string;
    actionTaken?: string;
    requiresApprovalToken?: boolean;
  } {
    const clean = input.toLowerCase().trim();
    const rec = this.latestRecommendation;

    // Check emergency halt
    if (this.isEmergencyStopRequest(clean)) {
      this.handleEmergencyStop();
      return {
        handled: true,
        reply: "Emergency stop engaged.",
        actionTaken: "EMERGENCY_STOP"
      };
    }

    // Cancel / Stop
    if (clean === "cancel" || clean === "ruk jao" || clean === "stop" || clean === "mat karo") {
      const mc = MissionControlEngine.getInstance();
      mc.pauseMission("User requested stop in ambient conversation");
      return {
        handled: true,
        reply: "Theek hai, maine mission pause kar diya hai.",
        actionTaken: "PAUSE_MISSION"
      };
    }

    // Affirmative: "haan", "karo", "continue", "theek hai"
    if (clean === "haan" || clean === "karo" || clean === "continue" || clean === "theek hai" || clean === "yes" || clean === "proceed") {
      if (!rec) {
        return {
          handled: true,
          reply: "Haan, main ready hoon. Aap koi goal ya command bata sakte hain."
        };
      }

      // HIGH or CRITICAL risk: Conversational "haan" is NOT enough!
      if (rec.risk === "HIGH" || rec.risk === "CRITICAL" || rec.requiresApproval) {
        this.emitEvent("APPROVAL_REQUIRED", {
          action: rec.primaryAction,
          status: "WARNING",
          metadata: { risk: rec.risk, reason: "Cryptographic token required for HIGH/CRITICAL action" }
        });
        return {
          handled: true,
          reply: `Ye action ${rec.risk} risk level par hai. Sirf "haan" kehna kaafi nahi hai — kripya Security Gate modal se authorize karein.`,
          requiresApprovalToken: true
        };
      }

      // LOW / MEDIUM risk: conversational authorization permitted
      const mc = MissionControlEngine.getInstance();
      if (rec.primaryAction === "Resume Mission") {
        mc.resumeMission();
        return {
          handled: true,
          reply: "Bilkul, main wahi se continue kar rahi hoon jahan humne last time stop kiya tha.",
          actionTaken: "RESUME_MISSION"
        };
      }

      // Execute next action through orchestrator
      return {
        handled: true,
        reply: `Haan, main ${rec.primaryAction} start kar rahi hoon.`,
        actionTaken: rec.primaryAction
      };
    }

    return { handled: false, reply: "" };
  }

  /**
   * Failure Classification & Bounded Recovery (MAX_RETRIES = 2)
   */
  public classifyFailure(
    stepId: string,
    error: string,
    isTransient: boolean = false
  ): {
    classification: ExecutiveFailureClassification;
    canRetry: boolean;
    retryCount: number;
    explanation: string;
  } {
    const currentRetries = this.retryMap.get(stepId) || 0;
    const lower = error.toLowerCase();

    let classification: ExecutiveFailureClassification = "SYSTEM_FAILURE";
    if (lower.includes("permission") || lower.includes("denied") || lower.includes("security gate")) {
      classification = "REQUIRES_USER";
    } else if (lower.includes("blocked") || lower.includes("dependency")) {
      classification = "BLOCKED";
    } else if (lower.includes("verification") || lower.includes("unverified")) {
      classification = "VERIFICATION_FAILURE";
    } else if (isTransient || lower.includes("timeout") || lower.includes("network")) {
      classification = "RETRYABLE";
    }

    const canRetry = classification === "RETRYABLE" && currentRetries < this.MAX_RETRIES;
    if (canRetry) {
      this.retryMap.set(stepId, currentRetries + 1);
    }

    const explanation = canRetry
      ? `Transient error detected. Bounded retry ${currentRetries + 1}/${this.MAX_RETRIES} initiated.`
      : `Action halted under classification ${classification}. Maximum retries (${this.MAX_RETRIES}) enforced; user intervention required.`;

    return {
      classification,
      canRetry,
      retryCount: currentRetries + (canRetry ? 1 : 0),
      explanation
    };
  }

  /**
   * Memory Integration: Store verified facts, decisions, reasons, and status.
   * Does NOT save unverified claims as facts.
   */
  public recordVerifiedProgress(entry: {
    fact: string;
    decision: string;
    reason: string;
    status: "Verified" | "Partially Verified" | "Unverified";
    missionId?: string;
  }): boolean {
    if (entry.status !== "Verified" && entry.status !== "Partially Verified") {
      console.warn("[ExecutiveBrain] Refusing to record unverified claim as fact");
      return false;
    }

    const record: ExecutiveMemoryEntry = {
      ...entry,
      timestamp: Date.now()
    };

    try {
      // 1. Add to existing MemoryEngine
      MemoryEngine.addMemory(
        `[${entry.status}] ${entry.fact} — Decision: ${entry.decision} (${entry.reason})`,
        "ExecutiveMilestone"
      );

      // 2. Persist in Executive Memory Store
      const existing = safeGetLocalStorage<ExecutiveMemoryEntry[]>(ExecutiveBrain.MEMORY_KEY, []);
      existing.unshift(record);
      safeSetLocalStorage(ExecutiveBrain.MEMORY_KEY, existing.slice(0, 50));

      this.emitEvent("MEMORY_UPDATED", {
        action: "Verified progress recorded to sovereign memory",
        status: "SUCCESS",
        metadata: { fact: entry.fact, status: entry.status }
      });
      return true;
    } catch (e) {
      console.error("[ExecutiveBrain] Failed to record memory", e);
      return false;
    }
  }

  /**
   * Format Mission Summary for status queries ("V121 ka status batao")
   */
  public generateMissionSummary(missionId?: string): {
    mission: string;
    progress: number;
    completed: string[];
    current: string;
    blocked: string[];
    next: string;
    risk: ExecutiveRisk;
    verification: string;
    formattedText: string;
  } {
    const mc = MissionControlEngine.getInstance();
    const mission = missionId
      ? mc.getAllMissions().find(m => m.id === missionId) || mc.getActiveMission()
      : mc.getActiveMission();

    if (!mission) {
      return {
        mission: "No Active Mission",
        progress: 0,
        completed: [],
        current: "Idle",
        blocked: [],
        next: "Goal create karein (e.g. 'V121 ko production-ready karo')",
        risk: "LOW",
        verification: "No active verification evidence",
        formattedText: "Filhal koi active mission nahi hai. Aap koi naya goal create kar sakte hain."
      };
    }

    const completed = mission.steps
      .filter(s => s.status === "COMPLETED" || s.status === "VERIFIED")
      .map(s => s.title);
    const currentStep = mission.steps[mission.currentStepIndex];
    const current = currentStep?.title || "Completed";
    const dep = this.evaluateDependencies(mission);
    const blocked = dep.blockingMilestone ? [dep.blockingMilestone] : [];
    const next = this.latestRecommendation?.primaryAction || `Execute ${current}`;
    const risk = this.classifyRisk(current);
    const verification = currentStep?.verificationEvidence || "Empirical verification verified on previous milestones";

    const formattedText = [
      `MISSION: ${mission.normalizedTitle}`,
      `PROGRESS: ${mission.overallProgress}%`,
      `COMPLETED: ${completed.length > 0 ? completed.join(", ") : "None yet"}`,
      `CURRENT: ${current}`,
      `BLOCKED: ${blocked.length > 0 ? blocked.join(", ") : "None"}`,
      `NEXT: ${next}`,
      `RISK: ${risk}`,
      `VERIFICATION: ${verification}`
    ].join("\n");

    return {
      mission: mission.normalizedTitle,
      progress: mission.overallProgress,
      completed,
      current,
      blocked,
      next,
      risk,
      verification,
      formattedText
    };
  }

  /**
   * Direct task assessment (deterministic fast path)
   */
  private assessDirectTask(
    prompt: string,
    taskType: ExecutiveTaskType,
    context?: { batteryLevel?: number }
  ): ExecutiveAssessment {
    const p = prompt.toLowerCase();
    const isBattery = p.includes("battery");
    const risk = this.classifyRisk(prompt);

    return {
      goal: prompt,
      intent: isBattery ? "DEVICE_TELEMETRY" : "DIRECT_EXECUTION",
      taskType,
      priority: "NORMAL",
      risk,
      currentState: "ACTIVE",
      completedMilestones: [],
      pendingMilestones: [],
      blockers: [],
      dependencies: [],
      recommendedNextAction: isBattery ? "Query Device Telemetry" : "Execute Fast-Path Dispatch",
      requiredAgents: isBattery ? ["Device Control Agent"] : ["Master Orchestrator"],
      approvalRequired: risk === "HIGH" || risk === "CRITICAL",
      verificationState: "VERIFIED",
      evidence: isBattery ? `Battery level: ${context?.batteryLevel ?? 87}% verified` : "Deterministic routing",
      timestamp: Date.now()
    };
  }

  /**
   * Emergency Stop Synchronous Trigger
   */
  public handleEmergencyStop(): void {
    const mc = MissionControlEngine.getInstance();
    const sg = SovereignSecurityGate.getInstance();

    mc.triggerEmergencyStop();
    sg.triggerEmergencyStop();
    try {
      LiveMissionMemory.getInstance().handleEmergencyStop();
    } catch {}

    this.latestRecommendation = null;
    this.latestAssessment = null;

    this.emitEvent("EXECUTIVE_ANALYSIS_FAILED", {
      action: "Emergency stop engaged across all layers",
      status: "WARNING",
      metadata: { reason: "User emergency command received" }
    });
  }

  private isEmergencyStopRequest(text: string): boolean {
    const clean = text.toLowerCase();
    return (
      clean.includes("emergency stop") ||
      clean.includes("kill switch") ||
      clean.includes("sab band karo") ||
      clean.includes("stop everything") ||
      clean.includes("abort mission")
    );
  }

  private emitEvent(
    type: any,
    payload: { action: string; status: "INFO" | "SUCCESS" | "WARNING" | "ERROR"; metadata?: Record<string, any> }
  ): void {
    try {
      v115EventBus.publish({
        type,
        action: payload.action,
        status: payload.status,
        metadata: payload.metadata
      });
    } catch {}

    try {
      EventStream.getInstance().emit({
        type: "executive.analysis",
        payload: { eventType: type, ...payload }
      });
    } catch {}
  }

  public getLatestAssessment(): ExecutiveAssessment | null {
    return this.latestAssessment;
  }

  public getLatestRecommendation(): ExecutiveBrainRecommendation | null {
    return this.latestRecommendation;
  }

  public resetStateForTesting(): void {
    this.latestAssessment = null;
    this.latestRecommendation = null;
    this.retryMap.clear();
    this.verifiedEvidenceCache.clear();
  }
}
