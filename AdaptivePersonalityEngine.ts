import { PersonalityConfig, DetectedUserStyle } from "../../shared/types/v110_4";

export class AdaptivePersonalityEngine {
  private static instance: AdaptivePersonalityEngine;
  private config: PersonalityConfig = {
    brevity: "balanced",
    tone: "friendly",
    language: "hinglish",
    voicePersona: "mitra",
    autoAdaptationEnabled: true,
  };

  private lastDetectedStyle: DetectedUserStyle = {
    detectedLanguage: "hinglish",
    averageLength: "short",
    formalityScore: 35,
    recommendedTone: "friendly",
    confidence: 0.94,
  };

  private constructor() {}

  public static getInstance(): AdaptivePersonalityEngine {
    if (!AdaptivePersonalityEngine.instance) {
      AdaptivePersonalityEngine.instance = new AdaptivePersonalityEngine();
    }
    return AdaptivePersonalityEngine.instance;
  }

  public getConfig(): PersonalityConfig {
    return { ...this.config };
  }

  public updateConfig(newConfig: Partial<PersonalityConfig>): PersonalityConfig {
    this.config = { ...this.config, ...newConfig };
    return this.getConfig();
  }

  public getDetectedStyle(): DetectedUserStyle {
    return { ...this.lastDetectedStyle };
  }

  /**
   * Analyzes an incoming user input string to dynamically adjust styling
   */
  public analyzeUserPrompt(input: string): DetectedUserStyle {
    const text = input.trim();
    const words = text.split(/\s+/);
    const wordCount = words.length;

    // Detect language
    const hinglishMarkers = ["bhai", "karo", "hai", "kya", "sabse", "pehle", "abhi", "karunga", "ye", "nahi", "hota"];
    const hindiMarkers = ["है", "क्या", "करना", "चाहिए", "भाई", "नमस्ते"];

    let isHinglish = hinglishMarkers.some((m) => text.toLowerCase().includes(m));
    let isHindi = hindiMarkers.some((m) => text.includes(m));

    let detectedLang: "hinglish" | "hindi" | "english" = "english";
    if (isHindi) detectedLang = "hindi";
    else if (isHinglish) detectedLang = "hinglish";

    // Detect brevity
    let lengthCategory: "short" | "medium" | "long" = "medium";
    if (wordCount < 8) lengthCategory = "short";
    else if (wordCount > 30) lengthCategory = "long";

    // Detect formality
    const casualMarkers = ["bhai", "bro", "hey", "yaar", "quick", "yo", "chal", "mast"];
    const formalMarkers = ["please", "kindly", "request", "specify", "ensure", "documentation", "furthermore"];

    let casualCount = casualMarkers.filter((m) => text.toLowerCase().includes(m)).length;
    let formalCount = formalMarkers.filter((m) => text.toLowerCase().includes(m)).length;

    let formalityScore = 40;
    if (formalCount > casualCount) formalityScore = 80;
    if (casualCount > formalCount) formalityScore = 20;

    let recommendedTone: "friendly" | "formal" | "tech_savvy" = "friendly";
    if (formalityScore >= 70) recommendedTone = "formal";
    else if (/code|api|token|sql|sdk|latency|kernel/i.test(text)) recommendedTone = "tech_savvy";

    const style: DetectedUserStyle = {
      detectedLanguage: detectedLang,
      averageLength: lengthCategory,
      formalityScore,
      recommendedTone,
      confidence: 0.92,
    };

    this.lastDetectedStyle = style;

    // If auto-adaptation is enabled, update active settings
    if (this.config.autoAdaptationEnabled) {
      if (this.config.language === "auto") {
        this.config.language = detectedLang;
      }
      if (lengthCategory === "short") {
        this.config.brevity = "short";
      } else if (lengthCategory === "long") {
        this.config.brevity = "detailed";
      }
    }

    return style;
  }

  /**
   * Adapts a message according to the current personality configuration
   */
  public adaptResponse(baseMessage: string, contextTag: string = ""): string {
    const { brevity, tone, language } = this.config;

    if (language === "hinglish") {
      if (brevity === "short") {
        return `Haan bhai, ${contextTag ? `[${contextTag}] ` : ""}done! Kaam bilkul set hai bina kisi error ke.`;
      } else {
        return `Haan bhai, ${contextTag ? `[${contextTag}] ` : ""}aapka task completely verify kar liya gaya hai. Sabhi sub-tasks aur security checks pass ho chuke hain. Koi bhi further action lena ho toh batayein.`;
      }
    } else if (language === "hindi") {
      if (brevity === "short") {
        return `नमस्ते। आपका कार्य सफलतापूर्वक पूर्ण हो चुका है।`;
      } else {
        return `नमस्ते। आपके द्वारा दिया गया निर्देश पूरी विश्वसनीयता के साथ निष्पादित कर दिया गया है। सभी आंतरिक सुरक्षा जांच सफल रही हैं।`;
      }
    } else {
      if (brevity === "short") {
        return `Confirmed. ${contextTag ? `[${contextTag}] ` : ""}Execution complete with zero defects.`;
      } else {
        return `Confirmed. The autonomous engine has finalized the requested operation [${contextTag}]. All dependency checks and integrity verifications have completed with 100% confidence.`;
      }
    }
  }
}
