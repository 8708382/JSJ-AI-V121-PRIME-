import { IntentClassificationResult, IntentType, JSJAction } from "../shared/types/jsj";

export class IntentRouter {
  private static instance: IntentRouter;

  private constructor() {}

  public static getInstance(): IntentRouter {
    if (!IntentRouter.instance) {
      IntentRouter.instance = new IntentRouter();
    }
    return IntentRouter.instance;
  }

  /**
   * Fast rule-based + semantic intent classification
   */
  public route(message: string): IntentClassificationResult {
    const raw = message.trim();
    const lower = raw.toLowerCase();

    // 1. Memory Intent: "JSJ ye yaad rakhna", "remember that", "save note", "meri memory me save karo"
    if (
      lower.startsWith("jsj ye yaad") ||
      lower.includes("yaad rakhna") ||
      lower.includes("remember that") ||
      lower.includes("remember this") ||
      lower.includes("save to memory") ||
      lower.includes("save memory") ||
      lower.includes("note down")
    ) {
      const cleanContent = raw
        .replace(/^(hey\s+)?jsj[\s,]+/i, "")
        .replace(/^(ye\s+)?yaad\s+rakhna(\s+ki)?/i, "")
        .replace(/^remember\s+(that|this)?/i, "")
        .trim();

      return {
        intent: "memory",
        confidence: 0.98,
        memoryData: {
          key: cleanContent.substring(0, 30),
          content: cleanContent || raw,
          category: "conversation",
          importance: 8,
          confidence: 0.95
        }
      };
    }

    // 2. Action Intent: "Torch on/off", "Call X", "Send message to Y", "Set volume", "Open app"
    if (
      lower.includes("torch") ||
      lower.includes("flashlight") ||
      lower.includes("call lagao") ||
      lower.includes("phone lagao") ||
      lower.includes("call ") ||
      lower.includes("message bhejo") ||
      lower.includes("send message") ||
      lower.includes("send sms") ||
      lower.includes("open app") ||
      lower.includes("launch app") ||
      lower.includes("set volume") ||
      lower.includes("volume badhao") ||
      lower.includes("wipe ") ||
      lower.includes("factory reset")
    ) {
      let actionType: JSJAction["type"] = "device";
      let actionName = "unknown";
      let params: Record<string, unknown> = {};

      if (lower.includes("torch on") || lower.includes("flashlight on") || lower.includes("torch jalao")) {
        actionName = "flashlight_on";
      } else if (lower.includes("torch off") || lower.includes("flashlight off") || lower.includes("torch band")) {
        actionName = "flashlight_off";
      } else if (lower.includes("call") || lower.includes("phone")) {
        actionName = "make_call";
        const contactMatch = raw.match(/call\s+([a-zA-Z0-9_-]+)/i) || raw.match(/([a-zA-Z0-9_-]+)\s+ko\s+call/i);
        params = { contact: contactMatch ? contactMatch[1] : "Papa", phone: "+91 98765-43210" };
      } else if (lower.includes("message") || lower.includes("sms")) {
        actionName = "send_message";
        const msgMatch = raw.match(/message\s+([a-zA-Z0-9_-]+)\s+(.+)/i) || raw.match(/([a-zA-Z0-9_-]+)\s+ko\s+message\s+(.+)/i);
        params = {
          contact: msgMatch ? msgMatch[1] : "Rahul",
          message: msgMatch ? msgMatch[2] : "Main 10 minute me aa raha hu"
        };
      } else if (lower.includes("volume")) {
        actionName = "set_volume";
        params = { volume: 85 };
      } else if (lower.includes("wipe") || lower.includes("factory reset")) {
        actionName = "wipe_all_data";
        actionType = "system";
      }

      return {
        intent: "action",
        confidence: 0.95,
        actionProposal: {
          type: actionType,
          action: actionName,
          parameters: params
        }
      };
    }

    // 3. Goal Intent: "goal:", "aim:", "mera goal hai", "long term plan"
    if (
      lower.startsWith("goal:") ||
      lower.includes("mera goal hai") ||
      lower.includes("aim:") ||
      lower.includes("target:") ||
      lower.includes("goal mode") ||
      lower.includes("android ka best personal ai assistant")
    ) {
      const cleanGoal = raw.replace(/^(goal:|aim:|target:|mera goal hai)\s*/i, "").trim();
      return {
        intent: "goal",
        confidence: 0.96,
        goalTitle: cleanGoal || raw
      };
    }

    // 4. Complex Task Intent: "plan banao", "architecture create karo", "code banao", "research karo", "task execute karo"
    if (
      lower.includes("plan banao") ||
      lower.includes("architecture") ||
      lower.includes("improve karo") ||
      lower.includes("refactor") ||
      lower.includes("deep research") ||
      lower.includes("build project") ||
      lower.includes("task mode") ||
      lower.includes("upgrade jsj")
    ) {
      return {
        intent: "complex_task",
        confidence: 0.94,
        taskTitle: raw
      };
    }

    // 5. Default: Standard conversational chat
    return {
      intent: "chat",
      confidence: 0.90,
      chatResponsePrompt: raw
    };
  }

  /**
   * V110.5 Cognitive Brain Classifier:
   * Maps message + worldState + memories into intent classifications.
   * Simple chat -> { type: "chat" }
   * Complex tasks / coding / optimization -> { type: "copilot" | "coding" | "complex_task" | "device" | ... }
   */
  public async classify(params: {
    message: string;
    worldState?: any;
    memories?: any[];
  }): Promise<{ type: string; confidence: number; details?: any; [key: string]: any }> {
    const raw = (params.message || "").trim();
    const lower = raw.toLowerCase();

    // 1. App Performance / Copilot Optimization: "JSJ meri app fast karo", "speed up", "make faster", "latency", "bottleneck"
    if (
      lower.includes("fast karo") ||
      lower.includes("app fast") ||
      lower.includes("speed up") ||
      lower.includes("make it faster") ||
      lower.includes("faster") ||
      lower.includes("optimize") ||
      lower.includes("latency") ||
      lower.includes("slow hai") ||
      lower.includes("slow ho gaya") ||
      lower.includes("lag ho raha") ||
      lower.includes("bottleneck")
    ) {
      return {
        type: "copilot",
        confidence: 0.98,
        details: {
          category: "performance_optimization",
          target: "application",
          suggestedAgent: "CodingAgent"
        }
      };
    }

    // 2. App Code Optimization / Audit: "code optimize", "debug app", "refactor app", "unit test gates"
    // Note: If user is asking to generate or write code ("code bnao", "write code", etc.), route to chat for AI code generation!
    const isCodeGenerationRequest = 
      lower.includes("code bnao") ||
      lower.includes("code banao") ||
      lower.includes("code likho") ||
      lower.includes("write code") ||
      lower.includes("create code") ||
      lower.includes("ka code") ||
      lower.includes("code for") ||
      lower.includes("python me") ||
      lower.includes("python mein") ||
      lower.includes("calculator");

    if (
      !isCodeGenerationRequest && (
        lower.includes("code optimize") ||
        lower.includes("optimize code") ||
        lower.includes("codebase") ||
        lower.includes("refactor app") ||
        lower.includes("refactor codebase") ||
        lower.includes("bug fix in app") ||
        lower.includes("unit test gates") ||
        lower.includes("run test gates")
      )
    ) {
      return {
        type: "coding",
        confidence: 0.95,
        details: {
          category: "code_engineering",
          suggestedAgent: "CodingAgent"
        }
      };
    }

    // 3. Image Agent
    if (
      lower.includes("background hatao") ||
      lower.includes("bg remove") ||
      lower.includes("photo banao") ||
      lower.includes("image banao") ||
      lower.includes("generate image") ||
      lower.includes("generate photo") ||
      lower.includes("tasveer") ||
      lower.includes("logo") ||
      lower.includes("thumbnail") ||
      lower.includes("enhance")
    ) {
      return {
        type: "image",
        confidence: 0.96,
        details: { suggestedAgent: "ImageAgent" }
      };
    }

    // 4. Device Agent: "torch", "call", "volume", "message bhejo", "wipe"
    if (
      lower.includes("torch") ||
      lower.includes("flashlight") ||
      lower.includes("call lagao") ||
      lower.includes("phone lagao") ||
      lower.includes("call ") ||
      lower.includes("message bhejo") ||
      lower.includes("send sms") ||
      lower.includes("send message") ||
      lower.includes("set volume") ||
      lower.includes("wipe")
    ) {
      return {
        type: "device",
        confidence: 0.94,
        details: { suggestedAgent: "DeviceAgent" }
      };
    }

    // 5. Memory Intent
    if (
      lower.includes("yaad rakhna") ||
      lower.includes("remember that") ||
      lower.includes("remember this") ||
      lower.includes("save to memory")
    ) {
      return {
        type: "memory",
        confidence: 0.97
      };
    }

    // 6. Complex task / plan / goal
    if (
      lower.includes("plan banao") ||
      lower.includes("goal") ||
      lower.includes("pending task") ||
      lower.includes("continue task") ||
      lower.includes("deep research") ||
      lower.includes("workflow")
    ) {
      return {
        type: "complex_task",
        confidence: 0.93,
        details: { suggestedAgent: "TaskPlanner" }
      };
    }

    // 7. Research
    if (
      lower.includes("research") ||
      lower.includes("search web") ||
      lower.includes("market analysis") ||
      lower.includes("competitor")
    ) {
      return {
        type: "research",
        confidence: 0.92,
        details: { suggestedAgent: "ResearchAgent" }
      };
    }

    // Default: Simple conversational chat
    return {
      type: "chat",
      confidence: 0.90
    };
  }
}
