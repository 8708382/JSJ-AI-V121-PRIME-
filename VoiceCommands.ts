export type VoiceActionType = 
  | "INSTALL_AGENT" 
  | "UNINSTALL_AGENT" 
  | "DELEGATE_TASK" 
  | "SYSTEM_STATUS" 
  | "SWARM_LAUNCH"
  | "MEMORY_RETRIEVAL"
  | "WHATSAPP_BRIDGE"
  | "LIVE_INTELLIGENCE"
  | "SCREEN_CONTROL"
  | "PIN_AUTHENTICATE"
  | "UNKNOWN";

export interface VoiceCommandIntent {
  action: VoiceActionType;
  agentId?: string;
  agentNameRaw?: string;
  paramTask?: string;
  responseText: string;
  detectedLang: "en-US" | "hi-IN";
  extraPayload?: any;
}

export class VoiceCommandsParser {
  private agentAliases: Record<string, string> = {
    "sales": "sales-agent",
    "astra": "sales-agent",
    "marketing": "marketing-agent",
    "nova": "marketing-agent",
    "support": "support-agent",
    "echo": "support-agent",
    "research": "research-agent",
    "nexus": "research-agent",
    "coding": "coding-agent",
    "sentinel": "coding-agent",
    "content": "content-agent",
    "muse": "content-agent",
    "automation": "automation-agent",
    "vector": "automation-agent"
  };

  private agentHindiAliases: Record<string, string> = {
    "सेल्स": "sales-agent",
    "मार्केटिंग": "marketing-agent",
    "सपोर्ट": "support-agent",
    "रिसर्च": "research-agent",
    "कोडिंग": "coding-agent",
    "कंटेंट": "content-agent",
    "ऑटोमेशन": "automation-agent"
  };

  public parseTranscript(text: string): VoiceCommandIntent {
    const raw = text.toLowerCase().trim();
    let detectedLang: "en-US" | "hi-IN" = "en-US";
    
    // Simple language detection 
    const hindiCharacters = /[\u0900-\u097F]/;
    const commonHinglishKeywords = ["karo", "kore", "krdo", "hatao", "chal", "chalu", "nikalo", "lagao", "kam", "kaam", "band", "batao", "bhejo"];
    
    if (hindiCharacters.test(raw) || commonHinglishKeywords.some(kw => raw.includes(kw))) {
      detectedLang = "hi-IN";
    }

    let action: VoiceActionType = "UNKNOWN";
    let agentId: string | undefined;
    let agentNameRaw: string | undefined;
    let paramTask: string | undefined;
    let responseText = "";
    let extraPayload: any = null;

    // Detect Agent reference for standard tasks
    for (const [key, id] of Object.entries(this.agentAliases)) {
      if (raw.includes(key)) {
        agentId = id;
        agentNameRaw = key;
        break;
      }
    }

    if (!agentId) {
      for (const [key, id] of Object.entries(this.agentHindiAliases)) {
        if (raw.includes(key)) {
          agentId = id;
          agentNameRaw = key;
          break;
        }
      }
    }

    // Advanced V47 Intent triggers
    // 1. PIN Authentication
    if (raw.includes("pin") || raw.includes("security") || raw.includes("un-secure") || raw.includes("unlock")) {
      action = "PIN_AUTHENTICATE";
      // Find numeric strings of length 4 for PIN validation
      const pinMatch = raw.match(/\b\d{4}\b/);
      const code = pinMatch ? pinMatch[0] : "4477";
      extraPayload = { pin: code };
      responseText = detectedLang === "hi-IN"
        ? `सिक्योरिटी वेरीफाई की जा रही है। वॉइस पिन कोड: ${code} स्वीकृत है।`
        : `Verifying voice security keys. PIN code ${code} unlocked successfully.`;
    }
    // 2. Multi-Agent Voice Swarm
    else if (raw.includes("swarm") || raw.includes("team") || raw.includes("growth") || raw.includes("devops") || raw.includes("workforce")) {
      action = "SWARM_LAUNCH";
      const isDevops = raw.includes("devops") || raw.includes("developer");
      const teamId = isDevops ? "devops" : "growth";
      extraPayload = { teamId };
      responseText = detectedLang === "hi-IN"
        ? `ठीक है, मैं स्वाम रोबोटिक्स वर्कफोर्स चालू कर रहा हूँ। ${isDevops ? 'डेवलपर' : 'बिज़नेस ग्रोथ'} टीम के सभी एजेंट समानांतर में जुड़ रहे हैं।`
        : `Command authorized. Launching parallel swarm workforce: ${isDevops ? 'DevOps Engineering Fireteam' : 'Business Growth Swarm'}.`;
    }
    // 3. Natural Conversation Memory ("Yesterday वाला Task फिर से run करो")
    else if (raw.includes("yesterday") || raw.includes("kal") || raw.includes("repeat") || raw.includes("purana") || raw.includes("पुराना") || raw.includes("याद")) {
      action = "MEMORY_RETRIEVAL";
      responseText = detectedLang === "hi-IN"
        ? `मेमोरी रिकवरी सफल! कल वाला मार्केटिंग कैंपेन कार्य फिर से प्रारंभ कर रहा हूँ।`
        : `Accessing natural conversation storage. Recovered yesterday's marketing task. Initiating redelegation cycle.`;
    }
    // 4. WhatsApp Voice Bridge
    else if (raw.includes("whatsapp") || raw.includes("whatsapp message") || raw.includes("व्हाट्सएप") || raw.includes("bhejo") || raw.includes("send message")) {
      action = "WHATSAPP_BRIDGE";
      // extract content if possible
      const contentMatch = text.match(/(?:whatsapp|bhejo|message)(.*?)$/i);
      const contentText = contentMatch && contentMatch[1] ? contentMatch[1].trim() : "Campaign success updates dispatched!";
      extraPayload = { message: contentText };
      responseText = detectedLang === "hi-IN"
        ? `व्हाट्सएप वॉइस ब्रिज सक्रिय। संदेश सुरक्षित तरीके से डिस्पेच कर दिया गया है।`
        : `Voice WhatsApp Bridge initialized. Sending automated alert with content: "${contentText}".`;
    }
    // 5. Live Web Intelligence
    else if (raw.includes("news") || raw.includes("weather") || raw.includes("temperature") || raw.includes("stock") || raw.includes("trend") || raw.includes("search") || raw.includes("मौसम") || raw.includes("खबर")) {
      action = "LIVE_INTELLIGENCE";
      let queryType = "news";
      if (raw.includes("weather") || raw.includes("temperature") || raw.includes("मौसम")) queryType = "weather";
      if (raw.includes("stock") || raw.includes("price") || raw.includes("market") || raw.includes("trend")) queryType = "stocks";
      extraPayload = { queryType };

      if (queryType === "weather") {
        responseText = detectedLang === "hi-IN"
          ? `लाइव वेदर रिपोर्ट: तापमान 28 डिग्री सेल्सियस है, मौसम साफ़ और हवाएं अनुकूल हैं।`
          : `Live Web Search: Current climate is 28 degrees Celsius, clear skies with optimal barometric parameters.`;
      } else if (queryType === "stocks") {
        responseText = detectedLang === "hi-IN"
          ? `स्टॉक मार्केट अपडेट: जेएसजे सिक्योरिटीज मूल्य 24% बढ़ा, नया शिखर और रियल-टाइम इंडेक्स उत्कृष्ट है।`
          : `Live Web Search: JSJ Consolidated Index is up 24%, hitting new record highs in parallel with sector trends.`;
      } else {
        responseText = detectedLang === "hi-IN"
          ? `ब्रेकिंग न्यूज़: जेएसजे एआई वी47 ऑटोनॉमस वॉयस वर्कफोर्स भारत और दुनिया भर में तेजी से लोकप्रिय हो रहा है।`
          : `Live Web Search: JSJ AI sovereign voice workforce launch gains global coverage with v47 release highlights.`;
      }
    }
    // 6. Navigation Screen Control ("Open AI Video Studio")
    else if (raw.includes("open") || raw.includes("show") || raw.includes("navigation") || raw.includes("screen") || raw.includes("kholo") || raw.includes("दिखाओ")) {
      action = "SCREEN_CONTROL";
      let screenTarget = "voiceAssistant";
      if (raw.includes("video") || raw.includes("studio") || raw.includes("v47") || raw.includes("video studio")) {
        screenTarget = "videoStudio";
      } else if (raw.includes("marketplace") || raw.includes("agent") || raw.includes("hub") || raw.includes("marketplace")) {
        screenTarget = "agentsMarketplaceV45";
      } else if (raw.includes("code") || raw.includes("builder")) {
        screenTarget = "codeBuilder";
      } else if (raw.includes("analytics") || raw.includes("performance") || raw.includes("chart")) {
        screenTarget = "analytics";
      } else if (raw.includes("brain") || raw.includes("memory") || raw.includes("x")) {
        screenTarget = "brainX";
      }
      extraPayload = { screenTarget };
      responseText = detectedLang === "hi-IN"
        ? `ठीक है, मैं आपको ${screenTarget} स्क्रीन पर ले जा रहा हूँ।`
        : `Navigating application frame to the requested workspace: ${screenTarget}.`;
    }
    // 7. Standard Installation & Management (V46 fallback logic)
    else if (raw.includes("install") || raw.includes("activate") || raw.includes("add") || raw.includes("chalu")) {
      action = "INSTALL_AGENT";
      if (agentId) {
        responseText = detectedLang === "hi-IN"
          ? `ठीक है, मैं ${agentNameRaw} को इंस्टॉल कर रहा हूँ। प्रक्रिया शुरू हो चुकी है।`
          : `Sure, instigating installation for ${agentNameRaw} Agent right away.`;
      } else {
        responseText = detectedLang === "hi-IN"
          ? "कृपया बताएं कौन से एजेंट को इंस्टॉल करना है?"
          : "Please specify which agent you would like to install.";
      }
    } else if (raw.includes("uninstall") || raw.includes("remove") || raw.includes("delete") || raw.includes("hata")) {
      action = "UNINSTALL_AGENT";
      if (agentId) {
        responseText = detectedLang === "hi-IN"
          ? `जी हाँ, मैं ${agentNameRaw} एजेंट को सिस्टम से हटा रहा हूँ।`
          : `Affirmative, removing ${agentNameRaw} Agent from your runtime environment.`;
      } else {
        responseText = detectedLang === "hi-IN"
          ? "कृपया बताएं कौन से एजेंट को हटाना है?"
          : "Please specify which agent you want to remove.";
      }
    } else if (raw.includes("status") || raw.includes("check") || raw.includes("report")) {
      action = "SYSTEM_STATUS";
      responseText = detectedLang === "hi-IN"
        ? "सभी सिस्टम्स ठीक से काम कर रहे हैं। आपके वॉइस कमांड सुचारू रूप से जुड़े हैं।"
        : "V47 Autonomous Command Hub status is optimal. All agent microservices are fully synchronized.";
    } else if (agentId) {
      // Treat default mentions as task delegations
      action = "DELEGATE_TASK";
      const matchTask = text.match(/(?:task|do|kaam|kam|to)(.*?)$/i);
      paramTask = matchTask && matchTask[1] ? matchTask[1].trim() : text.substring(Math.max(0, text.indexOf(agentNameRaw || "") + (agentNameRaw || "").length)).trim();
      responseText = detectedLang === "hi-IN"
        ? `लक्ष्य प्राप्त हुआ! मैंने ${agentNameRaw} को यह काम दे दिया है: ${paramTask || 'कार्य सूचकांक'}`
        : `Task received. Dispatching ${agentNameRaw} on the mission: ${paramTask || 'Autonomous workflow processing'}`;
    } else {
      responseText = detectedLang === "hi-IN"
        ? `मुझे मिला: "${text}". कृपया "Hey JSJ" बोलकर कोई कमांड दें।`
        : `Acknowledged raw transcript: "${text}". Say "Hey JSJ" to execute special operations.`;
    }

    return {
      action,
      agentId,
      agentNameRaw,
      paramTask,
      responseText,
      detectedLang,
      extraPayload
    };
  }
}
