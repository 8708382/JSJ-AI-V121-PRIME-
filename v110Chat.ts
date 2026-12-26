import { Router, Request, Response } from "express";
import { processJSJMessage } from "../../../src/core/v110_5/processJSJMessage";

const router = Router();

/**
 * V110.5 Main Cognitive Brain Controller
 * Mounts: POST /api/v110/chat
 * 
 * Architecture Flow:
 * User -> JSJ AI Chat UI -> POST /api/v110/chat ->
 * Cognitive Control Plane 🧠 -> Memory + World State + Intent + Permission ->
 * (Simple Chat -> AI Model OR Complex Task -> Agents) -> Final Response -> Chat UI
 */
router.post("/api/v110/chat", async (req: Request, res: Response) => {
  try {
    const { 
      message, 
      prompt, 
      source = "chat", 
      mode = "auto",
      userId,
      userName = "Sohil",
      ...rest 
    } = req.body;

    const actualMessage = message || prompt || "";

    if (!actualMessage && mode !== "memory") {
      return res.status(400).json({ 
        success: false, 
        error: "Message is required for Cognitive Control Plane processing." 
      });
    }

    const result = await processJSJMessage({
      message: actualMessage,
      source: (source === "voice" || source === "voice_stream") ? "voice_stream" : "user_chat",
      mode,
      userId: userId || (req as any).user?.id || "operator-1",
      userName,
      ...rest
    });

    res.json(result);
  } catch (error: any) {
    console.error("[CognitiveControlPlane] Error processing chat:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "Cognitive Control Plane internal failure." 
    });
  }
});

export default router;
