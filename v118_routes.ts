/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Device Reliability & Observability Express Routes
 */

import { Router, Request, Response } from "express";
import { AutonomousReliabilityController } from "../v118/AutonomousReliabilityController";
import { V118VerificationSuite } from "../v118/V118VerificationSuite";
import { V118ProductionHardeningManager } from "../v118/V118ProductionHardeningManager";
import { V118ActionEngine } from "../v118/V118ActionEngine";
import { V118CognitiveRouter } from "../v118/V118CognitiveRouter";

export function createV118Routes(): Router {
  const router = Router();
  const ctrl = AutonomousReliabilityController.getInstance();
  const hardeningMgr = V118ProductionHardeningManager.getInstance();
  const actionEngine = V118ActionEngine.getInstance();
  const cognitiveRouter = V118CognitiveRouter.getInstance();

  /**
   * GET /api/v118/health
   */
  router.get("/health", (req: Request, res: Response) => {
    const snap = ctrl.health.getSnapshot();
    const uiState = ctrl.health.getUIState();
    res.json({
      version: "118",
      status: snap.isHealthy ? "healthy" : "degraded",
      layer: "SOVEREIGN_DEVICE_RELIABILITY_OBSERVABILITY_LAYER",
      uiState,
      bridgeState: snap.bridgeState,
      networkState: snap.networkState,
      battery: {
        percent: snap.batteryPercent,
        charging: snap.charging,
        health: snap.batteryHealth
      },
      thermalState: snap.thermalState,
      storagePressure: snap.storagePressure,
      processState: snap.processState,
      isForeground: snap.isForeground,
      permissionDrifts: snap.permissionDrifts,
      timestamp: new Date().toISOString()
    });
  });

  /**
   * GET /api/v118/device/health
   */
  router.get("/device/health", (req: Request, res: Response) => {
    const snap = ctrl.health.getSnapshot();
    res.json(snap);
  });

  /**
   * GET /api/v118/device/diagnostics
   */
  router.get("/device/diagnostics", (req: Request, res: Response) => {
    const limit = Number(req.query.limit) || 50;
    const reports = ctrl.diagnostics.getReports(limit);
    res.json({
      totalFailures: reports.length,
      reports
    });
  });

  /**
   * GET /api/v118/device/compatibility
   */
  router.get("/device/compatibility", (req: Request, res: Response) => {
    const profile = ctrl.compatibility.getProfile();
    const action = req.query.action as string;
    if (action) {
      const evalRes = ctrl.compatibility.evaluateCompatibility(action);
      return res.json({ profile, evaluation: evalRes });
    }
    res.json({ profile });
  });

  /**
   * GET /api/v118/telemetry
   */
  router.get("/telemetry", (req: Request, res: Response) => {
    const metrics = ctrl.telemetry.getMetrics();
    res.json({
      metrics,
      successRate: ctrl.telemetry.getSuccessRate(),
      timestamp: Date.now()
    });
  });

  /**
   * GET /api/v118/telemetry/latency
   */
  router.get("/telemetry/latency", (req: Request, res: Response) => {
    const metrics = ctrl.telemetry.getMetrics();
    res.json({
      averages: metrics.averageLatencyMs,
      recentSamples: metrics.recentLatencySamples
    });
  });

  /**
   * POST /api/v118/recovery/check
   */
  router.post("/recovery/check", (req: Request, res: Response) => {
    const { actionId, action, riskLevel, errorOrReason, currentAttempts } = req.body;
    if (!action || !riskLevel) {
      return res.status(400).json({ error: "Missing required fields: action, riskLevel." });
    }

    const decision = ctrl.recovery.evaluateRecovery({
      actionId: actionId || `act_${Date.now()}`,
      action,
      riskLevel,
      errorOrReason,
      currentAttempts
    });

    res.json(decision);
  });

  /**
   * POST /api/v118/recovery/execute
   */
  router.post("/recovery/execute", async (req: Request, res: Response) => {
    const { actionId, action, riskLevel, errorOrReason } = req.body;
    const decision = ctrl.recovery.evaluateRecovery({
      actionId: actionId || `act_${Date.now()}`,
      action,
      riskLevel: riskLevel || "LOW",
      errorOrReason
    });

    if (!decision.canRetry) {
      return res.status(403).json({
        success: false,
        decision,
        message: decision.reason
      });
    }

    if (decision.strategy === "RETRY_WITH_RECONNECT") {
      await ctrl.watchdog.attemptReconnect();
    }

    res.json({
      success: true,
      strategy: decision.strategy,
      attempt: decision.currentAttempt,
      message: "Recovery executed according to policy."
    });
  });

  /**
   * POST /api/v118/workflow/checkpoint
   */
  router.post("/workflow/checkpoint", (req: Request, res: Response) => {
    const { workflowId, stepIndex, completedStepIds, pendingStepIds, verifiedResults, completedAction } = req.body;
    if (!workflowId) {
      return res.status(400).json({ error: "workflowId required." });
    }

    const cp = ctrl.checkpoint.saveCheckpoint(
      workflowId,
      stepIndex || 0,
      completedStepIds || [],
      pendingStepIds || [],
      verifiedResults || {},
      completedAction
    );

    res.json({ success: true, checkpoint: cp });
  });

  /**
   * POST /api/v118/workflow/resume
   */
  router.post("/workflow/resume", (req: Request, res: Response) => {
    const { workflowId } = req.body;
    if (!workflowId) {
      return res.status(400).json({ error: "workflowId required." });
    }

    const resumeRes = ctrl.checkpoint.resumeFromCheckpoint(workflowId);
    res.json(resumeRes);
  });

  /**
   * POST /api/v118/workflow/pause
   */
  router.post("/workflow/pause", (req: Request, res: Response) => {
    const { workflowId, reason } = req.body;
    res.json({
      success: true,
      workflowId,
      status: "PAUSED",
      reason: reason || "Paused by device safety guard or user."
    });
  });

  /**
   * GET /api/v118/failures
   */
  router.get("/failures", (req: Request, res: Response) => {
    const reports = ctrl.diagnostics.getReports();
    res.json({ reports });
  });

  /**
   * GET /api/v118/audit
   */
  router.get("/audit", (req: Request, res: Response) => {
    const limit = Number(req.query.limit) || 100;
    const records = ctrl.v117.audit.getEntries(limit);
    res.json({
      total: records.length,
      records
    });
  });

  /**
   * POST /api/v118/verification/run
   */
  router.post("/verification/run", async (req: Request, res: Response) => {
    try {
      const suite = V118VerificationSuite.getInstance();
      const summary = await suite.runFullMatrix();
      res.json(summary);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  /**
   * GET /api/v118/health-check
   * 12-point Automated Health Check Matrix
   */
  router.get("/health-check", async (req: Request, res: Response) => {
    try {
      const report = await hardeningMgr.runHealthCheck();
      res.json(report);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  /**
   * POST /api/v118/emergency-stop
   * Instant Kill Switch terminating all background agents, tasks and workflows
   */
  router.post("/emergency-stop", (req: Request, res: Response) => {
    const result = hardeningMgr.triggerEmergencyStop();
    res.json({
      success: true,
      killSwitchEngaged: true,
      ...result,
      timestamp: new Date().toISOString()
    });
  });

  /**
   * POST /api/v118/emergency-reset
   */
  router.post("/emergency-reset", (req: Request, res: Response) => {
    hardeningMgr.resetEmergencyStop();
    res.json({
      success: true,
      killSwitchEngaged: false,
      message: "Emergency stop cleared. Operations resumed.",
      timestamp: new Date().toISOString()
    });
  });

  /**
   * POST /api/v118/cognitive-route
   */
  router.post("/cognitive-route", async (req: Request, res: Response) => {
    try {
      const rawInput = req.body.message || req.body.prompt || req.body.text || "";
      const { approvalToken, hasAttachedImage, activeImageUrl } = req.body;
      const result = await cognitiveRouter.handleCognitiveRequest(rawInput, {
        approvalToken,
        hasAttachedImage: Boolean(hasAttachedImage),
        activeImageUrl
      });
      res.json(result);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  /**
   * POST /api/v118/action/execute
   */
  router.post("/action/execute", async (req: Request, res: Response) => {
    try {
      const { intent, target, parameters, approvalToken, language } = req.body;
      const task = actionEngine.createTask({
        intent: intent || "UNKNOWN",
        target,
        parameters,
        permissionRequired: intent,
        userLanguage: language
      });

      const execRes = await actionEngine.executeTask(task, { approvalToken });
      res.json({
        success: execRes.success,
        reply: execRes.reply,
        task: execRes.task
      });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  /**
   * GET /api/v118/audit-records
   */
  router.get("/audit-records", (req: Request, res: Response) => {
    const limit = Number(req.query.limit) || 50;
    const records = actionEngine.getAuditRecords(limit);
    res.json({ total: records.length, records });
  });

  return router;
}
