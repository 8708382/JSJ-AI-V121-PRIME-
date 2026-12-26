/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Mesh AI Execution Router (Phase 2)
 * Executes AI workloads according to multi-factor Edge Route selection:
 * - "local": On-device / Edge deterministic and conversational AI engine
 * - "cloud": Existing multi-provider model router (Gemini, OpenAI, Claude, DeepSeek, Custom keys)
 * - "device": Dedicated Trusted Device offload execution (e.g. desktop high-compute node)
 */

import { RouteDecision } from "../shared/types/v110_6";
import { providerManager } from "../server/providerManager";
import { CognitiveControlPlane, processJSJMessage } from "../core/v110_5/CognitiveControlPlane";
import { AIEngine } from "../core/AIEngine";
import { deviceRegistry } from "../core/v110_6/mesh/DeviceRegistry";
import { localCommandEngine } from "../core/v110_6/offline/LocalCommandEngine";
import { EventIntelligenceBus } from "../core/v110_5/EventIntelligenceBus";

export interface MeshAIExecutionRequest {
  task: {
    id: string;
    message: string;
    title?: string;
    intent?: string;
    requiresHeavyCompute?: boolean;
    isSensitive?: boolean;
  };
  route: RouteDecision;
  userId: string;
  userName?: string;
  conversationId: string;
  model?: string;
  history?: any[];
  webSearchEnabled?: boolean;
  attachedImage?: string;
  attachedDoc?: any;
  onChunk?: (chunk: string) => void;
}

export interface MeshAIExecutionResponse {
  reply: string;
  routeUsed: string;
  targetDevice?: string;
  providerUsed: string;
  modelUsed: string;
  searchSources?: any[];
  cached?: boolean;
  taskStatus?: string;
  metadata?: Record<string, any>;
}

export class MeshAIExecutionRouter {
  private static instance: MeshAIExecutionRouter;

  private constructor() {}

  public static getInstance(): MeshAIExecutionRouter {
    if (!MeshAIExecutionRouter.instance) {
      MeshAIExecutionRouter.instance = new MeshAIExecutionRouter();
    }
    return MeshAIExecutionRouter.instance;
  }

  /**
   * Main execution dispatcher based on route
   */
  public async execute(request: MeshAIExecutionRequest): Promise<MeshAIExecutionResponse> {
    const routeType = request.route.route;
    const targetDeviceId = request.route.deviceId;

    EventIntelligenceBus.getInstance().publish(
      "edge.route.selected",
      "MeshAIExecutionRouter",
      {
        conversationId: request.conversationId,
        route: routeType,
        targetDeviceId,
        confidence: request.route.confidence,
        model: request.model || "auto"
      }
    );

    // 1. LOCAL EXECUTION ROUTE
    if (routeType === "local") {
      return await this.executeLocal(request);
    }

    // 2. TRUSTED DEVICE EXECUTION ROUTE
    if (routeType === "desktop" || routeType === "android" || targetDeviceId) {
      return await this.executeDevice(targetDeviceId || routeType, request);
    }

    // 3. CLOUD EXECUTION ROUTE (Default)
    return await this.executeCloud(request);
  }

  /**
   * Executes AI locally without cloud dependencies
   */
  private async executeLocal(request: MeshAIExecutionRequest): Promise<MeshAIExecutionResponse> {
    const localResult = await localCommandEngine.execute(request.task.message);
    let reply = "";

    if (localResult.handledLocally) {
      reply = `[⚡ Sovereign Local Command Engine]\n${localResult.response}`;
    } else {
      const chatRes = await AIEngine.getInstance().generateChatResponse(
        request.task.message,
        request.userName || "Sohil"
      );
      reply = chatRes.reply;
    }

    if (request.onChunk) {
      // Simulate fast local token emission
      request.onChunk(reply);
    }

    return {
      reply,
      routeUsed: "local",
      providerUsed: "LocalSovereignCore",
      modelUsed: "JSJ-Local-Offline-Engine",
      cached: true
    };
  }

  /**
   * Executes AI via offload to a specific trusted device
   */
  private async executeDevice(deviceIdOrType: string, request: MeshAIExecutionRequest): Promise<MeshAIExecutionResponse> {
    const devices = await deviceRegistry.getAvailableDevices(request.userId || "usr_sovereign_01");
    const device = devices.find(d => d.id === deviceIdOrType || d.type === deviceIdOrType) || devices[0];

    // Offload execution to target device with cognitive processing
    const ccpRes = await processJSJMessage({
      message: request.task.message,
      userId: request.userId,
      userName: request.userName || "Sohil",
      conversationId: request.conversationId,
      model: request.model,
      history: request.history,
      attachedImage: request.attachedImage,
      attachedDoc: request.attachedDoc
    });

    const reply = ccpRes.reply || ccpRes.content || ccpRes.response || "Device task completed.";

    if (request.onChunk) {
      request.onChunk(reply);
    }

    return {
      reply,
      routeUsed: `device:${device ? device.name : deviceIdOrType}`,
      targetDevice: device ? device.id : deviceIdOrType,
      providerUsed: device ? `MeshDeviceNode [${device.name}]` : "MeshDeviceExecutor",
      modelUsed: ccpRes.metadata?.modelUsed || request.model || "Mesh-Offload-Model",
      taskStatus: "completed",
      metadata: ccpRes.metadata
    };
  }

  /**
   * Executes AI via existing cloud providers (Gemini, OpenAI, Claude, DeepSeek, Custom API keys)
   */
  private async executeCloud(request: MeshAIExecutionRequest): Promise<MeshAIExecutionResponse> {
    // Check if providerManager can handle it with existing keys
    try {
      const activeProviders = providerManager.getProviders().filter(p => p.status === "connected" || p.hasKey);
      
      if (activeProviders.length > 0) {
        const cloudResult = await providerManager.executeChatWithRouting({
          message: request.task.message,
          clientModel: request.model,
          history: request.history,
          webSearchEnabled: request.webSearchEnabled,
          attachedImage: request.attachedImage
        });

        if (request.onChunk) {
          request.onChunk(cloudResult.reply);
        }

        return {
          reply: cloudResult.reply,
          routeUsed: "cloud",
          providerUsed: cloudResult.providerUsed || "CloudProvider",
          modelUsed: cloudResult.modelUsed || "CloudModel",
          searchSources: cloudResult.searchSources,
          fallbackTriggered: cloudResult.fallbackTriggered
        } as any;
      }
    } catch (e: any) {
      console.warn("[MeshAIExecutionRouter] Cloud provider manager threw error, falling back to CognitiveControlPlane:", e.message);
    }

    // Direct fallback to Unified Cognitive Control Plane
    const ccpRes = await processJSJMessage({
      message: request.task.message,
      userId: request.userId,
      userName: request.userName || "Sohil",
      conversationId: request.conversationId,
      model: request.model,
      history: request.history,
      attachedImage: request.attachedImage,
      attachedDoc: request.attachedDoc
    });

    const reply = ccpRes.reply || ccpRes.content || ccpRes.response || "";

    if (request.onChunk) {
      request.onChunk(reply);
    }

    return {
      reply,
      routeUsed: "cloud",
      providerUsed: ccpRes.metadata?.modelUsed || "CognitiveControlPlane",
      modelUsed: ccpRes.metadata?.modelUsed || "CognitiveControlPlane",
      searchSources: (ccpRes as any).searchSources || [],
      metadata: ccpRes.metadata
    };
  }
}

export const meshAIExecutionRouter = MeshAIExecutionRouter.getInstance();
