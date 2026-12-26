import { Task, TaskStep, TaskStepCheckpoint, CapabilityScope } from "../shared/types/jsj";
import { TaskPlanner } from "./TaskPlanner";
import { AgentRegistry } from "./AgentRegistry";
import { TaskStore } from "./TaskStore";
import { ResultValidator, ValidationResult } from "./ResultValidator";
import { CapabilityTokenManager } from "./CapabilityTokenManager";
import { SelfHealingEngine } from "./SelfHealingEngine";
import { AgentMessageBus } from "./AgentMessageBus";
import { EventStream } from "./EventStream";

export class Orchestrator {
  private static instance: Orchestrator;

  private constructor() {}

  public static getInstance(): Orchestrator {
    if (!Orchestrator.instance) {
      Orchestrator.instance = new Orchestrator();
    }
    return Orchestrator.instance;
  }

  /**
   * Executes a high-level task through the full specialist agent pipeline with V110.2 Autonomy & Reliability
   */
  public async execute(taskOrPrompt: Task | string): Promise<{
    task: Task;
    validation: ValidationResult;
    results: any[];
  }> {
    const taskPlanner = TaskPlanner.getInstance();
    const agentRegistry = AgentRegistry.getInstance();
    const taskStore = TaskStore.getInstance();
    const resultValidator = ResultValidator.getInstance();
    const capabilityManager = CapabilityTokenManager.getInstance();
    const selfHealingEngine = SelfHealingEngine.getInstance();
    const messageBus = AgentMessageBus.getInstance();
    const eventStream = EventStream.getInstance();

    let task: Task;
    if (typeof taskOrPrompt === "string") {
      task = await taskPlanner.createPlan(taskOrPrompt);
    } else {
      task = taskOrPrompt;
    }

    // 1. Issue temporary capability token for task execution
    const requiredScopes: CapabilityScope[] = [
      "task.execute",
      "task.plan",
      "memory.read",
      "memory.write",
      "device.flashlight",
      "device.dial",
      "device.sms",
      "system.telemetry"
    ];

    const token = capabilityManager.issueToken({
      agentId: "orchestrator",
      taskId: task.id,
      scopes: requiredScopes,
      ttlMs: 10 * 60 * 1000 // 10 minutes
    });

    task.capabilityTokenId = token.id;
    task.checkpoints = task.checkpoints || [];
    taskStore.save(task);

    eventStream.emit({
      type: "task.started",
      payload: { task, capabilityToken: token }
    });

    const results: any[] = [];
    let totalRetries = 0;

    for (let i = 0; i < task.steps.length; i++) {
      let step = task.steps[i];
      let stepSuccess = false;
      let stepResult: any = null;

      // Create pre-step checkpoint
      const checkpoint: TaskStepCheckpoint = {
        checkpointId: `cp_${task.id}_step_${i + 1}`,
        stepIndex: i,
        timestamp: new Date().toISOString(),
        stateSnapshot: {
          stepTitle: step.title,
          activeAgent: step.agent,
          completedSteps: i
        }
      };
      task.checkpoints.push(checkpoint);

      // Update step to running
      step.status = "running";
      step.startedAt = new Date().toISOString();
      taskStore.saveCheckpoint({
        taskId: task.id,
        stepId: step.id,
        status: "running"
      });

      eventStream.emit({
        type: "agent.started",
        payload: { taskId: task.id, stepId: step.id, agent: step.agent, title: step.title }
      });

      // Dispatch Agent Request Message
      await messageBus.dispatch({
        taskId: task.id,
        from: "orchestrator",
        to: step.agent,
        type: "request",
        payload: { stepId: step.id, title: step.title, input: step.input, tokenId: token.id }
      });

      // Self-Healing Execution Loop with Retries & Fallback
      while (!stepSuccess && step.retryCount <= (step.maxRetries || 2)) {
        try {
          const agent = agentRegistry.get(step.agent);
          stepResult = await agent.execute(step);

          if (stepResult.success) {
            stepSuccess = true;
            // Dispatch Agent Result Message
            await messageBus.dispatch({
              taskId: task.id,
              from: step.agent,
              to: "orchestrator",
              type: "result",
              payload: stepResult.output
            });
          } else {
            throw new Error(stepResult.error || "Agent returned unsuccessful execution flag");
          }
        } catch (err: any) {
          step.retryCount = (step.retryCount || 0) + 1;
          totalRetries++;

          const healingDecision = selfHealingEngine.evaluateHealing(step, err);
          step.lastErrorClassification = healingDecision.classification;
          step.error = err.message || "Execution exception";

          // Dispatch Error Message
          await messageBus.dispatch({
            taskId: task.id,
            from: step.agent,
            to: "orchestrator",
            type: "error",
            payload: { error: step.error, decision: healingDecision }
          });

          if (healingDecision.useFallbackAgent && healingDecision.fallbackAgentId) {
            const previousAgent = step.agent;
            step.agent = healingDecision.fallbackAgentId;
            step.fallbackAgent = healingDecision.fallbackAgentId;

            // Dispatch Handoff Message
            await messageBus.dispatch({
              taskId: task.id,
              from: previousAgent,
              to: step.agent,
              type: "handoff",
              payload: { reason: healingDecision.reason }
            });
          } else if (healingDecision.action === "retry_backoff") {
            // Apply exponential backoff delay (simulated or real wait)
            await new Promise(res => setTimeout(res, Math.min(600, healingDecision.backoffMs / 4)));
          } else {
            // Unrecoverable or sent to DLQ
            break;
          }
        }
      }

      // If still failed after retries, send to Dead Letter Queue
      if (!stepSuccess) {
        step.status = "failed";
        step.completedAt = new Date().toISOString();
        selfHealingEngine.sendToDLQ(task, step, step.error || "Execution failed after retries");
        results.push({ success: false, error: step.error });
        break;
      }

      results.push(stepResult);

      // Save successful checkpoint
      step.status = "completed";
      step.completedAt = new Date().toISOString();
      step.output = stepResult?.output;

      taskStore.saveCheckpoint({
        taskId: task.id,
        stepId: step.id,
        status: step.status,
        result: stepResult?.output
      });

      eventStream.emit({
        type: "agent.completed",
        payload: { taskId: task.id, stepId: step.id, agent: step.agent, result: stepResult }
      });
    }

    // Revoke temporary capability token now that execution loop is done
    capabilityManager.revokeToken(token.id, "Task workflow cycle ended");

    // Validate overall outcome
    const validation = resultValidator.validate(results);

    task.status = validation.valid ? "completed" : "failed";
    task.progress = validation.valid ? 100 : task.progress;
    task.resultReport = {
      summary: validation.summary,
      metrics: {
        ...validation.metrics,
        retriesCount: totalRetries
      },
      artifacts: ["JSJTelephonyBridge.kt", "CapabilityTokenManager.ts", "SelfHealingEngine.ts", "MemoryConsolidationEngine.ts"]
    };

    taskStore.save(task);

    eventStream.emit({
      type: validation.valid ? "task.completed" : "task.failed",
      payload: { task, validation }
    });

    return {
      task,
      validation,
      results
    };
  }
}

