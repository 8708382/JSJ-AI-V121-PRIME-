/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.5 - Unified Cognitive Message Orchestrator
 * 
 * Architecture Flow:
 * User
 *  ↓
 * JSJ AI Chat UI
 *  ↓
 * POST /api/v110/chat
 *  ↓
 * Cognitive Control Plane 🧠
 *  ↓
 * Memory + World State + Intent + Permission
 *  ↓
 *  ┌───────────────┬────────────────┐
 *  │ Simple Chat   │ Complex Task   │
 *  ↓               ↓
 *  AI Model       Agents
 *  │               │
 *  └───────┬───────┘
 *          ↓
 *     Final Response
 *          ↓
 *       Chat UI
 */

import { WorldStateEngine } from "./WorldStateEngine";
import { ContextEngine } from "../ContextEngine";
import { IntentRouter } from "../IntentRouter";
import { AIEngine } from "../AIEngine";
import { CognitiveControlPlane } from "./CognitiveControlPlane";

export interface JSJMessageInput {
  message?: string;
  prompt?: string;
  userId?: string;
  userName?: string;
  source?: string;
  mode?: string;
  clientModel?: string;
  conversationId?: string;
  attachedImage?: string;
  attachedDoc?: any;
  webSearchEnabled?: boolean;
  [key: string]: any;
}

export async function processJSJMessage(input: JSJMessageInput): Promise<any> {
  const worldStateEngine = WorldStateEngine.getInstance();
  const contextEngine = ContextEngine.getInstance();
  const intentRouter = IntentRouter.getInstance();
  const aiEngine = AIEngine.getInstance();
  const cognitiveControlPlane = CognitiveControlPlane.getInstance();

  // Normalize message from input.message or input.prompt
  const rawMessage = (input.message || input.prompt || "").trim();
  const normalizedInput: JSJMessageInput = {
    ...input,
    message: rawMessage
  };

  try {
    // 1. World State — isolated failure boundary with timeout
    let worldState: any = {};

    try {
      const worldStatePromise = worldStateEngine.getState(normalizedInput.userId);
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("WorldState timeout (3s)")), 3000)
      );
      worldState = await Promise.race([worldStatePromise, timeoutPromise]);
    } catch (error: any) {
      console.error("[JSJ] WorldState error:", error?.message || error);
      worldState = {};
    }

    // 2. Memory — isolated failure boundary with timeout
    let memories: any[] = [];

    try {
      const memoryPromise = contextEngine.retrieve(
        normalizedInput.message,
        normalizedInput.userId
      );
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Memory retrieval timeout (3s)")), 3000)
      );
      memories = (await Promise.race([memoryPromise, timeoutPromise])) as any[];
    } catch (error: any) {
      console.error("[JSJ] Memory error:", error?.message || error);
      memories = [];
    }

    // 3. Intent classification — safe fallback to chat
    let intent: any;

    try {
      const intentPromise = intentRouter.classify({
        message: normalizedInput.message,
        worldState,
        memories
      });
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Intent classification timeout (3s)")), 3000)
      );
      intent = await Promise.race([intentPromise, timeoutPromise]);
    } catch (error: any) {
      console.error("[JSJ] Intent Router error:", error?.message || error);

      intent = {
        type: "chat"
      };
    }

    // 4. Normal Chatbot → AI Engine
    if (intent.type === "chat") {
      try {
        return await aiEngine.respond({
          message: normalizedInput.message,
          memories,
          worldState,
          userName: normalizedInput.userName || "Sohil",
          customApiKey: normalizedInput.customApiKey,
          history: normalizedInput.history || normalizedInput.messages
        });
      } catch (error: any) {
        console.error("[JSJ] AI Engine error:", error?.message || error);

        const safeFallbackText = "JSJ AI ki AI service abhi temporarily unavailable hai. Please thodi der baad try karo.";
        return {
          success: false,
          type: "chat",
          message: safeFallbackText,
          reply: safeFallbackText,
          content: safeFallbackText,
          response: safeFallbackText
        };
      }
    }

    // 5. Advanced Task → Cognitive Control Plane
    try {
      return await cognitiveControlPlane.process({
        ...normalizedInput,
        message: rawMessage,
        intent,
        worldState,
        memories
      });
    } catch (error: any) {
      console.error("[JSJ] Cognitive Control Plane error:", error?.message || error);

      // Safe fallback to normal AI chat
      try {
        return await aiEngine.respond({
          message: normalizedInput.message,
          memories,
          worldState,
          userName: normalizedInput.userName || "Sohil",
          customApiKey: normalizedInput.customApiKey,
          history: normalizedInput.history || normalizedInput.messages
        });
      } catch (fallbackError: any) {
        console.error("[JSJ] AI fallback error:", fallbackError?.message || fallbackError);

        const safeFallbackText = "JSJ AI request process nahi kar pa raha hai. Please dobara try karo.";
        return {
          success: false,
          type: "chat",
          message: safeFallbackText,
          reply: safeFallbackText,
          content: safeFallbackText,
          response: safeFallbackText
        };
      }
    }

  } catch (error: any) {
    // FINAL SAFETY NET
    console.error("[JSJ] FATAL processJSJMessage error:", error?.message || error);

    const safeFallbackText = "JSJ AI mein temporary technical problem aa gayi. Please dobara try karo.";
    return {
      success: false,
      type: "chat",
      message: safeFallbackText,
      reply: safeFallbackText,
      content: safeFallbackText,
      response: safeFallbackText
    };
  }
}
