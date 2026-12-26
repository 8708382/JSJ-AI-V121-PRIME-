/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V21.1.2 — Contextual Follow-Up Resolution & Action Continuity Engine
 * 
 * Resolves short, context-dependent follow-up messages ("Kro", "Haan", "Btao", "Kar", 
 * "Continue", "Aage", "Next", "Ye wala", "Bnao", "Samjhao", "Complete karo", etc.)
 * by referencing recent conversation history and active task state.
 * 
 * Critical Safety & Architectural Rules:
 * 1. EMERGENCY STOP ALWAYS OVERRIDES: Emergency commands immediately engage the killswitch
 *    and NEVER resolve as a continuation of previous tasks.
 * 2. PERMISSION SAFETY: Follow-ups resolving to HIGH or CRITICAL actions (e.g. phone calls, SMS)
 *    NEVER bypass authorization. They must require explicit user confirmation.
 * 3. NO FABRICATED CONTEXT: If no previous context exists, ask ONE concise clarification.
 *    Never produce a long generic meta-analysis ("This is an analytical inquiry...").
 */

export type FollowUpIntentType =
  | "CONTINUE_PREVIOUS"
  | "CONFIRM_PREVIOUS"
  | "EXECUTE_PREVIOUS"
  | "EXPAND_PREVIOUS"
  | "EXPLAIN_PREVIOUS"
  | "COMPARE_PREVIOUS"
  | "CREATE_PREVIOUS"
  | "FIX_PREVIOUS"
  | "MODIFY_PREVIOUS"
  | "NEXT_STEP"
  | "CLARIFICATION_REQUIRED";

export type TaskStateStatus =
  | "ACTIVE"
  | "WAITING_FOR_CONFIRMATION"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED"
  | "EMERGENCY_STOPPED";

export interface ConversationTaskState {
  taskId: string;
  originalUserRequest: string;
  resolvedIntent: string;
  status: TaskStateStatus;
  lastAssistantAction?: string;
  pendingAction?: string;
  timestamp: number;
  confidence: "HIGH" | "MEDIUM" | "LOW";
  riskLevel: "LOW" | "HIGH" | "CRITICAL";
  category?: string;
}

export interface ResolutionResult {
  isFollowUp: boolean;
  followUpType?: FollowUpIntentType;
  confidence: "HIGH" | "MEDIUM" | "LOW";
  resolvedPrompt: string;
  targetTask?: ConversationTaskState;
  clarificationNeeded: boolean;
  clarificationMessage?: string;
  isEmergencyStop: boolean;
  requiresPermission: boolean;
  permissionDetails?: {
    title: string;
    message: string;
    type: "CALL" | "SMS" | "DISPATCH";
  };
}

export class ContextualFollowUpResolver {
  private static instance: ContextualFollowUpResolver;
  private activeTask: ConversationTaskState | null = null;
  private taskHistory: ConversationTaskState[] = [];

  private constructor() {}

  public static getInstance(): ContextualFollowUpResolver {
    if (!ContextualFollowUpResolver.instance) {
      ContextualFollowUpResolver.instance = new ContextualFollowUpResolver();
    }
    return ContextualFollowUpResolver.instance;
  }

  /**
   * Emergency commands must immediately engage kill switch and bypass follow-up resolution.
   */
  public isEmergencyCommand(message: string): boolean {
    const lower = message.trim().toLowerCase();
    return (
      lower.includes("emergency stop") ||
      lower.includes("emergency switch") ||
      lower.includes("kill switch") ||
      lower.includes("ruk jao") ||
      lower.includes("sab band karo") ||
      lower.includes("abort all") ||
      lower.includes("stop all") ||
      lower === "stop" ||
      lower === "abort" ||
      lower === "halt"
    );
  }

  /**
   * Detects whether an input is a short follow-up or continuity command.
   */
  public isShortFollowUp(message: string): boolean {
    const raw = message.trim();
    const lower = raw.toLowerCase().replace(/[.,!?:;]+$/, "");
    if (!lower) return false;

    // Substantive domain nouns indicate a complete self-contained request, NOT a short follow-up
    const substantiveNouns = [
      "prompt", "calculator", "solution", "architecture", "difference",
      "feature", "features", "roadmap", "system", "code", "python",
      "agent", "agents", "model", "diagnostics", "status", "audit",
      "problem", "bug", "issue", "chatgpt", "farq", "compare"
    ];
    for (const noun of substantiveNouns) {
      if (lower.includes(noun)) {
        return false;
      }
    }

    // Direct matches
    const exactShortCommands = new Set([
      "kro", "kar", "karo", "kr do", "kar do", "krdo", "kardo",
      "haan", "ha", "haa", "yes", "yep", "yeah", "thik hai", "theek hai", "okay", "ok", "done", "sahi hai",
      "btao", "batao", "bta", "bata", "sunao", "tell me",
      "continue", "aage", "aage batao", "aage btao", "agla", "next", "next step", "go ahead", "proceed", "carry on",
      "ye wala", "yeh wala", "isko karo", "isse karo", "isse kro", "isko kro", "this one",
      "start karo", "start kro", "shuru karo", "shuru kro", "begin",
      "do it", "bnao", "banao", "create karo", "create kro", "make it", "likho",
      "samjhao", "explain karo", "explain kro", "detail me batao", "elaborate",
      "isko improve karo", "modify karo", "behtar karo", "improve karo",
      "fix karo", "fix kro", "sahi karo", "fix this", "solve karo", "solve kro", "debug karo",
      "complete karo", "complete kro", "poora karo", "finish karo"
    ]);

    if (exactShortCommands.has(lower)) {
      return true;
    }

    // Word count check: Follow-ups are usually 1 to 4 words
    const words = lower.split(/\s+/);
    if (words.length <= 4) {
      if (
        words.includes("kro") ||
        words.includes("karo") ||
        words.includes("kar") ||
        words.includes("continue") ||
        words.includes("aage") ||
        words.includes("bnao") ||
        words.includes("banao") ||
        words.includes("complete") ||
        words.includes("fix") ||
        words.includes("samjhao") ||
        words.includes("next")
      ) {
        return true;
      }
    }

    return false;
  }

  /**
   * Determines the intent type of a short follow-up.
   */
  public getFollowUpType(message: string): FollowUpIntentType {
    const lower = message.trim().toLowerCase();

    if (lower.includes("bnao") || lower.includes("banao") || lower.includes("create") || lower.includes("likho")) {
      return "CREATE_PREVIOUS";
    }
    if (lower.includes("samjhao") || lower.includes("explain") || lower.includes("btao") || lower.includes("batao")) {
      return "EXPLAIN_PREVIOUS";
    }
    if (lower.includes("fix") || lower.includes("solve") || lower.includes("debug") || lower.includes("sahi")) {
      return "FIX_PREVIOUS";
    }
    if (lower.includes("improve") || lower.includes("modify") || lower.includes("behtar")) {
      return "MODIFY_PREVIOUS";
    }
    if (lower.includes("haan") || lower.includes("yes") || lower.includes("ok") || lower.includes("thik")) {
      return "CONFIRM_PREVIOUS";
    }
    if (lower.includes("next") || lower.includes("agla")) {
      return "NEXT_STEP";
    }
    if (lower.includes("continue") || lower.includes("aage") || lower.includes("complete") || lower.includes("poora")) {
      return "CONTINUE_PREVIOUS";
    }
    return "EXECUTE_PREVIOUS";
  }

  /**
   * Resolves the user's latest message against conversation context and task memory.
   */
  public resolveFollowUp(
    latestMessage: string,
    history?: Array<{ sender: string; text: string; [key: string]: any }>
  ): ResolutionResult {
    const trimmed = latestMessage.trim();

    // 1. EMERGENCY STOP PRIORITY
    if (this.isEmergencyCommand(trimmed)) {
      if (this.activeTask) {
        this.activeTask.status = "EMERGENCY_STOPPED";
      }
      return {
        isFollowUp: false,
        confidence: "HIGH",
        resolvedPrompt: trimmed,
        isEmergencyStop: true,
        clarificationNeeded: false,
        requiresPermission: false
      };
    }

    // 2. CHECK IF THIS IS A SHORT FOLLOW-UP
    const isShort = this.isShortFollowUp(trimmed);

    // If it's a full substantive message, record it as the active task and return directly
    if (!isShort) {
      const riskLevel = this.assessRiskLevel(trimmed);
      const newTask: ConversationTaskState = {
        taskId: `tsk_${Date.now()}`,
        originalUserRequest: trimmed,
        resolvedIntent: trimmed,
        status: "ACTIVE",
        timestamp: Date.now(),
        confidence: "HIGH",
        riskLevel
      };
      this.activeTask = newTask;
      this.taskHistory.push(newTask);

      return {
        isFollowUp: false,
        confidence: "HIGH",
        resolvedPrompt: trimmed,
        targetTask: newTask,
        clarificationNeeded: false,
        isEmergencyStop: false,
        requiresPermission: riskLevel !== "LOW"
      };
    }

    // 3. RETRIEVE RECENT SUBSTANTIVE CONTEXT
    const followUpType = this.getFollowUpType(trimmed);
    const candidateTask = this.findRecentSubstantiveTask(history);

    // 4. NO CONTEXT AVAILABLE -> DO NOT INVENT CONTEXT! ASK ONE CONCISE CLARIFICATION.
    if (!candidateTask) {
      return {
        isFollowUp: true,
        followUpType,
        confidence: "LOW",
        resolvedPrompt: trimmed,
        clarificationNeeded: true,
        clarificationMessage: `Bilkul Sohil Sir. '${trimmed}' kis previous task ke liye hai? Kripya bataiye.`,
        isEmergencyStop: false,
        requiresPermission: false
      };
    }

    // 5. PERMISSION SAFETY CHECK (e.g. Phone Calls, SMS, Hardware Actions)
    if (candidateTask.riskLevel === "HIGH" || candidateTask.riskLevel === "CRITICAL") {
      const isCall = candidateTask.originalUserRequest.toLowerCase().includes("call") || 
                     candidateTask.originalUserRequest.toLowerCase().includes("phone");
      const isSms = candidateTask.originalUserRequest.toLowerCase().includes("sms") || 
                    candidateTask.originalUserRequest.toLowerCase().includes("message");

      return {
        isFollowUp: true,
        followUpType,
        confidence: "HIGH",
        resolvedPrompt: candidateTask.originalUserRequest,
        targetTask: candidateTask,
        clarificationNeeded: false,
        isEmergencyStop: false,
        requiresPermission: true,
        permissionDetails: {
          title: isCall ? "Confirm Outgoing Call" : isSms ? "Confirm SMS Dispatch" : "Confirm Hardware Action",
          message: isCall 
            ? "Call karne ke liye aapki confirmation chahiye Sohil Sir." 
            : "Message dispatch karne ke liye aapki confirmation chahiye Sohil Sir.",
          type: isCall ? "CALL" : "SMS"
        }
      };
    }

    // 6. RESOLVE SHORT COMMAND INTO EXPLICIT INTENT
    const resolvedPrompt = this.constructResolvedPrompt(trimmed, followUpType, candidateTask);

    // Update active task memory
    candidateTask.status = "ACTIVE";
    candidateTask.timestamp = Date.now();
    this.activeTask = candidateTask;

    return {
      isFollowUp: true,
      followUpType,
      confidence: candidateTask.confidence || "HIGH",
      resolvedPrompt,
      targetTask: candidateTask,
      clarificationNeeded: false,
      isEmergencyStop: false,
      requiresPermission: false
    };
  }

  /**
   * Scans history and activeTask memory for the most recent meaningful user request.
   */
  private findRecentSubstantiveTask(
    history?: Array<{ sender: string; text: string; [key: string]: any }>
  ): ConversationTaskState | null {
    // 1. Check in-memory active task
    if (this.activeTask && this.activeTask.status !== "EMERGENCY_STOPPED") {
      return this.activeTask;
    }

    // 2. Scan history backwards for a non-trivial user query
    if (history && history.length > 0) {
      for (let i = history.length - 1; i >= 0; i--) {
        const item = history[i];
        if (item.sender === "user" || item.sender === "me" || item.sender === "human") {
          const text = item.text.trim();
          if (text && !this.isShortFollowUp(text) && !this.isGreeting(text)) {
            const risk = this.assessRiskLevel(text);
            return {
              taskId: `tsk_hist_${i}`,
              originalUserRequest: text,
              resolvedIntent: text,
              status: "ACTIVE",
              timestamp: Date.now(),
              confidence: "HIGH",
              riskLevel: risk
            };
          }
        }
      }
    }

    // 3. Fallback to most recent in taskHistory
    for (let i = this.taskHistory.length - 1; i >= 0; i--) {
      const t = this.taskHistory[i];
      if (t.status !== "EMERGENCY_STOPPED") {
        return t;
      }
    }

    return null;
  }

  /**
   * Synthesizes an explicit prompt based on the follow-up type and previous task.
   */
  private constructResolvedPrompt(
    _rawCommand: string,
    type: FollowUpIntentType,
    task: ConversationTaskState
  ): string {
    const orig = task.originalUserRequest.trim();
    const origLower = orig.toLowerCase();

    // 1. Comparison Task: "JSJ aur ChatGPT compare karo" -> "Kro"
    if (origLower.includes("compare") || (origLower.includes("chatgpt") && origLower.includes("jsj"))) {
      return "Compare JSJ AI and ChatGPT in comprehensive architectural detail.";
    }

    // 2. Vision Features (Check before generic feature!): "JSJ ke vision features batao" -> "Ye wala"
    if (origLower.includes("vision") || origLower.includes("camera") || (origLower.includes("image") && !origLower.includes("studio prompt"))) {
      return `Detail and elaborate on JSJ AI's vision features and V121.1 vision studio capabilities: "${orig}".`;
    }

    // 3. Feature Suggestions: "JSJ ke naye features batao" -> "Haan"
    if (origLower.includes("feature") || origLower.includes("kya add") || origLower.includes("kya add kru")) {
      return "Continue with the feature suggestions and detailed sovereign roadmap for JSJ AI.";
    }

    // 3. Stabilization / Custom Prompt Creation: "Ek stabilization prompt banao" -> "Bnao"
    if (origLower.includes("prompt") && (origLower.includes("banao") || origLower.includes("bnao") || origLower.includes("likho"))) {
      return `Create the requested prompt: "${orig}". Provide complete, actionable system instructions.`;
    }

    // 4. Bug Solution: "Is bug ka solution batao" -> "Kar"
    if (origLower.includes("bug") || origLower.includes("solution") || origLower.includes("error")) {
      return `Implement and provide the comprehensive solution for: "${orig}".`;
    }

    // 5. Architecture Explanation: "JSJ architecture explain karo" -> "Aage"
    if (origLower.includes("architecture") || origLower.includes("explain")) {
      return `Continue explaining the architecture in deeper technical detail: "${orig}".`;
    }

    // 6. Code Generation / Completion: "Ek Python calculator code banao" -> "Complete karo"
    if (origLower.includes("code") || origLower.includes("python") || origLower.includes("calculator")) {
      if (type === "CONTINUE_PREVIOUS" || type === "CREATE_PREVIOUS") {
        return `Complete the code implementation for: "${orig}". Provide fully runnable, modular code.`;
      }
      return `Write complete runnable code for: "${orig}".`;
    }

    // 7. Vision Features: "JSJ ke vision features batao" -> "Ye wala"
    if (origLower.includes("vision") || origLower.includes("camera") || origLower.includes("image")) {
      return `Detail and elaborate on JSJ AI's vision features and V121.1 vision studio capabilities: "${orig}".`;
    }

    // Generic contextual expansion based on follow-up intent
    switch (type) {
      case "CREATE_PREVIOUS":
        return `Create and formulate the requested deliverable for: "${orig}".`;
      case "EXPLAIN_PREVIOUS":
        return `Explain and break down in detail: "${orig}".`;
      case "FIX_PREVIOUS":
        return `Analyze and fix the issue discussed in: "${orig}".`;
      case "MODIFY_PREVIOUS":
        return `Improve and refine the previously discussed solution for: "${orig}".`;
      case "NEXT_STEP":
      case "CONTINUE_PREVIOUS":
        return `Continue and proceed to the next step for: "${orig}".`;
      case "CONFIRM_PREVIOUS":
      case "EXECUTE_PREVIOUS":
      default:
        return `Proceed with and execute the requested task: "${orig}".`;
    }
  }

  private isGreeting(text: string): boolean {
    const lower = text.toLowerCase().trim();
    return (
      lower === "hi" || lower === "hii" || lower === "hello" || lower === "hey" ||
      lower === "namaste" || lower.startsWith("hi ") || lower.startsWith("hello ")
    );
  }

  private assessRiskLevel(text: string): "LOW" | "HIGH" | "CRITICAL" {
    const lower = text.toLowerCase();
    if (lower.includes("wipe") || lower.includes("factory reset") || lower.includes("delete all")) {
      return "CRITICAL";
    }
    if (
      lower.includes("call") ||
      lower.includes("phone") ||
      lower.includes("dial") ||
      lower.includes("sms") ||
      lower.includes("message bhejo") ||
      lower.includes("send message")
    ) {
      return "HIGH";
    }
    return "LOW";
  }

  public getActiveTask(): ConversationTaskState | null {
    return this.activeTask;
  }

  public setActiveTask(task: ConversationTaskState | null): void {
    this.activeTask = task;
  }

  public updateTaskStatus(status: TaskStateStatus): void {
    if (this.activeTask) {
      this.activeTask.status = status;
    }
  }

  public clearMemory(): void {
    this.activeTask = null;
    this.taskHistory = [];
  }
}

export const contextualResolver = ContextualFollowUpResolver.getInstance();
