import { Task, TaskStep, DeadLetterTask, TaskStepCheckpoint } from "../shared/types/jsj";
import { EventStream } from "./EventStream";

export type ErrorClassificationType = 
  | "transient"
  | "permission_blocked"
  | "fatal_syntax"
  | "agent_timeout"
  | "unrecoverable";

export interface HealingDecision {
  canRetry: boolean;
  backoffMs: number;
  useFallbackAgent: boolean;
  fallbackAgentId?: string;
  classification: ErrorClassificationType;
  action: "retry_immediate" | "retry_backoff" | "fallback_agent" | "rollback_checkpoint" | "send_to_dlq";
  reason: string;
}

export class SelfHealingEngine {
  private static instance: SelfHealingEngine;
  private deadLetterQueue: Map<string, DeadLetterTask> = new Map();
  private maxRetriesDefault = 3;

  // Agent Fallback Matrix
  private agentFallbackMatrix: Record<string, string> = {
    coding: "research",
    research: "business",
    image: "coding",
    device: "coding",
    business: "research"
  };

  private constructor() {}

  public static getInstance(): SelfHealingEngine {
    if (!SelfHealingEngine.instance) {
      SelfHealingEngine.instance = new SelfHealingEngine();
    }
    return SelfHealingEngine.instance;
  }

  /**
   * Classifies error to determine self-healing path
   */
  public classifyError(error: string | Error | any): ErrorClassificationType {
    const msg = (typeof error === "string" ? error : error?.message || "").toLowerCase();

    if (msg.includes("timeout") || msg.includes("timed out") || msg.includes("etimedout")) {
      return "agent_timeout";
    }
    if (msg.includes("permission") || msg.includes("denied") || msg.includes("unauthorized") || msg.includes("scope")) {
      return "permission_blocked";
    }
    if (msg.includes("syntax") || msg.includes("typeerror") || msg.includes("referenceerror") || msg.includes("null pointer")) {
      return "fatal_syntax";
    }
    if (msg.includes("network") || msg.includes("503") || msg.includes("rate limit") || msg.includes("socket") || msg.includes("transient")) {
      return "transient";
    }
    return "unrecoverable";
  }

  /**
   * Calculates healing decision with exponential backoff and fallback
   */
  public evaluateHealing(step: TaskStep, error: any): HealingDecision {
    const classification = this.classifyError(error);
    const retryLimit = step.maxRetries || this.maxRetriesDefault;
    const currentRetries = step.retryCount || 0;

    // Transient or Timeout: Retry with Exponential Backoff
    if ((classification === "transient" || classification === "agent_timeout") && currentRetries < retryLimit) {
      const backoffMs = Math.min(8000, 400 * Math.pow(2, currentRetries));
      return {
        canRetry: true,
        backoffMs,
        useFallbackAgent: false,
        classification,
        action: "retry_backoff",
        reason: `Transient error (${classification}). Attempting retry #${currentRetries + 1} with ${backoffMs}ms backoff.`
      };
    }

    // Fatal Syntax or Exhausted Retries: Try Fallback Agent
    if (currentRetries < retryLimit && this.agentFallbackMatrix[step.agent]) {
      const fallbackAgentId = step.fallbackAgent || this.agentFallbackMatrix[step.agent];
      return {
        canRetry: true,
        backoffMs: 200,
        useFallbackAgent: true,
        fallbackAgentId,
        classification,
        action: "fallback_agent",
        reason: `Agent '${step.agent}' encountered ${classification}. Handing off step to fallback specialist '${fallbackAgentId}'.`
      };
    }

    // Permission blocked: Rollback to safe checkpoint or route to DLQ
    if (classification === "permission_blocked") {
      return {
        canRetry: false,
        backoffMs: 0,
        useFallbackAgent: false,
        classification,
        action: "rollback_checkpoint",
        reason: `Permission boundary blocked execution. Checkpoint rollback initiated.`
      };
    }

    // Otherwise permanently failed -> Dead Letter Queue
    return {
      canRetry: false,
      backoffMs: 0,
      useFallbackAgent: false,
      classification: "unrecoverable",
      action: "send_to_dlq",
      reason: `Maximum retries exceeded (${currentRetries}/${retryLimit}). Route to Dead-Letter Queue.`
    };
  }

  /**
   * Registers a failed task into the Dead-Letter Queue (DLQ)
   */
  public sendToDLQ(task: Task, failedStep: TaskStep, errorMsg: string): DeadLetterTask {
    const classification = this.classifyError(errorMsg);
    const dlqItem: DeadLetterTask = {
      taskId: task.id,
      title: task.title,
      failedStepId: failedStep.id,
      agentId: failedStep.agent,
      errorClassification: classification,
      errorMessage: errorMsg,
      failedAt: new Date().toISOString(),
      retryAttempts: failedStep.retryCount,
      recoveryOptions: [
        "Rollback to last stable checkpoint",
        "Override with specialist fallback agent",
        "Manual parameter adjustment & re-queue",
        "Purge task"
      ]
    };

    this.deadLetterQueue.set(task.id, dlqItem);
    task.status = "dead_letter";

    EventStream.getInstance().emit({
      type: "task.dlq",
      payload: { dlqItem }
    });

    return dlqItem;
  }

  /**
   * Retrieves all items in Dead Letter Queue
   */
  public getDLQ(): DeadLetterTask[] {
    return Array.from(this.deadLetterQueue.values());
  }

  /**
   * Remove or recover from DLQ
   */
  public removeDLQ(taskId: string): boolean {
    return this.deadLetterQueue.delete(taskId);
  }

  /**
   * Rollback a task to its latest valid checkpoint
   */
  public rollbackTaskToCheckpoint(task: Task, targetCheckpointId?: string): {
    success: boolean;
    restoredStepIndex: number;
    restoredCheckpoint?: TaskStepCheckpoint;
    message: string;
  } {
    if (!task.checkpoints || task.checkpoints.length === 0) {
      return {
        success: false,
        restoredStepIndex: 0,
        message: "No checkpoints available to rollback for task " + task.id
      };
    }

    // Find requested checkpoint or default to the most recent one
    let targetCp = task.checkpoints[task.checkpoints.length - 1];
    if (targetCheckpointId) {
      const found = task.checkpoints.find(c => c.checkpointId === targetCheckpointId);
      if (found) targetCp = found;
    }

    // Reset steps after target checkpoint
    task.steps.forEach((step, idx) => {
      if (idx > targetCp.stepIndex) {
        step.status = "pending";
        step.output = undefined;
        step.error = undefined;
        step.retryCount = 0;
      } else if (idx === targetCp.stepIndex) {
        step.status = "running";
      }
    });

    task.currentStepIndex = targetCp.stepIndex;
    task.status = "running";
    task.updatedAt = new Date().toISOString();

    EventStream.getInstance().emit({
      type: "task.rollback",
      payload: {
        taskId: task.id,
        checkpointId: targetCp.checkpointId,
        restoredStepIndex: targetCp.stepIndex
      }
    });

    return {
      success: true,
      restoredStepIndex: targetCp.stepIndex,
      restoredCheckpoint: targetCp,
      message: `Task ${task.id} rolled back to checkpoint ${targetCp.checkpointId} (Step ${targetCp.stepIndex + 1}).`
    };
  }
}
