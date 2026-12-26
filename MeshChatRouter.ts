/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Mesh Chat Router (Phase 1)
 * Seamlessly routes all Chatbot requests through:
 * 1. Emergency Kill Switch Verification
 * 2. Trusted Device Registry Validation
 * 3. Shared World State Tracking
 * 4. Cognitive Control Plane Analysis
 * 5. Edge Multi-Factor Execution Route Selection
 * 6. Multi-Provider AI Execution (Local / Cloud / Device)
 * 7. Federated Conflict-Safe Memory Synchronization
 * 8. Continuous AI Checkpointing & SSE Real-Time Event Dispatch
 */

import crypto from "crypto";
import { meshSecurity } from "../core/v110_6/mesh/MeshSecurity";
import { deviceRegistry } from "../core/v110_6/mesh/DeviceRegistry";
import { sharedWorldStateEngine } from "../core/v110_6/mesh/SharedWorldStateEngine";
import { edgeTaskRouter } from "../core/v110_6/edge/EdgeTaskRouter";
import { offlineRouter } from "../core/v110_6/offline/OfflineRouter";
import { offlineTaskQueue } from "../core/v110_6/offline/OfflineTaskQueue";
import { federatedMemoryEngine } from "../core/v110_6/federation/FederatedMemoryEngine";
import { continuousAIEngine } from "../core/v110_6/continuous/ContinuousAIEngine";
import { meshAIExecutionRouter, MeshAIExecutionResponse } from "../ai/MeshAIExecutionRouter";
import { CognitiveControlPlane, processJSJMessage } from "../core/v110_5/CognitiveControlPlane";
import { EventIntelligenceBus } from "../core/v110_5/EventIntelligenceBus";
import { ChatMeshContext, ChatMeshMessageInput } from "../shared/types/v110_6";

export interface MeshChatResult {
  success: boolean;
  reply: string;
  response: string;
  content: string;
  conversationId: string;
  taskId: string;
  routeUsed: string;
  targetDevice?: string;
  modelUsed: string;
  providerUsed: string;
  searchSources?: any[];
  cached?: boolean;
  offlineQueued?: boolean;
  checkpointId?: string;
  context: ChatMeshContext;
  metadata?: Record<string, any>;
  fallbackTriggered?: boolean;
}

export class MeshChatRouter {
  private static instance: MeshChatRouter;

  private constructor() {}

  public static getInstance(): MeshChatRouter {
    if (!MeshChatRouter.instance) {
      MeshChatRouter.instance = new MeshChatRouter();
    }
    return MeshChatRouter.instance;
  }

  /**
   * Primary processing entry point for every chat message
   */
  public async processChatMessage(
    input: ChatMeshMessageInput,
    onChunk?: (chunk: string) => void
  ): Promise<MeshChatResult> {
    const correlationId = `corr-${crypto.randomBytes(4).toString("hex")}`;
    const conversationId = input.conversationId || `conv-${crypto.randomBytes(4).toString("hex")}`;
    const userId = input.userId || "usr_sovereign_01";
    const rawDeviceId = input.deviceId || "dev-web-client-live";

    // Broadcast chat started event
    EventIntelligenceBus.getInstance().publish(
      "task.created",
      "MeshChatRouter",
      {
        conversationId,
        correlationId,
        deviceId: rawDeviceId,
        messageSnippet: input.message.slice(0, 50),
      }
    );

    // =========================================================================
    // STEP 1: Emergency Kill Switch check (CRITICAL: Never bypassed)
    // =========================================================================
    meshSecurity.assertSystemActive();

    // =========================================================================
    // STEP 2: Verify Device Trust & Identity
    // =========================================================================
    let verifiedDevice = deviceRegistry.getDevice(rawDeviceId);
    if (!verifiedDevice) {
      // Auto-register web or fallback client as trusted sovereign client
      verifiedDevice = await deviceRegistry.register({
        id: rawDeviceId,
        userId,
        type: input.deviceType || "web",
        name: rawDeviceId === "dev-web-client-live" ? "Web Client (Sovereign Portal)" : `Client (${rawDeviceId})`,
        capabilities: ["read:workspace", "web_chat", "streaming_sse"],
        permissions: ["read:workspace", "execute:local", "store:memory"],
      });
    }

    if (!verifiedDevice.trusted) {
      const err = new Error(`Security Exception: Device [${rawDeviceId}] is not trusted or has been revoked.`);
      EventIntelligenceBus.getInstance().publish("approval.requested", "MeshChatRouter", {
        status: "BLOCKED",
        reason: "Untrusted device attempt",
        deviceId: rawDeviceId,
      });
      throw err;
    }

    // =========================================================================
    // STEP 3: Update Shared World State
    // =========================================================================
    try {
      const currentState = await sharedWorldStateEngine.get(userId);
      await sharedWorldStateEngine.updateWorldState({
        ...currentState,
        activeTasks: Array.from(new Set([...currentState.activeTasks, conversationId])),
        connectedDevices: Array.from(new Set([...currentState.connectedDevices, rawDeviceId])),
        version: currentState.version + 1,
      });
    } catch (stateErr: any) {
      console.warn("[MeshChatRouter] Non-critical shared state warning:", stateErr.message);
    }

    // =========================================================================
    // STEP 4: Cognitive Control Plane Task Analysis
    // =========================================================================
    const ccp = CognitiveControlPlane.getInstance();
    const intentClassification = ccp.classifyIntent(input.message);
    const isHeavyCompute = 
      intentClassification.type === "coding" || 
      intentClassification.type === "copilot" || 
      input.message.length > 280 ||
      input.message.toLowerCase().includes("analyze") ||
      input.message.toLowerCase().includes("heavy") ||
      input.message.toLowerCase().includes("refactor");

    const isSensitive = 
      input.message.toLowerCase().includes("password") ||
      input.message.toLowerCase().includes("secret") ||
      input.message.toLowerCase().includes("api key") ||
      input.message.toLowerCase().includes("token");

    const taskContext = {
      id: conversationId,
      message: input.message,
      title: input.message.slice(0, 40),
      intent: intentClassification.type,
      requiresHeavyCompute: isHeavyCompute,
      isSensitive,
    };

    // =========================================================================
    // STEP 5: Offline Mode Handling & Queue
    // =========================================================================
    const isOnline = offlineRouter.isOnline();
    if (!isOnline) {
      if (isHeavyCompute || input.attachedImage || input.webSearchEnabled) {
        // Enqueue for safe reconnect replay
        const queuedTask = await offlineTaskQueue.enqueue({
          type: "chat.message.cloud_required",
          payload: {
            message: input.message,
            conversationId,
            userId,
            model: input.model,
          },
          requiresCloud: true,
          priority: "high",
        });

        const offlineReply = `📴 Offline mode active. This heavy/cloud AI task [${queuedTask.id}] has been securely queued locally and will automatically synchronize when a trusted connection is restored.`;
        if (onChunk) onChunk(offlineReply);

        return {
          success: true,
          reply: offlineReply,
          response: offlineReply,
          content: offlineReply,
          conversationId,
          taskId: queuedTask.id,
          routeUsed: "local:offline_queue",
          modelUsed: "OfflineQueueEngine",
          providerUsed: "OfflineCore",
          offlineQueued: true,
          context: {
            userId,
            conversationId,
            deviceId: rawDeviceId,
            deviceType: verifiedDevice.type,
            currentRoute: "local",
            connectedDevices: [rawDeviceId],
            offlineMode: true,
            activeTaskId: queuedTask.id,
          },
        };
      }
    }

    // =========================================================================
    // STEP 6: Multi-Factor Edge Execution Route Selection
    // =========================================================================
    let executionRoute = await edgeTaskRouter.chooseExecutionRoute(taskContext);

    // =========================================================================
    // STEP 7: AI Execution Dispatcher (with V110.5 Fallback resilience)
    // =========================================================================
    let aiResponse: MeshAIExecutionResponse;
    let fallbackTriggered = false;

    try {
      aiResponse = await meshAIExecutionRouter.execute({
        task: taskContext,
        route: executionRoute,
        userId,
        userName: input.userName,
        conversationId,
        model: input.model,
        history: input.history,
        webSearchEnabled: input.webSearchEnabled,
        attachedImage: input.attachedImage,
        attachedDoc: input.attachedDoc,
        onChunk,
      });
    } catch (execErr: any) {
      console.warn("[MeshChatRouter] Mesh execution failed, safely falling back to V110.5 Cognitive Brain:", execErr.message);
      fallbackTriggered = true;
      try {
        const ccpFallback = await processJSJMessage({
          message: input.message,
          userId,
          userName: input.userName || "Sohil",
          conversationId,
          model: input.model,
          history: input.history,
          attachedImage: input.attachedImage,
          attachedDoc: input.attachedDoc,
        });

        const reply = ccpFallback.reply || ccpFallback.content || ccpFallback.response || "Fallback processed.";
        if (onChunk) onChunk(reply);

        aiResponse = {
          reply,
          routeUsed: "cloud:fallback",
          providerUsed: ccpFallback.metadata?.modelUsed || "CognitiveControlPlane",
          modelUsed: ccpFallback.metadata?.modelUsed || "CognitiveControlPlane",
          searchSources: (ccpFallback as any).searchSources || [],
          metadata: ccpFallback.metadata,
        };
      } catch (ccpErr: any) {
        console.warn("[MeshChatRouter] Cognitive Control Plane fallback engaged:", ccpErr.message);
        const resilientReply = `⚠️ **JSJ AI Sovereign Resilience Shield**\n\nExternal AI provider offline/quota limit: *${execErr.message || "Network limit"}*.\n\nSohil Sir, JSJ AI Sovereign Core nominal state me online hai. Aap Settings me jakar custom API key connect kar sakte hain ya offline local features use kar sakte hain.`;
        if (onChunk) onChunk(resilientReply);
        aiResponse = {
          reply: resilientReply,
          routeUsed: "local:resilience",
          providerUsed: "JSJ Sovereign Local Core",
          modelUsed: "sovereign-resilience-mode",
          searchSources: [],
          metadata: { intent: "chat", priority: "LOW" }
        };
      }
    }

    // =========================================================================
    // STEP 8: Federated Memory Processing (Non-destructive & Privacy Safe)
    // =========================================================================
    try {
      await federatedMemoryEngine.process(userId, input.message, aiResponse.reply, rawDeviceId);
    } catch (memErr: any) {
      console.warn("[MeshChatRouter] Non-critical federated memory warning:", memErr.message);
    }

    // =========================================================================
    // STEP 9: Continuous AI Checkpoint Creation
    // =========================================================================
    let checkpointId: string | undefined;
    try {
      const continuousTask = await continuousAIEngine.updateTask(
        conversationId,
        aiResponse.reply,
        rawDeviceId
      );
      checkpointId = continuousTask.checkpointId;
    } catch (ckptErr: any) {
      console.warn("[MeshChatRouter] Non-critical continuous checkpoint warning:", ckptErr.message);
    }

    // Complete audit timeline event
    EventIntelligenceBus.getInstance().publish(
      "task.completed",
      "MeshChatRouter",
      {
        conversationId,
        route: aiResponse.routeUsed,
        model: aiResponse.modelUsed,
        checkpointId,
      }
    );

    const context: ChatMeshContext = {
      userId,
      conversationId,
      deviceId: rawDeviceId,
      deviceType: verifiedDevice.type,
      currentRoute: aiResponse.routeUsed,
      connectedDevices: [rawDeviceId],
      offlineMode: !isOnline,
      activeTaskId: conversationId,
    };

    return {
      success: true,
      reply: aiResponse.reply,
      response: aiResponse.reply,
      content: aiResponse.reply,
      conversationId,
      taskId: conversationId,
      routeUsed: aiResponse.routeUsed,
      targetDevice: aiResponse.targetDevice,
      modelUsed: aiResponse.modelUsed,
      providerUsed: aiResponse.providerUsed,
      searchSources: aiResponse.searchSources,
      cached: aiResponse.cached,
      checkpointId,
      context,
      metadata: aiResponse.metadata,
      fallbackTriggered,
    };
  }
}

export const meshChatRouter = MeshChatRouter.getInstance();
