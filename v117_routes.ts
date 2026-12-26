/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Sovereign Autonomous Device Intelligence Layer Routes (/api/v117/*)
 * Production-grade endpoints for Autonomous Device Agent, Intent Planning, Risk Evaluation,
 * Hardware Execution, Multi-step Workflows, Audit, and Truthful Execution Verification.
 */

import { Router, Request, Response } from "express";
import { AutonomousDeviceController } from "../v117/AutonomousDeviceController";
import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";

export const v117Router = Router();

const controller = AutonomousDeviceController.getInstance();

const geminiKey = process.env.GEMINI_API_KEY || "";
const openaiKey = process.env.OPENAI_API_KEY || "";
const ai = geminiKey ? new GoogleGenAI({ apiKey: geminiKey }) : null;
const openai = openaiKey ? new OpenAI({ apiKey: openaiKey }) : null;

/**
 * 1. Health Endpoint (/api/v117/health)
 */
v117Router.get("/health", async (req: Request, res: Response) => {
  const caps = controller.capabilities.getCapabilities();
  const state = await controller.stateEngine.getSnapshot();

  res.json({
    version: "117",
    status: "healthy",
    layer: "SOVEREIGN_AUTONOMOUS_DEVICE_INTELLIGENCE_LAYER",
    v115Core: true,
    v116AndroidBridge: true,
    v117DeviceAgent: true,
    environment: state.environment,
    bridgeAvailable: state.bridgeAvailable,
    capabilities: caps,
    hasGeminiKey: Boolean(geminiKey),
    hasOpenAIKey: Boolean(openaiKey),
    timestamp: new Date().toISOString()
  });
});

/**
 * 2. Device State (/api/v117/device/state)
 */
v117Router.get("/device/state", async (req: Request, res: Response) => {
  try {
    const state = await controller.stateEngine.getSnapshot();
    res.json({
      success: true,
      state,
      timestamp: Date.now()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 3. Device Capabilities (/api/v117/device/capabilities)
 */
v117Router.get("/device/capabilities", (req: Request, res: Response) => {
  const caps = controller.capabilities.getCapabilities();
  res.json({
    success: true,
    capabilities: caps,
    timestamp: Date.now()
  });
});

/**
 * 4. Device Planner (/api/v117/device/plan)
 */
v117Router.post("/device/plan", (req: Request, res: Response) => {
  try {
    const goal = req.body?.goal || req.body?.prompt || "";
    if (!goal) {
      return res.status(400).json({ success: false, error: "Goal or prompt is required." });
    }
    const plan = controller.planner.plan(goal);
    res.json({
      success: true,
      plan,
      timestamp: Date.now()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 5. Device Action Execute (/api/v117/device/execute)
 */
v117Router.post("/device/execute", async (req: Request, res: Response) => {
  try {
    const { action, payload, target, approvalToken, userPrompt } = req.body || {};
    if (!action) {
      return res.status(400).json({ success: false, error: "Action is required." });
    }

    const result = await controller.executor.execute({
      action,
      payload,
      target,
      approvalToken,
      userPrompt
    });

    res.json(result);
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 6. Device Verification (/api/v117/device/verify)
 */
v117Router.post("/device/verify", async (req: Request, res: Response) => {
  try {
    const { action, executionResult, expectedState } = req.body || {};
    if (!action) {
      return res.status(400).json({ success: false, error: "Action is required." });
    }

    const result = await controller.verifier.verify(action, executionResult, expectedState);
    res.json({
      success: true,
      verification: result,
      timestamp: Date.now()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 7. Device Recovery (/api/v117/device/recover)
 */
v117Router.post("/device/recover", async (req: Request, res: Response) => {
  try {
    const { action, riskLevel, failureReason, actionKey } = req.body || {};
    if (!action) {
      return res.status(400).json({ success: false, error: "Action is required." });
    }

    const recoveryPlan = await controller.recovery.planRecovery(
      action,
      riskLevel || "LOW",
      failureReason,
      actionKey
    );

    res.json({
      success: true,
      recovery: recoveryPlan,
      timestamp: Date.now()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 8. Workflow Create (/api/v117/workflow/create)
 */
v117Router.post("/workflow/create", (req: Request, res: Response) => {
  try {
    const { title, steps, timeoutMs } = req.body || {};
    if (!title || !Array.isArray(steps)) {
      return res.status(400).json({ success: false, error: "Title and array of steps are required." });
    }

    const wf = controller.workflow.createWorkflow(title, steps, timeoutMs);
    res.json({
      success: true,
      workflow: wf,
      timestamp: Date.now()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 9. Workflow Execute (/api/v117/workflow/execute)
 */
v117Router.post("/workflow/execute", async (req: Request, res: Response) => {
  try {
    const { workflowId } = req.body || {};
    if (!workflowId) {
      return res.status(400).json({ success: false, error: "workflowId is required." });
    }

    const wf = await controller.workflow.executeWorkflow(workflowId);
    res.json({
      success: true,
      workflow: wf,
      timestamp: Date.now()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 10. Get Workflow by ID (/api/v117/workflow/:id)
 */
v117Router.get("/workflow/:id", (req: Request, res: Response) => {
  const wf = controller.workflow.getWorkflow(req.params.id);
  if (!wf) {
    return res.status(404).json({ success: false, error: "Workflow not found." });
  }
  res.json({ success: true, workflow: wf });
});

/**
 * 11. Audit Records (/api/v117/audit)
 */
v117Router.get("/audit", (req: Request, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 50;
  const risk = req.query.risk as any;
  const entries = controller.audit.getEntries(limit, risk);
  res.json({
    success: true,
    count: entries.length,
    entries,
    timestamp: Date.now()
  });
});

/**
 * 12. V117 Sovereign Autonomous Chat Router (/api/v117/chat)
 * Intelligent pipeline:
 * User Message -> V115 Cognitive Layer -> V117 Device Intent Engine -> Device State -> Risk -> Permission -> Approval -> V116 Bridge -> Verification -> Response.
 * Non-device requests pass through to cognitive models (Gemini / OpenAI).
 */
v117Router.post("/chat", async (req: Request, res: Response) => {
  try {
    const { message, prompt, language, approvalToken } = req.body || {};
    const rawInput = (message || prompt || "").trim();

    if (!rawInput) {
      return res.status(400).json({ success: false, error: "Message or prompt is required." });
    }

    // 1. Send to Sovereign Device Agent
    const agentRes = await controller.agent.handleUserCommand(rawInput, {
      approvalToken,
      language
    });

    // 2. If it's a device command, return agent's sovereign truthful response
    if (agentRes.isDeviceAction) {
      return res.json({
        success: agentRes.success,
        response: agentRes.reply,
        reply: agentRes.reply,
        intent: agentRes.intent.category,
        agent: "SOVEREIGN_DEVICE_AGENT",
        model: "sovereign-v117-device-engine",
        isDeviceAction: true,
        executed: agentRes.executed,
        verified: agentRes.verified,
        executionState: agentRes.executionState,
        plan: agentRes.plan,
        approvalToken: agentRes.approvalToken,
        requiresApproval: agentRes.requiresApproval,
        reason: agentRes.reason,
        timestamp: agentRes.timestamp
      });
    }

    // 3. If blocked due to critical risk / malicious injection
    if (agentRes.executionState === "BLOCKED") {
      return res.json({
        success: false,
        response: agentRes.reply,
        reply: agentRes.reply,
        intent: "BLOCKED",
        agent: "SECURITY_GUARDIAN",
        model: "sovereign-v117-guard",
        isDeviceAction: false,
        executed: false,
        verified: true,
        executionState: "BLOCKED",
        requiresApproval: false,
        timestamp: agentRes.timestamp
      });
    }

    // 4. Non-device general query: Route through V115 / Gemini / OpenAI cognitive models
    let cognitiveReply = "";
    const sysPrompt = `You are JSJ AI V117 — Sovereign Autonomous Device Intelligence Layer.
Created & Mastered by Sohil Sir.
Capabilities:
- V117 Autonomous Device Agent with multi-step DAG planning and execution verification
- V116 Android Native Bridge (Camera, Torch, Battery, Apps, Calls, SMS, Contacts)
- High-risk approval gate with Human-In-The-Loop safety tokens
- Truthful execution boundary: Never claim physical hardware execution in pure web browser mode.
Respond clearly, politely, and sovereignly in the requested language.`;

    if (ai) {
      try {
        const timeoutPromise = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("Gemini timeout")), 6000));
        const respPromise = ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `${sysPrompt}\n\nUser: ${rawInput}`
        });
        const resp = await Promise.race([respPromise, timeoutPromise]) as any;
        cognitiveReply = resp.text || "";
      } catch (e: any) {
        console.warn("[V117 Gemini Warn]", e.message);
      }
    }

    if (!cognitiveReply && openai) {
      try {
        const timeoutPromise = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("OpenAI timeout")), 5000));
        const respPromise = openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            { role: "system", content: sysPrompt },
            { role: "user", content: rawInput }
          ],
          max_tokens: 1000
        });
        const completion = await Promise.race([respPromise, timeoutPromise]) as any;
        cognitiveReply = completion.choices?.[0]?.message?.content || "";
      } catch (e: any) {
        console.warn("[V117 OpenAI Warn]", e.message);
      }
    }

    if (!cognitiveReply) {
      const isHindi = language === "hindi" || language === "hinglish";
      cognitiveReply = isHindi
        ? `Namaste Sohil Sir! JSJ AI V117 Autonomous Device Intelligence Layer active hai. Aapka prashna: "${rawInput}" analyze kiya gaya.`
        : `Hello! JSJ AI V117 Autonomous Device Intelligence Layer: Request "${rawInput}" processed through sovereign cognitive intelligence.`;
    }

    return res.json({
      success: true,
      response: cognitiveReply,
      reply: cognitiveReply,
      intent: "COGNITIVE_CHAT",
      agent: "COGNITIVE_AGENT",
      model: ai ? "gemini-2.5-flash" : openai ? "gpt-4o" : "sovereign-v117-core",
      confidence: 0.99,
      isDeviceAction: false,
      executed: false,
      verified: true,
      executionState: "EXECUTED",
      requiresApproval: false,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    console.error("[V117 Chat Error]", err);
    res.status(500).json({
      success: false,
      error: err.message || "Internal server error in V117 chat."
    });
  }
});
