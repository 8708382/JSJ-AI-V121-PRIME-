/**
 * JSJ AI V112 — Cognitive SuperCore
 * Central Intelligence Orchestration Layer with Dual-Speed Processing.
 * Pipeline:
 * USER INPUT → NORMALIZER → INTENT → CONTEXT → CAPABILITY → ROUTING → REASONING → TOOL → VERIFY → MEMORY → RESPONSE
 * Uses minimum required path. Never exposes hidden chain-of-thought to end users.
 */

import { 
  CognitiveExecutionResult, 
  ExecutionPath, 
  V112IntentType, 
  VerificationResult 
} from "./types";
import { intentEngine } from "./IntentEngine";
import { contextEngine } from "./ContextEngine";
import { superModelRouter } from "./SuperModelRouter";
import { toolOrchestrator } from "./ToolOrchestrator";
import { verificationEngine } from "./VerificationEngine";
import { semanticMemoryIndex } from "./SemanticMemoryIndex";
import { responseController } from "./ResponseController";
import { permissionEngine } from "./PermissionEngine";
import { selfHealingEngine } from "./SelfHealingEngine";
import { eventBusV112 } from "./EventBusV112";
import { securityCore } from "../v111/SecurityCore";

export interface CognitiveExecutionOptions {
  conversationHistory?: { role: "user" | "assistant" | "system"; content: string }[];
  attachedImages?: string[];
  forcePath?: ExecutionPath;
  preferredModel?: string;
  preferredProvider?: string;
  abortSignal?: AbortSignal;
  onStreamChunk?: (chunk: string) => void;
  onProgress?: (stage: string) => void;
}

export class CognitiveSuperCore {
  private static instance: CognitiveSuperCore;

  private constructor() {}

  public static getInstance(): CognitiveSuperCore {
    if (!CognitiveSuperCore.instance) {
      CognitiveSuperCore.instance = new CognitiveSuperCore();
    }
    return CognitiveSuperCore.instance;
  }

  /**
   * Primary entry point: Executes user prompt through the Cognitive Pipeline
   */
  public async execute(prompt: string, options: CognitiveExecutionOptions = {}): Promise<CognitiveExecutionResult> {
    const t0 = performance.now();
    const correlationId = `cog_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    eventBusV112.emit("COGNITION_STARTED", { promptLength: prompt.length }, "COGNITIVE_SUPERCORE", correlationId);
    options.onProgress?.("Normalizing input...");

    // 1. INPUT NORMALIZER
    const inputVal = securityCore.validateInput(prompt, 6000);
    const normalizedPrompt = inputVal.sanitized;

    // 2. INTENT ENGINE
    options.onProgress?.("Detecting intent & execution path...");
    const intentResult = intentEngine.classify(normalizedPrompt, {
      hasImage: Boolean(options.attachedImages && options.attachedImages.length > 0)
    });

    const executionPath: ExecutionPath = options.forcePath || intentResult.executionPath;
    if (executionPath === "FAST") {
      eventBusV112.emit("FAST_PATH_TRIGGERED", { intent: intentResult.intent }, "COGNITIVE_SUPERCORE", correlationId);
    } else {
      eventBusV112.emit("DEEP_PATH_TRIGGERED", { intent: intentResult.intent }, "COGNITIVE_SUPERCORE", correlationId);
    }

    // 3. PERMISSION CHECK (if HIGH risk)
    if (intentResult.riskLevel === "HIGH" || intentResult.requiresConfirmation) {
      const permReq = permissionEngine.requestPermission(normalizedPrompt, intentResult.confirmationReason);
      return {
        reply: `⚠️ Security Confirmation Required: This action is classified as HIGH risk (${permReq.reason}). Please authorize execution before proceeding.`,
        executionPath,
        intent: intentResult.intent,
        modelUsed: "security-shield",
        providerUsed: "local",
        toolsUsed: [],
        verification: {
          status: "UNVERIFIED",
          checks: [{ name: "High Risk Permission Prompt", passed: false }],
          reason: "Pending explicit user authorization.",
          confidence: 0.9,
          timestamp: new Date().toISOString()
        },
        latencyMs: Math.round(performance.now() - t0),
        requiresUserAction: true,
        confirmationReason: permReq.reason,
        confidence: intentResult.confidence
      };
    }

    // 4. DUAL-SPEED BRANCHING
    // -------------------------------------------------------------
    // FAST PATH: INPUT → INTENT → ROUTE → RESPONSE (No tool delays)
    // -------------------------------------------------------------
    if (executionPath === "FAST" && intentResult.intent !== "DEVICE" && intentResult.intent !== "IMAGE_GENERATE") {
      options.onProgress?.("⚡ Routing through Fast Path...");
      const route = superModelRouter.selectRoute({
        intent: intentResult.intent,
        executionPath: "FAST",
        preferredModel: options.preferredModel,
        preferredProvider: options.preferredProvider
      });

      // Quick generation via primary provider with safe fallback
      const aiExecution = async () => {
        const res = await fetch("/api/ai/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: normalizedPrompt,
            provider: route.selectedProvider,
            model: route.selectedModel,
            taskType: "FAST"
          }),
          signal: options.abortSignal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      };

      const fallbackExecution = async () => {
        const fbRes = await fetch("/api/ai/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: normalizedPrompt,
            provider: route.fallbackProvider || "gemini",
            model: route.fallbackModel || "gemini-2.5-flash",
            taskType: "FAST"
          }),
          signal: options.abortSignal
        });
        return await fbRes.json();
      };

      const healingRes = await selfHealingEngine.handleFault({
        subsystem: "AI Router",
        actionKey: `chat_${route.selectedModel}`,
        error: null,
        primaryFn: aiExecution,
        fallbackFn: fallbackExecution
      });

      const rawReply = healingRes.result?.reply || "I am ready to assist you. What can I do for you today?";
      const modelUsed = healingRes.result?.model || route.selectedModel;
      const providerUsed = healingRes.result?.provider || route.selectedProvider;

      // 8. VERIFICATION ENGINE
      const verification = verificationEngine.verify({ type: "AI_TEXT", payload: rawReply });

      // 10. RESPONSE ENGINE
      const finalized = responseController.finalizeResponse({
        rawReply,
        intent: intentResult.intent,
        executionPath: "FAST",
        toolsUsed: []
      });

      const totalLatency = Math.round(performance.now() - t0);
      superModelRouter.recordExecution(modelUsed, totalLatency, healingRes.success);

      eventBusV112.emit("RESPONSE_COMPLETED", { latencyMs: totalLatency }, "COGNITIVE_SUPERCORE", correlationId);

      return {
        reply: finalized.cleanReply,
        executionPath: "FAST",
        intent: intentResult.intent,
        modelUsed,
        providerUsed,
        toolsUsed: [],
        verification,
        latencyMs: totalLatency,
        confidence: intentResult.confidence
      };
    }

    // -------------------------------------------------------------
    // DEEP PATH: INPUT → CONTEXT → PLAN → REASON → TOOLS → VERIFY → RESPONSE
    // -------------------------------------------------------------
    options.onProgress?.("🧠 Assembling context & memories...");

    // 3. CONTEXT ENGINE
    const contextBundle = contextEngine.assembleContext({
      userPrompt: normalizedPrompt,
      conversationHistory: options.conversationHistory,
      attachedImages: options.attachedImages
    });

    // 5. ROUTING ENGINE
    options.onProgress?.("Selecting optimal model router...");
    const route = superModelRouter.selectRoute({
      intent: intentResult.intent,
      executionPath: "DEEP",
      hasVisionInput: Boolean(contextBundle.attachedImages && contextBundle.attachedImages.length > 0),
      preferredModel: options.preferredModel,
      preferredProvider: options.preferredProvider
    });

    // 6. TOOL ENGINE: Check if tools are required
    const toolCheck = toolOrchestrator.shouldExecuteTool(intentResult.intent, normalizedPrompt);
    const toolsUsed: string[] = [];
    let toolResultPayload: any = null;
    let toolVerification: VerificationResult | null = null;

    if (toolCheck.needed && toolCheck.group) {
      options.onProgress?.(`Executing autonomous tool (${toolCheck.group})...`);
      toolsUsed.push(toolCheck.toolName || toolCheck.group);

      const toolExec = await toolOrchestrator.executeTool({
        id: `tool_call_${Date.now()}`,
        group: toolCheck.group,
        name: toolCheck.toolName || "action",
        params: {
          prompt: normalizedPrompt,
          query: normalizedPrompt,
          image: contextBundle.attachedImages?.[0]
        }
      });

      toolResultPayload = toolExec.output;
      toolVerification = verificationEngine.verify({
        type: toolCheck.group === "IMAGE" ? "IMAGE_OUTPUT" : toolCheck.group === "DEVICE" ? "DEVICE_ACTION" : "TOOL_RESULT",
        payload: toolExec
      });

      // If tool generated an active image, save to context continuity
      if (toolCheck.group === "IMAGE" && toolExec.output?.imageUrl) {
        contextEngine.setActiveMedia({
          id: `img_${Date.now()}`,
          type: "image",
          url: toolExec.output.imageUrl,
          prompt: normalizedPrompt,
          timestamp: Date.now()
        });
      }
    }

    // 7. REASONING & RESPONSE GENERATION
    options.onProgress?.("Synthesizing reasoned response...");

    let augmentedPrompt = normalizedPrompt;
    if (contextBundle.relevantMemories.length > 0) {
      const memText = contextBundle.relevantMemories.map(m => `- ${m.content}`).join("\n");
      augmentedPrompt = `Relevant Context:\n${memText}\n\nUser Request: ${normalizedPrompt}`;
    }
    if (toolResultPayload) {
      augmentedPrompt += `\n\nVerified Tool Output: ${JSON.stringify(toolResultPayload)}`;
    }

    const aiExecution = async () => {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: augmentedPrompt,
          provider: route.selectedProvider,
          model: route.selectedModel,
          taskType: intentResult.intent === "CODE" ? "CODE" : "REASONING",
          attachedImage: contextBundle.attachedImages?.[0]
        }),
        signal: options.abortSignal
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    };

    const fallbackExecution = async () => {
      const fbRes = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: augmentedPrompt,
          provider: "gemini",
          model: "gemini-2.5-flash",
          taskType: "CHAT"
        }),
        signal: options.abortSignal
      });
      return await fbRes.json();
    };

    const healingRes = await selfHealingEngine.handleFault({
      subsystem: "AI Router",
      actionKey: `chat_${route.selectedModel}`,
      error: null,
      primaryFn: aiExecution,
      fallbackFn: fallbackExecution
    });

    let rawReply = healingRes.result?.reply || "Action completed.";
    const modelUsed = healingRes.result?.model || route.selectedModel;
    const providerUsed = healingRes.result?.provider || route.selectedProvider;

    // 8. VERIFICATION ENGINE
    options.onProgress?.("Verifying output consistency...");
    const verification = toolVerification || verificationEngine.verify({ type: "AI_TEXT", payload: rawReply });

    // 9. MEMORY ENGINE: Check if new profile/project fact should be remembered
    if (intentResult.intent === "MEMORY" && normalizedPrompt.toLowerCase().includes("remember")) {
      const factToSave = normalizedPrompt.replace(/^(remember|yaad rakh|save this)\s*:?/i, "").trim();
      if (factToSave) {
        semanticMemoryIndex.remember({
          category: "CONVERSATION",
          content: factToSave,
          tags: ["user_explicit"]
        });
      }
    }

    // 10. RESPONSE ENGINE: Final quality formatting
    const finalized = responseController.finalizeResponse({
      rawReply,
      intent: intentResult.intent,
      executionPath: "DEEP",
      toolsUsed,
      toolOutputs: toolResultPayload ? [toolResultPayload] : undefined
    });

    const totalLatency = Math.round(performance.now() - t0);
    superModelRouter.recordExecution(modelUsed, totalLatency, healingRes.success);

    eventBusV112.emit("RESPONSE_COMPLETED", { latencyMs: totalLatency }, "COGNITIVE_SUPERCORE", correlationId);

    return {
      reply: finalized.cleanReply,
      executionPath: "DEEP",
      intent: intentResult.intent,
      modelUsed,
      providerUsed,
      toolsUsed,
      verification,
      latencyMs: totalLatency,
      mediaAssets: toolResultPayload?.imageUrl ? [{ url: toolResultPayload.imageUrl, type: "image" }] : undefined,
      confidence: intentResult.confidence
    };
  }
}

export const cognitiveSuperCore = CognitiveSuperCore.getInstance();
