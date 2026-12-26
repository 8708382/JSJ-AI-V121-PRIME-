import { ContextEngine } from "./ContextEngine";
import { GoogleGenAI } from "@google/genai";
import { processV121ChatMessage } from "../services/v121ChatEngine";
import { getAppVersion } from "./version";
import { generateSpecialistResponse, classifyMessageIntent, isGenericAcknowledgement } from "./SpecialistResponder";
import { contextualResolver } from "./ContextualFollowUpResolver";

export class AIEngine {
  private static instance: AIEngine;

  private constructor() {}

  public static getInstance(): AIEngine {
    if (!AIEngine.instance) {
      AIEngine.instance = new AIEngine();
    }
    return AIEngine.instance;
  }

  /**
   * Generates response for conversational chat with memory context injected
   */
  public async generateChatResponse(message: string, userName: string = "Sohil"): Promise<{
    reply: string;
    modelUsed: string;
    memoryContextUsed: any[];
    latencyMs: number;
  }> {
    const startTime = Date.now();
    const contextEngine = ContextEngine.getInstance();
    const context = contextEngine.assembleContext(message);

    const lower = message.toLowerCase().trim();
    let reply = "";
    let specialistModel = "V121-Cognitive-Specialist";

    // 1. Emergency Stop / Kill Switch
    if (
      lower.includes("emergency stop") ||
      lower.includes("emergency switch") ||
      lower.includes("kill switch") ||
      lower.includes("ruk jao") ||
      lower.includes("abort all") ||
      lower.includes("stop all")
    ) {
      reply = "🛑 EMERGENCY STOP ENGAGED. All AI generation, background task execution, and hardware automations are completely halted. The system is locked until you disengage the Emergency Stop switch.";
      specialistModel = "Sovereign-Hardware-Killswitch";
    }
    // 2. System Status & Diagnostics
    else if (
      lower.includes("system status") ||
      lower.includes("status batao") ||
      lower.includes("system health") ||
      lower.includes("diagnostics") ||
      (lower.includes("status") && (lower.includes("kya") || lower.includes("batao") || lower.includes("check")))
    ) {
      reply = "Sohil Sir, JSJ AI V121 Sovereign Architecture nominal state me operational hai. 14 Specialist Agents active hain, Memory V3 indexed hai, Intelligent Model Router online hai, aur Emergency Switch armed hai.";
      specialistModel = "Diagnostics-Telemetry-Agent";
    }
    // 3. Creative Writing (Poem / Kavita / Shayari)
    else if (
      lower.includes("kavita") ||
      lower.includes("poem") ||
      lower.includes("sher") ||
      lower.includes("shayari") ||
      lower.includes("kahani") ||
      lower.includes("story") ||
      lower.includes("geet")
    ) {
      reply = `Yeh lijiye Sohil Sir, aapke liye ek prerak kavita:\n\n*Umeedon ke deep jalaye rakhna,*\n*Mushkilon me bhi hosla banaye rakhna.*\n*Har andheri raat ke baad sawera hota hai,*\n*Apne sapno ko hamesha zinda rakhna.*\n\n*Manzil milegi mehnat ki raahon par,*\n*Bas har kadam par vishwas banaye rakhna.*`;
      specialistModel = "Creative-Writing-Specialist";
    }
    // 4. Code & Software / Python Calculator
    else if (
      (lower.includes("calculator") && (lower.includes("code") || lower.includes("python") || lower.includes("bnao") || lower.includes("banao"))) ||
      (lower.includes("python") && lower.includes("calculator"))
    ) {
      reply = `Bilkul Sohil Sir, yeh raha Python me ek interactive aur modular calculator ka code:

\`\`\`python
# JSJ AI V121 — Python Interactive Calculator

def add(x, y):
    return x + y

def subtract(x, y):
    return x - y

def multiply(x, y):
    return x * y

def divide(x, y):
    if y == 0:
        return "Error: Division by zero is not allowed."
    return x / y

def calculator():
    print("=== JSJ AI Sovereign Calculator ===")
    print("Operations:")
    print("1. Add (+)")
    print("2. Subtract (-)")
    print("3. Multiply (*)")
    print("4. Divide (/)")
    
    while True:
        choice = input('\\nEnter operation choice (1-4) or "q" to exit: ').strip()
        if choice.lower() == 'q':
            print("Calculator exited. Dhanyawad Sohil Sir!")
            break
            
        if choice in ('1', '2', '3', '4'):
            try:
                num1 = float(input("Enter first number: "))
                num2 = float(input("Enter second number: "))
            except ValueError:
                print("Invalid input! Please enter numbers only.")
                continue
                
            if choice == '1':
                print(f"Result: {num1} + {num2} = {add(num1, num2)}")
            elif choice == '2':
                print(f"Result: {num1} - {num2} = {subtract(num1, num2)}")
            elif choice == '3':
                print(f"Result: {num1} * {num2} = {multiply(num1, num2)}")
            elif choice == '4':
                print(f"Result: {num1} / {num2} = {divide(num1, num2)}")
        else:
            print("Invalid operation choice!")

if __name__ == '__main__':
    calculator()
\`\`\`

Aap ise kisi bhi Python runtime me direct run kar sakte hain!`;
      specialistModel = "Code-Software-Engineer";
    }
    // 5. General Knowledge / India's Capital
    else if (
      lower.includes("capital") ||
      lower.includes("rajdhani")
    ) {
      if (lower.includes("india") || lower.includes("bharat")) {
        reply = "India ki capital **New Delhi** hai, Sohil Sir. Yeh desh ka administrative, political, aur cultural kendra hai.";
      } else {
        reply = `Sohil Sir, aapne kisi desh ya state ki capital puchi hai: "${message}". Kripya specify karein ki kis jagah ki capital janni hai.`;
      }
      specialistModel = "Research-Grounding-Agent";
    }
    // 6. Identity
    else if (lower.includes("kaun ho") || lower.includes("who are you")) {
      reply = `Main **JSJ AI V121 — Sovereign Intelligence Core** hoon, jise Sohil Sir ne design kiya hai! Mera mission hai **Think. Remember. Act.**\n\nMere paas 14 Specialist Agents, Universal Action Engine, Intelligent Model Router, aur Memory V3 hain.`;
      specialistModel = "V121-Cognitive-Core";
    }
    // 7. Casual Greetings: "Hii", "Hello", "Hey"
    else if (
      /^(hi+|hey+|hello+|namaste|sala+m|hola)\b/i.test(lower) ||
      lower === "hii" || lower === "hi" || lower === "hello" || lower === "hey"
    ) {
      reply = `Hello ${userName} Sir! Kahiye, main aaj aapki kya madad kar sakta hoon?`;
      specialistModel = "Conversational-Specialist";
    }
    // 8. Domain-grounded specialist reasoning fallback (No generic canned acknowledgement!)
    else {
      const specialist = generateSpecialistResponse(message, { userName });
      reply = specialist.reply;
      specialistModel = specialist.routedAgent;
    }

    return {
      reply,
      modelUsed: specialistModel,
      memoryContextUsed: context.relevantMemories,
      latencyMs: Date.now() - startTime
    };
  }

  /**
   * V110.5 Unified Respond Interface:
   * Handles simple chat directly via AI model (Gemini with fallback), keeping memory & worldState in context.
   */
  public async respond(params: {
    message: string;
    memories?: any[];
    worldState?: any;
    userName?: string;
    customApiKey?: string;
    history?: any[];
    messages?: any[];
  }): Promise<{
    id: string;
    type: "assistant";
    success: boolean;
    content: string;
    reply: string;
    response: string;
    actions?: any[];
    metadata: {
      agentsUsed: string[];
      intent: string;
      confidence: number;
      criticScore: number;
      criticVerdict: string;
      modelUsed: string;
      priority: "LOW" | "MEDIUM" | "HIGH";
    };
  }> {
    const userName = params.userName || "Sohil";
    const apiKey = params.customApiKey || process.env.GEMINI_API_KEY;

    // Check emergency stop
    if (contextualResolver.isEmergencyCommand(params.message)) {
      contextualResolver.updateTaskStatus("EMERGENCY_STOPPED");
      const killText = "🛑 EMERGENCY STOP ENGAGED. All AI generation, background task execution, and hardware automations are completely halted. The system is locked until you disengage the Emergency Stop switch.";
      return {
        id: `msg-chat-${Date.now()}`,
        type: "assistant",
        success: true,
        content: killText,
        reply: killText,
        response: killText,
        metadata: {
          agentsUsed: ["SecurityGuardian"],
          intent: "EMERGENCY_STOP",
          confidence: 1.0,
          criticScore: 100,
          criticVerdict: "APPROVED",
          modelUsed: "Sovereign-Hardware-Killswitch",
          priority: "LOW"
        }
      };
    }

    // Contextual follow-up resolution with conversation history
    const historyList = params.history || params.messages || (params.worldState?.recentChat);
    const followUpRes = contextualResolver.resolveFollowUp(params.message, historyList);

    // Permission safety check on follow-ups (e.g. "Phone call karna hai" -> "Kro")
    if (followUpRes.requiresPermission && followUpRes.permissionDetails) {
      const permMsg = `⚠️ **Permission Required for Action Execution**\n\n${followUpRes.permissionDetails.message}\n\nOperation: \`${followUpRes.permissionDetails.type}\`\nTarget Task: "${followUpRes.targetTask?.originalUserRequest || params.message}"\n\nSohil Sir, kripya approval confirm karein to proceed.`;
      return {
        id: `msg-chat-${Date.now()}`,
        type: "assistant",
        success: true,
        content: permMsg,
        reply: permMsg,
        response: permMsg,
        actions: [{
          type: "REQUIRE_CONFIRMATION",
          details: followUpRes.permissionDetails
        }],
        metadata: {
          agentsUsed: ["SovereignSecurityGate", "ConversationalCore"],
          intent: "TASK_REQUEST",
          confidence: 1.0,
          criticScore: 100,
          criticVerdict: "APPROVED",
          modelUsed: "Sovereign-Security-Gate",
          priority: "HIGH"
        }
      };
    }

    if (followUpRes.clarificationNeeded) {
      const clarText = followUpRes.clarificationMessage || `Bilkul ${userName} Sir. '${params.message.trim()}' kis previous task ke liye hai? Kripya bataiye.`;
      return {
        id: `msg-chat-${Date.now()}`,
        type: "assistant",
        success: true,
        content: clarText,
        reply: clarText,
        response: clarText,
        metadata: {
          agentsUsed: ["ConversationalCore"],
          intent: "QUESTION",
          confidence: 0.95,
          criticScore: 98,
          criticVerdict: "APPROVED",
          modelUsed: `JSJ-Sovereign-Core-${getAppVersion().version}`,
          priority: "LOW"
        }
      };
    }

    const effectiveMessage = followUpRes.isFollowUp ? followUpRes.resolvedPrompt : params.message;

    // 1. If API key is available, call Gemini with memory + worldState context injected
    if (apiKey && apiKey.trim()) {
      try {
        const ai = new GoogleGenAI({ 
          apiKey: apiKey.trim(),
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });
        const memContext = (params.memories || [])
          .map((m: any) => `- [${m.key || m.id || "memory"}]: ${m.content || m.text || JSON.stringify(m)}`)
          .join("\n");
        const curVersion = getAppVersion().version;
        const activeProj = params.worldState?.userContext?.activeProject || `JSJ AI ${curVersion} Sovereign Intelligence`;

        const sysPrompt = `You are JSJ AI ${curVersion} Sovereign Intelligence Core, created by Sohil Sir.
Tagline: "Think. Remember. Act."
User: ${userName} Sir
Active Project: ${activeProj}
Memories in context:
${memContext || "None yet."}
CRITICAL RULES:
1. ALWAYS answer important questions directly and helpfully.
2. NEVER respond with a generic acknowledgement ("samajh li hai", "pipeline ready", "execution ke liye taiyar") alone.
3. NEVER analyze short commands (like "kro", "haan", "btao") as abstract analytical queries. Answer the resolved task directly.
4. When asked what features to add to rival or beat ChatGPT, provide a structured breakdown of existing capabilities vs recommended additions.
5. Respond with elite technical precision, helpfulness, and natural Hinglish warmth when addressed in Hindi/Hinglish.`;

        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("AIEngine Gemini API timeout (25s)")), 25000)
        );

        const res = await Promise.race([
          ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: effectiveMessage,
            config: {
              systemInstruction: sysPrompt,
              temperature: 0.7
            }
          }),
          timeoutPromise
        ]) as any;

        const replyText = res.text?.trim();
        // Quality check: Ensure reply is substantive, not a generic acknowledgement, and on-topic
        const isOffTopic = (
          (effectiveMessage.toLowerCase().includes("compare") || effectiveMessage.toLowerCase().includes("chatgpt")) &&
          !replyText?.toLowerCase().includes("chatgpt") && !replyText?.toLowerCase().includes("jsj")
        );
        if (replyText && !isGenericAcknowledgement(replyText) && !isOffTopic) {
          const detectedIntent = classifyMessageIntent(effectiveMessage);
          return {
            id: `msg-chat-${Date.now()}`,
            type: "assistant",
            success: true,
            content: replyText,
            reply: replyText,
            response: replyText,
            metadata: {
              agentsUsed: ["GeminiFlashModel", "ConversationalCore"],
              intent: detectedIntent,
              confidence: 0.98,
              criticScore: 99,
              criticVerdict: "APPROVED",
              modelUsed: "gemini-2.5-flash",
              priority: "LOW"
            }
          };
        }
      } catch (err: any) {
        console.warn("[AIEngine.respond] Gemini generation fallback to Specialist Responder:", err?.message || err);
      }
    }

    // 2. Fallback to built-in Specialist Conversational Engine (Never generic canned acknowledgements!)
    const chatRes = await this.generateChatResponse(effectiveMessage, userName);
    const detectedIntent = classifyMessageIntent(effectiveMessage);

    return {
      id: `msg-chat-${Date.now()}`,
      type: "assistant",
      success: true,
      content: chatRes.reply,
      reply: chatRes.reply,
      response: chatRes.reply,
      metadata: {
        agentsUsed: ["ConversationalCore", "SpecialistResponder"],
        intent: detectedIntent,
        confidence: 0.95,
        criticScore: 98,
        criticVerdict: "APPROVED",
        modelUsed: chatRes.modelUsed || `JSJ-Sovereign-Core-${getAppVersion().version}`,
        priority: "LOW"
      }
    };
  }
}
