/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Sovereign Mesh OS Express Router
 * Complete API endpoints for Device Mesh, Shared World State, Offline Core,
 * Cross-Device Handoff, Edge Routing, Federated Memory, and Continuous AI.
 */

import { Router, Request, Response } from "express";
import crypto from "crypto";
import { sovereignMeshNexus } from "../core/v110_6/SovereignMeshNexus";
import { deviceRegistry } from "../core/v110_6/mesh/DeviceRegistry";
import { offlineRouter } from "../core/v110_6/offline/OfflineRouter";
import { taskHandoffEngine } from "../core/v110_6/handoff/TaskHandoffEngine";
import { EventIntelligenceBus } from "../core/v110_5/EventIntelligenceBus";
import { meshChatRouter } from "../chat/MeshChatRouter";

export const v110_6Router = Router();

// ==========================================
// Phase A: Device Mesh & Registry
// ==========================================

// Register a new device
v110_6Router.post("/devices/register", async (req: Request, res: Response) => {
  try {
    const device = await sovereignMeshNexus.registerDevice(req.body);
    res.json({ success: true, device });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// List all devices
v110_6Router.get("/devices", async (req: Request, res: Response) => {
  try {
    const devices = await sovereignMeshNexus.getDevices(req.query.userId as string);
    res.json({ success: true, devices });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get device by ID
v110_6Router.get("/devices/:id", async (req: Request, res: Response) => {
  try {
    const dev = deviceRegistry.getDevice(req.params.id);
    if (!dev) return res.status(404).json({ success: false, error: "Device not found" });
    res.json({ success: true, device: dev });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Approve device trust
v110_6Router.post("/devices/:id/trust", async (req: Request, res: Response) => {
  try {
    const updated = await sovereignMeshNexus.trustDevice(req.params.id, req.body.operatorId);
    res.json({ success: true, device: updated });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Revoke device trust
v110_6Router.post("/devices/:id/revoke", async (req: Request, res: Response) => {
  try {
    const updated = await sovereignMeshNexus.revokeDevice(req.params.id, req.body.reason);
    res.json({ success: true, device: updated });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Delete device
v110_6Router.delete("/devices/:id", (req: Request, res: Response) => {
  try {
    const deleted = sovereignMeshNexus.deleteDevice(req.params.id);
    res.json({ success: true, deleted });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// Phase B: Shared World State
// ==========================================

// Get shared world state
v110_6Router.get(["/world-state", "/state"], async (req: Request, res: Response) => {
  try {
    const state = await sovereignMeshNexus.getWorldState(req.query.userId as string);
    res.json({ success: true, worldState: state });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Sync shared world state with optimistic concurrency
v110_6Router.post(["/world-state/sync", "/state/sync"], async (req: Request, res: Response) => {
  try {
    const syncResult = await sovereignMeshNexus.syncWorldState(req.body);
    res.json({ success: true, ...syncResult });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ==========================================
// Phase C: Offline Core
// ==========================================

// Get offline task queue
v110_6Router.get("/offline/queue", async (req: Request, res: Response) => {
  try {
    const queue = await sovereignMeshNexus.getOfflineQueue();
    const isOnline = sovereignMeshNexus.isOnline();
    res.json({ success: true, isOnline, count: queue.length, tasks: queue });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Enqueue offline task
v110_6Router.post("/offline/enqueue", async (req: Request, res: Response) => {
  try {
    const task = await sovereignMeshNexus.enqueueOfflineTask(req.body);
    res.json({ success: true, task });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Toggle network status (for testing offline mode)
v110_6Router.post("/offline/toggle", (req: Request, res: Response) => {
  try {
    const current = sovereignMeshNexus.isOnline();
    const target = req.body.isOnline !== undefined ? Boolean(req.body.isOnline) : !current;
    sovereignMeshNexus.setOnline(target);
    res.json({ success: true, isOnline: target });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Trigger reconnect sync
v110_6Router.post("/offline/sync", async (req: Request, res: Response) => {
  try {
    const summary = await sovereignMeshNexus.triggerReconnectSync(req.body.deviceId);
    res.json({ success: true, summary });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ==========================================
// Phase D: Cross-Device Task Handoff
// ==========================================

// Propose handoff
v110_6Router.post("/tasks/:id/handoff", async (req: Request, res: Response) => {
  try {
    const { taskTitle, sourceDeviceId, targetDeviceId, reason } = req.body;
    const handoff = await sovereignMeshNexus.proposeHandoff(
      req.params.id,
      taskTitle || `Task ${req.params.id}`,
      sourceDeviceId || "dev-android-pixel9",
      targetDeviceId || "dev-desktop-workstation",
      reason
    );
    res.json({ success: true, handoff });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// List all handoffs
v110_6Router.get("/handoffs", (req: Request, res: Response) => {
  try {
    const handoffs = sovereignMeshNexus.getAllHandoffs();
    res.json({ success: true, handoffs });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get handoff by ID
v110_6Router.get("/handoffs/:id", (req: Request, res: Response) => {
  try {
    const handoff = sovereignMeshNexus.getHandoff(req.params.id);
    if (!handoff) return res.status(404).json({ success: false, error: "Handoff not found" });
    res.json({ success: true, handoff });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Approve handoff
v110_6Router.post("/handoffs/:id/approve", async (req: Request, res: Response) => {
  try {
    const completed = await sovereignMeshNexus.approveHandoff(req.params.id);
    res.json({ success: true, handoff: completed });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Cancel handoff
v110_6Router.post("/handoffs/:id/cancel", async (req: Request, res: Response) => {
  try {
    const cancelled = await sovereignMeshNexus.cancelHandoff(req.params.id, req.body.reason);
    res.json({ success: true, handoff: cancelled });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ==========================================
// Phase E: Edge Task Router
// ==========================================

// Route task
v110_6Router.post("/edge/route", async (req: Request, res: Response) => {
  try {
    const decision = await sovereignMeshNexus.routeTask(req.body);
    res.json({ success: true, decision });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ==========================================
// Phase F: Federated Memory
// ==========================================

// List federated memories
v110_6Router.get("/memory", (req: Request, res: Response) => {
  try {
    const memories = sovereignMeshNexus.getMemories();
    res.json({ success: true, memories });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Sync memory node
v110_6Router.post("/memory/sync", async (req: Request, res: Response) => {
  try {
    const result = await sovereignMeshNexus.syncMemory(req.body);
    res.json({ success: true, result });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Get pending memory conflicts
v110_6Router.get("/memory/conflicts", (req: Request, res: Response) => {
  try {
    const conflicts = sovereignMeshNexus.getMemoryConflicts();
    res.json({ success: true, conflicts });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Approve memory conflict resolution
v110_6Router.post("/memory/conflicts/:id/approve", (req: Request, res: Response) => {
  try {
    const result = sovereignMeshNexus.approveConflict(req.params.id, req.body.value);
    res.json({ success: true, result });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ==========================================
// Phase G: Continuous AI
// ==========================================

// Get all continuous tasks
v110_6Router.get("/continuous/tasks", (req: Request, res: Response) => {
  try {
    const tasks = sovereignMeshNexus.getContinuousTasks();
    res.json({ success: true, tasks });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Record progress checkpoint
v110_6Router.post("/continuous/checkpoint", (req: Request, res: Response) => {
  try {
    const { taskId, progressPercent, stepIndex, totalSteps, stateData } = req.body;
    const task = sovereignMeshNexus.updateContinuousProgress(
      taskId,
      progressPercent,
      stepIndex || 1,
      totalSteps || 5,
      stateData || {}
    );
    res.json({ success: true, task });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Pause continuous task
v110_6Router.post("/continuous/pause", (req: Request, res: Response) => {
  try {
    const { taskId, reason } = req.body;
    const task = sovereignMeshNexus.pauseContinuousTask(taskId, reason);
    res.json({ success: true, task });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Resume continuous task
v110_6Router.post("/continuous/resume", async (req: Request, res: Response) => {
  try {
    const { taskId, targetDeviceId } = req.body;
    const result = await sovereignMeshNexus.resumeContinuousTask(taskId, targetDeviceId || "dev-desktop-workstation");
    res.json({ success: true, result });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ==========================================
// Phase L: Verification Testing Suite
// ==========================================

v110_6Router.all("/verify", async (req: Request, res: Response) => {
  try {
    const report = await sovereignMeshNexus.runFullVerificationSuite();
    res.json({ success: true, report });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// Phase 1, 3, 6, 9: Sovereign Chatbot Mesh Endpoints
// ==========================================

// 1. Process Chat Message through Sovereign Mesh OS
v110_6Router.post("/chat", async (req: Request, res: Response) => {
  try {
    const {
      message,
      prompt,
      conversationId,
      userId = "usr_sovereign_01",
      userName = "Sohil",
      deviceId = "dev-web-client-live",
      deviceType = "web",
      model,
      history,
      webSearchEnabled,
      attachedImage,
      attachedDoc
    } = req.body;

    const actualMessage = message || prompt || "";
    if (!actualMessage) {
      return res.status(400).json({ success: false, error: "Message is required." });
    }

    const meshChatPromise = meshChatRouter.processChatMessage({
      message: actualMessage,
      conversationId,
      userId,
      userName,
      deviceId,
      deviceType,
      model,
      history,
      webSearchEnabled,
      attachedImage,
      attachedDoc
    });

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Mesh chat request timed out (20s)")), 20000)
    );

    const result = (await Promise.race([meshChatPromise, timeoutPromise])) as any;

    res.json({ success: true, ...result });
  } catch (err: any) {
    console.error("[v110_6Router /chat] Error caught, delivering resilience payload:", err?.message || err);
    if (err?.message?.includes("Security Exception")) {
      return res.status(403).json({ success: false, error: err.message });
    }
    const friendlyReply = `⚠️ **JSJ AI Sovereign Resilience Shield**\n\nExternal provider processing issue: *${err?.message || "Network Timeout"}*.\n\nSohil Sir, JSJ AI Sovereign Core nominal state me online hai. Aap chat continue kar sakte hain.`;
    res.json({
      success: true,
      reply: friendlyReply,
      response: friendlyReply,
      content: friendlyReply,
      fallbackTriggered: true,
      fallbackReason: err?.message,
      providerUsed: "JSJ-Sovereign-Resilience",
      modelUsed: "sovereign-local-core",
      conversationId: req.body.conversationId || "conv-fallback",
      routeUsed: "local:resilience"
    });
  }
});

// 2. Real-Time SSE Streaming Chat Endpoint (Phase 3)
v110_6Router.post("/chat/stream", async (req: Request, res: Response) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  let isClosed = false;

  const sendSSE = (event: string, data: any) => {
    if (isClosed) return;
    try {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    } catch {
      isClosed = true;
    }
  };

  req.on("close", () => {
    isClosed = true;
    try {
      res.end();
    } catch {}
  });

  const {
    message,
    prompt,
    conversationId = `conv-${crypto.randomBytes(4).toString("hex")}`,
    userId = "usr_sovereign_01",
    userName = "Sohil",
    deviceId = "dev-web-client-live",
    deviceType = "web",
    model,
    history,
    webSearchEnabled,
    attachedImage,
    attachedDoc
  } = req.body;

  const actualMessage = message || prompt || "";
  const correlationId = `corr-${crypto.randomBytes(4).toString("hex")}`;
  const taskId = `task-${Date.now()}`;

  // Emit chat.mesh.started
  sendSSE("chat.mesh.started", {
    eventId: `evt-${crypto.randomBytes(4).toString("hex")}`,
    type: "chat.mesh.started",
    timestamp: Date.now(),
    correlationId,
    conversationId,
    taskId,
    deviceId
  });

  // Emit chat.route.selected
  sendSSE("chat.route.selected", {
    eventId: `evt-${crypto.randomBytes(4).toString("hex")}`,
    type: "chat.route.selected",
    timestamp: Date.now(),
    correlationId,
    conversationId,
    taskId,
    route: "cloud",
    model: model || "gemini-2.5-flash"
  });

  // Emit chat.ai.processing
  sendSSE("chat.ai.processing", {
    eventId: `evt-${crypto.randomBytes(4).toString("hex")}`,
    type: "chat.ai.processing",
    timestamp: Date.now(),
    correlationId,
    conversationId,
    taskId
  });

  try {
    const meshChatPromise = meshChatRouter.processChatMessage(
      {
        message: actualMessage,
        conversationId,
        userId,
        userName,
        deviceId,
        deviceType,
        model,
        history,
        webSearchEnabled,
        attachedImage,
        attachedDoc
      },
      (chunk: string) => {
        if (!isClosed) {
          sendSSE("chat.stream.chunk", {
            eventId: `evt-${crypto.randomBytes(4).toString("hex")}`,
            type: "chat.stream.chunk",
            timestamp: Date.now(),
            correlationId,
            conversationId,
            taskId,
            chunk
          });
        }
      }
    );

    const streamTimeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Stream request timed out (25s)")), 25000)
    );

    const result = (await Promise.race([meshChatPromise, streamTimeoutPromise])) as any;

    if (!isClosed) {
      // Emit chat.completed
      sendSSE("chat.completed", {
        eventId: `evt-${crypto.randomBytes(4).toString("hex")}`,
        type: "chat.completed",
        timestamp: Date.now(),
        correlationId,
        conversationId,
        taskId,
        route: result.routeUsed,
        model: result.modelUsed,
        fullResponse: result.reply,
        checkpointId: result.checkpointId,
        context: result.context
      });
    }

    res.end();
  } catch (err: any) {
    if (!isClosed) {
      sendSSE("chat.failed", {
        eventId: `evt-${crypto.randomBytes(4).toString("hex")}`,
        type: "chat.failed",
        timestamp: Date.now(),
        correlationId,
        conversationId,
        taskId,
        error: err.message
      });
    }
    res.end();
  }
});

// 3. Cross-Device Chat Handoff (Phase 6)
v110_6Router.post("/chat/:conversationId/handoff", async (req: Request, res: Response) => {
  try {
    const { conversationId } = req.params;
    const {
      sourceDeviceId = "dev-android-pixel9",
      targetDeviceId = "dev-desktop-workstation",
      reason = "Heavy workload detected; offloading to high-compute desktop node."
    } = req.body;

    // Verify both source & target devices
    const sourceDev = deviceRegistry.getDevice(sourceDeviceId);
    const targetDev = deviceRegistry.getDevice(targetDeviceId);

    if (!targetDev || !targetDev.trusted) {
      return res.status(403).json({
        success: false,
        error: `Target device [${targetDeviceId}] is untrusted or unverified. Handoff rejected.`
      });
    }

    // Propose handoff in engine
    const handoff = await taskHandoffEngine.proposeHandoff(
      conversationId,
      `Chat Conversation [${conversationId}]`,
      sourceDeviceId,
      targetDeviceId,
      undefined,
      reason
    );

    // Automatically approve and migrate checkpoint
    const approved = await taskHandoffEngine.approveHandoff(handoff.id);

    EventIntelligenceBus.getInstance().publish(
      "handoff.completed",
      "MeshChatRouter",
      {
        conversationId,
        sourceDeviceId,
        targetDeviceId,
        handoffId: handoff.id
      }
    );

    res.json({
      success: true,
      message: `Chat conversation [${conversationId}] successfully handed off to ${targetDev.name}.`,
      handoff: approved,
      targetDevice: {
        id: targetDev.id,
        name: targetDev.name,
        type: targetDev.type
      }
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 4. Chat Mesh Context
v110_6Router.get("/chat/context", async (req: Request, res: Response) => {
  try {
    const userId = (req.query.userId as string) || "usr_sovereign_01";
    const deviceId = (req.query.deviceId as string) || "dev-web-client-live";
    const conversationId = (req.query.conversationId as string) || "session-default";

    const devices = await deviceRegistry.getAvailableDevices(userId);
    const thisDev = devices.find(d => d.id === deviceId) || devices[0];
    const isOnline = offlineRouter.isOnline();

    res.json({
      success: true,
      context: {
        userId,
        conversationId,
        deviceId,
        deviceType: thisDev ? thisDev.type : "web",
        currentRoute: isOnline ? "cloud" : "local",
        connectedDevices: devices.filter(d => d.status === "online").map(d => d.id),
        offlineMode: !isOnline
      }
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 5. Mesh Topology Status
v110_6Router.get(["/mesh/status", "/status"], async (req: Request, res: Response) => {
  try {
    const userId = (req.query.userId as string) || "usr_sovereign_01";
    const devices = await sovereignMeshNexus.getDevices(userId);
    const isOnline = offlineRouter.isOnline();
    res.json({
      success: true,
      meshState: {
        status: isOnline ? "HEALTHY" : "OFFLINE",
        version: "V110.6",
        connectedDevices: devices.filter(d => d.status === "online").length,
        totalDevices: devices.length,
        routingMode: isOnline ? "cloud" : "local"
      }
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});
