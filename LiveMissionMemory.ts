/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Live Mission Memory
 * Persistent Context & "While You Were Away" Experience Layer
 * 
 * Architecture:
 * USER ↓ CONVERSATION / VOICE ↓ LIVE MISSION MEMORY ↓ EXECUTIVE BRAIN ↓ MISSION CONTROL
 * ↓ SPECIALIST AGENTS ↓ SECURITY GATE ↓ EXECUTION ↓ TRUTH VERIFICATION
 * ↓ LIVE MISSION MEMORY UPDATE ↓ NATURAL RESPONSE
 * 
 * Principles:
 * 1. Only verified memory is stored as facts. Assumptions are never saved as facts.
 * 2. Never blindly resume actions without safety, dependency, and approval validation.
 * 3. Never repeat verified work unnecessarily.
 * 4. While-You-Were-Away reflects genuine changes; never fabricates background activity.
 * 5. Emergency Stop always overrides Live Mission Memory and persists an emergency checkpoint.
 */

import {
  LiveMissionCheckpoint,
  WhileYouWereAwaySummary,
  MissionTimelineEvent,
  TimelineEventType,
  ResumeSafetyEvaluation,
  VerifiedEvidenceItem,
  FailedAttemptItem,
  EvidenceValidity
} from "../types/LiveMissionMemory";
import { Mission, MissionStep, MissionControlEngine } from "./MissionControlEngine";
import { ExecutiveBrain } from "./ExecutiveBrain";
import { SovereignSecurityGate } from "./SovereignSecurityGate";
import { MemoryEngine } from "./MemoryEngine";
import { SpecialistAgentRole } from "./AgentRoutingPolicy";
import { v115EventBus } from "../v115/V115EventBus";
import { EventStream } from "./EventStream";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";

interface SessionMeta {
  sessionId: string;
  lastSessionTime: number;
  currentSessionTime: number;
  sessionCount: number;
}

export class LiveMissionMemory {
  private static instance: LiveMissionMemory;
  private static CHECKPOINT_STORAGE_KEY = "jsj_live_mission_checkpoints";
  private static TIMELINE_STORAGE_KEY = "jsj_live_mission_timeline";
  private static SESSION_STORAGE_KEY = "jsj_live_mission_session_meta";

  private currentSessionId: string;
  private lastSessionTime: number = 0;
  private checkpoints: Map<string, LiveMissionCheckpoint> = new Map();
  private timeline: MissionTimelineEvent[] = [];
  private readonly MAX_TIMELINE_EVENTS = 100;
  private readonly MAX_CHECKPOINTS = 20;

  private constructor() {
    this.currentSessionId = "sess_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
    this.initSession();
    this.loadState();
  }

  public static getInstance(): LiveMissionMemory {
    if (!LiveMissionMemory.instance) {
      LiveMissionMemory.instance = new LiveMissionMemory();
    }
    return LiveMissionMemory.instance;
  }

  /**
   * Initialize session metadata & calculate time away
   */
  private initSession(): void {
    try {
      const meta = safeGetLocalStorage<SessionMeta | null>(LiveMissionMemory.SESSION_STORAGE_KEY, null);
      const now = Date.now();
      if (meta && meta.currentSessionTime) {
        this.lastSessionTime = meta.currentSessionTime;
        const updated: SessionMeta = {
          sessionId: this.currentSessionId,
          lastSessionTime: meta.currentSessionTime,
          currentSessionTime: now,
          sessionCount: (meta.sessionCount || 1) + 1
        };
        safeSetLocalStorage(LiveMissionMemory.SESSION_STORAGE_KEY, updated);
      } else {
        this.lastSessionTime = now - 3600 * 1000; // 1 hr baseline if new
        const initial: SessionMeta = {
          sessionId: this.currentSessionId,
          lastSessionTime: this.lastSessionTime,
          currentSessionTime: now,
          sessionCount: 1
        };
        safeSetLocalStorage(LiveMissionMemory.SESSION_STORAGE_KEY, initial);
      }
    } catch {
      this.lastSessionTime = Date.now() - 3600 * 1000;
    }
  }

  /**
   * Load checkpoints and timeline from persistent storage
   */
  private loadState(): void {
    this.emitEvent("LIVE_MEMORY_LOAD_STARTED", {
      action: "Loading persistent mission context and checkpoints",
      status: "INFO",
      metadata: { sessionId: this.currentSessionId }
    });

    try {
      const savedCheckpoints = safeGetLocalStorage<LiveMissionCheckpoint[]>(
        LiveMissionMemory.CHECKPOINT_STORAGE_KEY,
        []
      );
      this.checkpoints.clear();
      for (const cp of savedCheckpoints) {
        this.checkpoints.set(cp.missionId, cp);
      }

      this.timeline = safeGetLocalStorage<MissionTimelineEvent[]>(
        LiveMissionMemory.TIMELINE_STORAGE_KEY,
        []
      );

      this.emitEvent("LIVE_MEMORY_LOAD_COMPLETED", {
        action: "Persistent mission context loaded successfully",
        status: "SUCCESS",
        metadata: {
          checkpointsCount: this.checkpoints.size,
          timelineCount: this.timeline.length
        }
      });
    } catch (e) {
      console.warn("[LiveMissionMemory] Failed to load persistent state:", e);
    }
  }

  /**
   * Redact sensitive credentials before storing
   */
  public scrubData<T>(data: T): T {
    if (!data) return data;
    try {
      const str = JSON.stringify(data);
      const scrubbed = str
        .replace(/(AIza[0-9A-Za-z_\-]{20,})/g, "[REDACTED_GEMINI_KEY]")
        .replace(/(sk-[a-zA-Z0-9_\-]{20,})/g, "[REDACTED_KEY]")
        .replace(/(Bearer\s+[a-zA-Z0-9_\-\.]+)/gi, "Bearer [REDACTED_TOKEN]")
        .replace(/(password\s*[:=]\s*)[^"\s,}\]]+/gi, "$1[REDACTED]")
        .replace(/(token\s*[:=]\s*)[^"\s,}\]]+/gi, "$1[REDACTED]");
      return JSON.parse(scrubbed) as T;
    } catch {
      return data;
    }
  }

  private persistCheckpoints(): void {
    try {
      const list = Array.from(this.checkpoints.values()).slice(0, this.MAX_CHECKPOINTS);
      const cleanList = this.scrubData(list);
      safeSetLocalStorage(LiveMissionMemory.CHECKPOINT_STORAGE_KEY, cleanList);
    } catch (e) {
      console.warn("[LiveMissionMemory] Failed to persist checkpoints:", e);
    }
  }

  private persistTimeline(): void {
    try {
      const cleanTimeline = this.scrubData(this.timeline.slice(0, this.MAX_TIMELINE_EVENTS));
      safeSetLocalStorage(LiveMissionMemory.TIMELINE_STORAGE_KEY, cleanTimeline);
    } catch (e) {
      console.warn("[LiveMissionMemory] Failed to persist timeline:", e);
    }
  }

  /**
   * 1. Checkpoint Creation & Update from a Mission
   */
  public createOrUpdateCheckpoint(
    mission: Mission,
    details?: {
      lastAction?: string;
      lastVerifiedAction?: string;
      nextRecommendedAction?: string;
      approvalTokenId?: string;
      approvalTokenExpiresAt?: number;
      isStale?: boolean;
    }
  ): LiveMissionCheckpoint {
    const now = Date.now();
    const currStepIndex = Math.min(mission.currentStepIndex, mission.steps.length - 1);
    const currStep = mission.steps[currStepIndex] || mission.steps[0];

    const completedSteps = mission.steps
      .filter(s => s.status === "COMPLETED" || s.status === "VERIFIED")
      .map(s => s.title);

    const pendingSteps = mission.steps
      .filter(s => s.status !== "COMPLETED" && s.status !== "VERIFIED" && s.status !== "CANCELLED")
      .map(s => s.title);

    const blockedSteps = mission.steps
      .filter(s => s.status === "BLOCKED")
      .map(s => s.title);

    const verifiedEvidence: VerifiedEvidenceItem[] = mission.steps
      .filter(s => s.status === "VERIFIED" && !!s.verificationEvidence)
      .map(s => ({
        milestone: s.title,
        evidence: s.verificationEvidence!,
        timestamp: s.completedAt || now,
        valid: true,
        validity: "VALID"
      }));

    const failedAttempts: FailedAttemptItem[] = mission.steps
      .filter(s => s.status === "FAILED" && !!s.error)
      .map(s => ({
        milestone: s.title,
        error: s.error!,
        timestamp: s.completedAt || now,
        retryCount: s.retryCount
      }));

    const assignedAgents: Record<string, SpecialistAgentRole> = {};
    mission.steps.forEach(s => {
      assignedAgents[s.title] = s.assignedAgent;
    });

    const existingCp = this.checkpoints.get(mission.id);

    const approvalRequired = currStep ? (currStep.riskLevel === "HIGH" || currStep.riskLevel === "CRITICAL" || currStep.requiresApproval) : false;
    let approvalState: "PENDING" | "APPROVED" | "DENIED" | "NONE" = "NONE";
    if (approvalRequired) {
      approvalState = currStep.status === "WAITING_APPROVAL" ? "PENDING" : (currStep.status === "RUNNING" || currStep.status === "VERIFIED" ? "APPROVED" : "PENDING");
    }

    // Phase 2 Safe Checkpoint Preservation:
    // Never overwrite a previously verified checkpoint with an unverified/degraded result
    const preservedCompletedSteps = Array.from(new Set([
      ...(existingCp?.completedSteps || []),
      ...completedSteps
    ]));

    const preservedEvidence = [...(existingCp?.verifiedEvidence || [])];
    for (const ev of verifiedEvidence) {
      if (!preservedEvidence.some(p => p.milestone === ev.milestone && p.evidence === ev.evidence)) {
        preservedEvidence.push(ev);
      }
    }

    const lastVerifiedAction = (completedSteps.length > 0 ? completedSteps[completedSteps.length - 1] : undefined) ||
      details?.lastVerifiedAction ||
      existingCp?.lastVerifiedAction;

    const rawCheckpoint: LiveMissionCheckpoint = {
      missionId: mission.id,
      checkpointId: "cp_" + mission.id + "_" + now.toString(36),
      goal: mission.goal,
      milestoneId: currStep?.id || "step_0",
      milestoneIndex: currStepIndex,
      state: currStep?.status || "QUEUED",
      missionStatus: mission.status,
      completedSteps: preservedCompletedSteps,
      pendingSteps,
      blockedSteps,
      verifiedEvidence: preservedEvidence,
      failedAttempts,
      activeAgent: currStep?.assignedAgent || "Master Orchestrator",
      assignedAgents,
      approvalRequired,
      approvalState,
      approvalTokenId: details?.approvalTokenId || currStep?.approvalToken,
      approvalTokenIssuedAt: details?.approvalTokenId ? now : undefined,
      approvalTokenExpiresAt: details?.approvalTokenExpiresAt || (details?.approvalTokenId ? now + 600000 : undefined),
      lastAction: details?.lastAction || existingCp?.lastAction || `Initialized ${currStep?.title}`,
      lastVerifiedAction,
      nextRecommendedAction: details?.nextRecommendedAction || (pendingSteps.length > 0 ? `Start ${pendingSteps[0]}` : "Finalize Mission"),
      riskLevel: currStep?.riskLevel || "LOW",
      createdAt: existingCp?.createdAt || now,
      updatedAt: now,
      lastActiveAt: now,
      sessionId: this.currentSessionId,
      evidenceStatus: details?.isStale ? "STALE" : (existingCp?.evidenceStatus === "INVALIDATED" ? "INVALIDATED" : "VALID"),
      isStale: !!details?.isStale || (existingCp?.isStale || false),
      emergencyStopped: mission.status === "STOPPED"
    };

    const checkpoint = this.scrubData(rawCheckpoint);

    this.checkpoints.set(mission.id, checkpoint);
    this.persistCheckpoints();

    // Record verified checkpoint into MemoryEngine
    MemoryEngine.addMemory(
      `[MISSION_CHECKPOINT] Goal: "${checkpoint.goal}" | Milestone: "${currStep?.title}" | Progress: ${mission.overallProgress}%`,
      "MISSION_CHECKPOINT"
    );

    this.recordTimelineEvent({
      missionId: mission.id,
      type: "CHECKPOINT_SAVED",
      state: checkpoint.state,
      agent: checkpoint.activeAgent,
      evidence: checkpoint.lastVerifiedAction,
      details: `Checkpoint saved at milestone ${currStepIndex + 1}/${mission.steps.length}: ${currStep?.title}`
    });

    this.emitEvent(existingCp ? "CHECKPOINT_UPDATED" : "CHECKPOINT_CREATED", {
      action: `Mission checkpoint ${existingCp ? "updated" : "created"} for ${mission.id}`,
      status: "SUCCESS",
      metadata: { missionId: mission.id, milestone: currStep?.title }
    });

    return checkpoint;
  }

  /**
   * 2. Evidence Invalidation
   */
  public invalidateEvidence(missionId: string, reason: string): boolean {
    const cp = this.checkpoints.get(missionId);
    if (!cp) return false;

    cp.evidenceStatus = "INVALIDATED";
    cp.isStale = true;
    cp.verifiedEvidence.forEach(ev => {
      ev.valid = false;
      ev.validity = "INVALIDATED";
      ev.invalidationReason = reason;
    });
    cp.updatedAt = Date.now();

    this.checkpoints.set(missionId, cp);
    this.persistCheckpoints();

    this.recordTimelineEvent({
      missionId,
      type: "CHECKPOINT_SAVED",
      state: "STALE",
      agent: cp.activeAgent,
      details: `Evidence invalidated: ${reason}`
    });

    this.emitEvent("CHECKPOINT_INVALIDATED", {
      action: `Evidence invalidated for ${missionId}: ${reason}`,
      status: "WARNING",
      metadata: { missionId, reason }
    });

    return true;
  }

  /**
   * 3. Evaluate Resume Safety (Never blindly resume an old action)
   */
  public evaluateResumeSafety(missionId?: string): ResumeSafetyEvaluation {
    const mc = MissionControlEngine.getInstance();
    const sg = SovereignSecurityGate.getInstance();

    // 1. Emergency Stop Check
    if (sg.isEmergencyStopped()) {
      this.emitEvent("MISSION_RESUME_BLOCKED", {
        action: "Resume blocked by active Emergency Stop",
        status: "ERROR",
        metadata: { reason: "Emergency kill switch is actively engaged" }
      });
      return {
        canResume: false,
        reason: "EMERGENCY_STOP_ACTIVE",
        isStale: false,
        requiresApproval: true,
        recommendedNextAction: "Deactivate Emergency Stop first",
        explanation: "Emergency Stop active hai. Jab tak system reset nahi hota, koi action resume nahi ho sakti."
      };
    }

    // 2. Select target checkpoint
    let targetCp: LiveMissionCheckpoint | undefined;
    if (missionId) {
      targetCp = this.checkpoints.get(missionId);
    } else {
      // Find latest active or paused
      const ranked = this.rankResumableMissions();
      targetCp = ranked[0];
    }

    if (!targetCp) {
      return {
        canResume: false,
        reason: "NO_MISSION_FOUND",
        isStale: false,
        requiresApproval: false,
        recommendedNextAction: "Start a new goal",
        explanation: "Filhal koi resumable mission checkpoint nahi mila."
      };
    }

    // 3. Stale Checkpoint Check (> 7 days or explicitly marked stale/invalidated)
    const ageMs = Date.now() - targetCp.updatedAt;
    const isTooOld = ageMs > 7 * 24 * 3600 * 1000;
    if (targetCp.isStale || targetCp.evidenceStatus === "INVALIDATED" || isTooOld) {
      return {
        canResume: false,
        reason: "STALE_CHECKPOINT",
        isStale: true,
        requiresApproval: false,
        checkpoint: targetCp,
        recommendedNextAction: `Verify current state of ${targetCp.goal}`,
        explanation: "Ye checkpoint purana ho gaya hai. Main pehle current state verify karungi."
      };
    }

    // 4. Approval Continuity Check
    // If HIGH or CRITICAL risk, verify that token is still valid and not expired
    if (targetCp.approvalRequired) {
      const now = Date.now();
      const tokenExpired = targetCp.approvalTokenExpiresAt ? now > targetCp.approvalTokenExpiresAt : true;
      const tokenMissing = !targetCp.approvalTokenId;

      if (tokenExpired || tokenMissing) {
        return {
          canResume: false,
          reason: "APPROVAL_EXPIRED",
          isStale: false,
          requiresApproval: true,
          checkpoint: targetCp,
          recommendedNextAction: `Request fresh approval for ${targetCp.pendingSteps[0] || targetCp.goal}`,
          explanation: `Action HIGH/CRITICAL risk level par hai aur purana approval token expire ho gaya hai. Fresh approval required hai.`
        };
      }
    }

    // 5. Dependency Check through ExecutiveBrain
    const activeM = mc.getAllMissions().find(m => m.id === targetCp!.missionId) || mc.getActiveMission();
    if (activeM) {
      const depCheck = ExecutiveBrain.getInstance().evaluateDependencies(activeM);
      if (!depCheck.satisfied && depCheck.blockingMilestone) {
        return {
          canResume: false,
          reason: "BLOCKED_DEPENDENCY",
          isStale: false,
          requiresApproval: false,
          checkpoint: targetCp,
          recommendedNextAction: `Complete ${depCheck.blockingMilestone} first`,
          explanation: `Milestone dependency incomplete hai: ${depCheck.blockingMilestone} pehle verify hona zaroori hai.`
        };
      }
    }

    // 6. Safe to Resume
    const nextAction = targetCp.nextRecommendedAction || (targetCp.pendingSteps[0] ? `Continue ${targetCp.pendingSteps[0]}` : "Resume Mission");
    return {
      canResume: true,
      reason: "SAFE",
      isStale: false,
      requiresApproval: false,
      checkpoint: targetCp,
      recommendedNextAction: nextAction,
      explanation: `State valid hai. Last milestone "${targetCp.lastVerifiedAction || 'Architecture'}" verified hai. Wahi se continue kar rahe hain.`
    };
  }

  /**
   * 4. Resume Natural Command Recognition
   */
  public isResumeCommand(text: string): boolean {
    const clean = text.toLowerCase().trim();
    return (
      clean.includes("continue karo") ||
      clean.includes("continue my last task") ||
      clean.includes("jahan chhoda tha") ||
      clean.includes("last mission resume") ||
      clean.includes("kaam continue") ||
      clean.includes("kal wala task") ||
      clean.includes("wahi se karo") ||
      clean.includes("v121 continue") ||
      clean.includes("v121 pe kaam continue") ||
      clean.includes("resume karo")
    );
  }

  /**
   * 5. Rank Multiple Resumable Missions
   * Priority:
   * 1. ACTIVE + BLOCKING
   * 2. WAITING_APPROVAL
   * 3. RUNNING
   * 4. IMPORTANT
   * 5. PAUSED
   * 6. LOW PRIORITY
   */
  public rankResumableMissions(): LiveMissionCheckpoint[] {
    const list = Array.from(this.checkpoints.values()).filter(cp => cp.missionStatus !== "COMPLETED" && cp.missionStatus !== "CANCELLED");

    return list.sort((a, b) => {
      const score = (cp: LiveMissionCheckpoint) => {
        let pts = 0;
        if (cp.missionStatus === "ACTIVE" && cp.blockedSteps.length > 0) pts += 100;
        if (cp.state === "WAITING_APPROVAL" || cp.approvalState === "PENDING") pts += 80;
        if (cp.state === "RUNNING") pts += 60;
        if (cp.riskLevel === "HIGH" || cp.riskLevel === "CRITICAL") pts += 40;
        if (cp.missionStatus === "PAUSED") pts += 20;
        return pts + (cp.updatedAt / 1000000000000);
      };
      return score(b) - score(a);
    });
  }

  /**
   * Generate Disambiguation Prompt if multiple missions are candidates
   */
  public getDisambiguationPrompt(missions: LiveMissionCheckpoint[]): string {
    if (missions.length < 2) return "";
    const m1 = missions[0].goal;
    const m2 = missions[1].goal;
    return `Do missions available hain — "${m1}" aur "${m2}". Kaunsa continue karun?`;
  }

  /**
   * 6. "While You Were Away" Genuine Summary
   */
  public getWhileYouWereAwaySummary(): WhileYouWereAwaySummary {
    const now = Date.now();
    const elapsedMs = Math.max(0, now - this.lastSessionTime);
    const elapsedHours = Math.round((elapsedMs / (1000 * 60 * 60)) * 10) / 10;

    // Inspect events that occurred since lastSessionTime
    const recentEvents = this.timeline.filter(e => e.timestamp >= this.lastSessionTime);
    const activeCheckpoints = Array.from(this.checkpoints.values());

    const completedMilestones: string[] = [];
    let testsVerifiedCount = 0;
    let pendingApprovalsCount = 0;
    const failedTests: string[] = [];

    for (const cp of activeCheckpoints) {
      if (cp.approvalState === "PENDING" || cp.state === "WAITING_APPROVAL") {
        pendingApprovalsCount++;
      }
      for (const ev of cp.verifiedEvidence) {
        if (ev.timestamp >= this.lastSessionTime && ev.valid) {
          testsVerifiedCount++;
          if (!completedMilestones.includes(ev.milestone)) {
            completedMilestones.push(ev.milestone);
          }
        }
      }
      for (const fail of cp.failedAttempts) {
        if (fail.timestamp >= this.lastSessionTime) {
          failedTests.push(`${fail.milestone} (${fail.error})`);
        }
      }
    }

    const hasUpdates = completedMilestones.length > 0 || testsVerifiedCount > 0 || pendingApprovalsCount > 0 || failedTests.length > 0;

    let recommendedAction = "Continue active mission";
    const primaryCp = this.rankResumableMissions()[0];
    if (primaryCp) {
      if (pendingApprovalsCount > 0) {
        recommendedAction = `Authorize ${primaryCp.pendingSteps[0] || 'pending milestone'}`;
      } else if (failedTests.length > 0) {
        recommendedAction = `Review recovery checkpoint for ${failedTests[0].split(' ')[0]}`;
      } else {
        recommendedAction = primaryCp.nextRecommendedAction || `Continue ${primaryCp.goal}`;
      }
    }

    const summaryMessage = hasUpdates
      ? `While you were away:\n${completedMilestones.map(m => `✓ ${m} completed`).join("\n")}${testsVerifiedCount > 0 ? `\n✓ ${testsVerifiedCount} tests verified` : ""}${pendingApprovalsCount > 0 ? `\n⚠ ${pendingApprovalsCount} approval pending` : ""}${failedTests.map(f => `\n✕ ${f}`).join("")}\nRecommended:\n▶ ${recommendedAction}`
      : "Nothing changed since your last session.";

    const spokenMessage = hasUpdates
      ? `Welcome back Sohil. Aapke last session ke baad ${completedMilestones.length} milestones update hue hain aur ${pendingApprovalsCount} approval pending hai.`
      : "Welcome back Sohil. Koi important mission update nahi hua.";

    this.emitEvent("WHILE_AWAY_SUMMARY_READY", {
      action: "While-You-Were-Away summary computed",
      status: "INFO",
      metadata: { hasUpdates, elapsedHours, pendingApprovalsCount }
    });

    return {
      hasUpdates,
      completedMilestones,
      testsVerifiedCount,
      pendingApprovalsCount,
      failedTests,
      recommendedAction,
      lastSessionTime: this.lastSessionTime,
      elapsedHours,
      summaryMessage,
      spokenMessage
    };
  }

  /**
   * 7. Record a Timeline Event
   */
  public recordTimelineEvent(
    eventInput: Omit<MissionTimelineEvent, "id" | "timestamp" | "sessionId">
  ): MissionTimelineEvent {
    const event: MissionTimelineEvent = {
      id: "tle_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6),
      timestamp: Date.now(),
      sessionId: this.currentSessionId,
      ...eventInput
    };

    this.timeline.unshift(event);
    if (this.timeline.length > this.MAX_TIMELINE_EVENTS) {
      this.timeline.pop();
    }
    this.persistTimeline();

    // Also emit to core EventStream
    try {
      EventStream.getInstance().emit({
        type: "live_memory.checkpoint",
        payload: { ...event }
      });
    } catch {}

    return event;
  }

  /**
   * 8. Emergency Stop Universal Halt
   */
  public handleEmergencyStop(): void {
    const now = Date.now();
    for (const [id, cp] of this.checkpoints.entries()) {
      if (cp.missionStatus === "ACTIVE") {
        cp.missionStatus = "STOPPED";
        cp.emergencyStopped = true;
        cp.updatedAt = now;
        this.checkpoints.set(id, cp);
      }
    }
    this.persistCheckpoints();

    this.recordTimelineEvent({
      missionId: "global",
      type: "MISSION_STOPPED",
      state: "STOPPED",
      agent: "Master Orchestrator",
      details: "Emergency Stop triggered: Universal mission halt recorded in LiveMissionMemory"
    });
  }

  public getCheckpoint(missionId: string): LiveMissionCheckpoint | null {
    return this.checkpoints.get(missionId) || null;
  }

  public getLatestCheckpoint(): LiveMissionCheckpoint | null {
    const ranked = this.rankResumableMissions();
    return ranked[0] || null;
  }

  public getAllCheckpoints(): LiveMissionCheckpoint[] {
    return Array.from(this.checkpoints.values());
  }

  public getTimeline(limit: number = 20): MissionTimelineEvent[] {
    return this.timeline.slice(0, limit);
  }

  public resetStateForTesting(): void {
    this.checkpoints.clear();
    this.timeline = [];
    this.lastSessionTime = Date.now() - 3600 * 1000;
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
        type: "live_memory.checkpoint",
        payload: { eventType: type, ...payload }
      });
    } catch {}
  }
}
