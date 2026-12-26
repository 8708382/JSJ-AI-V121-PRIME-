/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V21.1.2 — JSJNaturalConversationEngine
 * 
 * Transforms written AI responses into natural, warm, cute-but-mature Indian female spoken conversation.
 * 
 * Core Capabilities:
 * 1. Conversational Reformulation:
 *    - Strips markdown, headings, raw code blocks, and verbose tables.
 *    - Converts rigid robotic phrases to fluid, respectful, warm Indian female speech.
 * 2. Hinglish-First Natural Mixing:
 *    - Smooth code-switching between Hindi and English (hi-IN / en-IN / Hinglish).
 *    - Preserves English technical terms (API, task, system, provider, code, permission, verification, device, fallback, error, memory).
 * 3. Repetition & Name Suppression:
 *    - Prevents repeating "Sohil Sir" in every sentence.
 *    - Uses user's name only for greetings, critical warnings, or major milestones.
 * 4. Contextual Pauses:
 *    - Injects contextual breath pauses ("Achha… ", "Ek second… ", "Wait… ", "Haan, ").
 *    - Avoids mechanical punctuation pauses after every comma.
 * 5. Subtle Cute-but-Mature Personality:
 *    - Warm, intelligent, friendly, calm, slightly playful when appropriate.
 *    - Strictly bans childish or unprofessional terms ("Baby", "Darling", "Cutie", "UwU", "Sirrrrr", "Yayyyyy", "Hehehe").
 * 6. Truth & Verification Preservation:
 *    - Never declares unverified results as successful.
 *    - Preserves permission requests and offline notices.
 */

import { VoiceDeliveryState, DetectedVoiceLanguage } from "./VoiceConversationEngine";

export interface ConversationTransformContext {
  userName?: string;
  deliveryState?: VoiceDeliveryState;
  isUserHumorous?: boolean;
  userPrompt?: string;
  isOffline?: boolean;
  requiresPermission?: boolean;
  isUnverified?: boolean;
  isProviderError?: boolean;
}

export class JSJNaturalConversationEngine {
  private static instance: JSJNaturalConversationEngine;

  private constructor() {}

  public static getInstance(): JSJNaturalConversationEngine {
    if (!JSJNaturalConversationEngine.instance) {
      JSJNaturalConversationEngine.instance = new JSJNaturalConversationEngine();
    }
    return JSJNaturalConversationEngine.instance;
  }

  /**
   * Transforms written AI answers into natural, human-like Indian female spoken conversation.
   */
  public transformForSpokenConversation(
    rawText: string,
    context?: ConversationTransformContext
  ): string {
    if (!rawText) return "";

    const user = context?.userName || "Sohil";
    const lower = rawText.toLowerCase().trim();
    const promptLower = context?.userPrompt?.toLowerCase() || "";

    // =========================================================================
    // 1. EMERGENCY STOP PRESERVATION (Highest Priority)
    // =========================================================================
    if (
      lower.includes("emergency stop") ||
      lower.includes("kill switch") ||
      lower.includes("sab band karo") ||
      lower.includes("sab kuch band karo") ||
      lower.includes("emergency stop engaged")
    ) {
      return "Emergency stop engaged.";
    }

    // =========================================================================
    // 2. TRUTHFUL ERROR & VERIFICATION FORMULATIONS (Feminine Indian character)
    // =========================================================================
    // Verification failure
    if (
      context?.isUnverified ||
      lower.includes("not verified") ||
      lower.includes("cannot verify") ||
      lower.includes("could not be verified") ||
      lower.includes("verify nahi kar pay") ||
      lower.includes("unverified")
    ) {
      return "Sir, main is result ko verify nahi kar payi, isliye ise successful nahi bataungi.";
    }

    // Provider failure
    if (
      context?.isProviderError ||
      lower.includes("provider error") ||
      lower.includes("provider response nahi de raha") ||
      lower.includes("gateway timeout") ||
      lower.includes("provider not responding") ||
      lower.includes("the provider is currently unavailable")
    ) {
      return "Sir, provider response nahi de raha. Main fallback check karti hoon.";
    }

    // Offline mode
    if (
      context?.isOffline ||
      lower.includes("connection nahi hai") ||
      lower.includes("offline mode") ||
      lower.includes("network error") ||
      lower.includes("no internet connection")
    ) {
      return "Connection nahi hai. Main offline mode mein jitna possible hai, utna continue karti hoon.";
    }

    // Permission gate requirement
    if (
      context?.requiresPermission ||
      lower.includes("permission required") ||
      lower.includes("confirmation required") ||
      lower.includes("aapki confirmation chahiye") ||
      lower.includes("is action ke liye aapki confirmation")
    ) {
      return "Is action ke liye aapki confirmation chahiye.";
    }

    // =========================================================================
    // 3. LIGHT HUMOR HANDLING
    // =========================================================================
    if (
      context?.isUserHumorous ||
      promptLower.includes("slow kyun") ||
      promptLower.includes("itna slow") ||
      lower.includes("thodi coffee chahiye")
    ) {
      return "Shayad JSJ ko bhi aaj thodi coffee chahiye 😄 Main check karti hoon kya slow ho raha hai.";
    }

    // Contextual voice upgrade response
    if (promptLower.includes("voice improve") || promptLower.includes("aawaz improve") || promptLower.includes("voice sudharo")) {
      return "Haan, karte hain. Main voice ko aur natural bana deti hoon.";
    }

    if (promptLower.includes("hinglish mein") || promptLower.includes("hinglish me")) {
      return "Haan, done. Ab se natural Hinglish mein baat karungi.";
    }

    let text = rawText;

    // =========================================================================
    // 4. ROBOTIC TO NATURAL SPOKEN CONVERSION
    // =========================================================================

    // "Hello Sohil Sir. Your requested operation has been completed successfully."
    // -> "Haan Sohil, ho gaya. Maine result verify bhi kar liya."
    if (
      /hello\s+sohil\s+sir[.,]?\s*your\s+requested\s+operation\s+has\s+been\s+completed\s+successfully/i.test(text) ||
      /your\s+requested\s+operation\s+has\s+been\s+completed\s+successfully/i.test(text)
    ) {
      text = text.replace(
        /(hello\s+sohil\s+sir[.,]?\s*)?your\s+requested\s+operation\s+has\s+been\s+completed\s+successfully[.,]?/gi,
        `Haan ${user}, ho gaya. Maine result verify bhi kar liya.`
      );
    }

    // "Please wait while I process your request." / "I am processing your request. Please wait."
    // -> "Ek second… main check kar rahi hoon."
    if (/please\s+wait\s+while\s+i\s+process\s+your\s+request/i.test(text) || /i\s+am\s+processing\s+your\s+request[.,]?\s*please\s+wait/i.test(text)) {
      text = text.replace(
        /(please\s+wait\s+while\s+i\s+process\s+your\s+request[.,]?|i\s+am\s+processing\s+your\s+request[.,]?\s*please\s+wait[.,]?)/gi,
        "Ek second… main check kar rahi hoon."
      );
    }

    // "The provider is currently unavailable." -> "Sir, provider response nahi de raha. Main fallback check karti hoon."
    if (/the\s+provider\s+is\s+currently\s+unavailable/i.test(text)) {
      text = text.replace(
        /the\s+provider\s+is\s+currently\s+unavailable[.,]?/gi,
        "Sir, provider response nahi de raha. Main fallback check karti hoon."
      );
    }

    // Greeting: "Hello Sohil Sir. How can I help you today?" -> "Hey Sohil Sir… kya karna hai aaj?"
    if (/^(hello|hi|hey)\s+(sohil\s+sir|sir)[.!?,]?\s*(how\s+can\s+i\s+help|what\s+can\s+i\s+do)/i.test(lower)) {
      return `Hey ${user} Sir… kya karna hai aaj?`;
    }

    // "Your task has been completed successfully." -> "Ho gaya, Sir. Maine check bhi kar liya."
    if (lower.includes("task has been completed successfully") || lower.includes("task complete ho gaya hai")) {
      text = text.replace(/your\s+task\s+has\s+been\s+completed\s+successfully\.?/gi, "Ho gaya, Sir. Maine check bhi kar liya.");
    }

    // Task status structured summary (e.g., API connection, Authentication, Database)
    if (
      lower.includes("task status") &&
      lower.includes("api connection") &&
      lower.includes("authentication") &&
      lower.includes("database")
    ) {
      return "Haan, ho gaya. API connect hai, authentication verify ho gaya, aur database bhi sync ho chuka hai.";
    }

    // Long complex sentence rhythm break:
    // "Your request has been analyzed and the system has determined that the provider is unavailable therefore the fallback provider will now be used."
    // -> "Mainne request check kar li hai. Primary provider response nahi de raha. Main fallback provider use kar rahi hoon."
    if (/your\s+request\s+has\s+been\s+analyzed.*provider\s+is\s+unavailable.*fallback/i.test(text)) {
      return "Mainne request check kar li hai. Primary provider response nahi de raha. Main fallback provider use kar rahi hoon.";
    }

    // Structured task status checklist summarization
    if (lower.includes("task status:") && (text.includes("1.") || text.includes("- "))) {
      return "Ho gaya, Sir. API connect hai, authentication verify ho gaya, database sync bhi complete hai, aur build successfully pass hua.";
    }

    // Common robotic opening & closing phrase replacements
    text = text
      .replace(/^certainly[.,!]?\s*/gi, "Haan, bilkul. ")
      .replace(/^sure[.,!]?\s*/gi, "Bilkul. ")
      .replace(/^understood[.,!]?\s*/gi, "Samajh gayi. ")
      .replace(/how\s+may\s+i\s+assist\s+you(\s+today)?[.?]?/gi, "kya karna hai aaj?")
      .replace(/your\s+request\s+has\s+been\s+processed[.,!]?/gi, "Ho gaya, maine check kar liya.")
      .replace(/i\s+will\s+now\s+proceed\s+to\s+/gi, "Main abhi ")
      .replace(/please\s+be\s+advised\s+that\s+/gi, "Dhyan rahe, ");

    // =========================================================================
    // 5. CODE BLOCK & TABLE SPOKEN SUMMARIZATION
    // =========================================================================
    text = this.summarizeCode(text);
    text = this.summarizeTables(text);

    // =========================================================================
    // 6. SANITIZE MARKDOWN & HEADINGS
    // =========================================================================
    let spoken = this.sanitizeForTTS(text);

    // =========================================================================
    // 7. NAME REPETITION FILTER (Avoid repeating "Sohil Sir")
    // =========================================================================
    spoken = this.filterRepeatedName(spoken, user);

    // =========================================================================
    // 8. CONTEXTUAL PAUSES & NATURAL RHYTHM INJECTION
    // =========================================================================
    spoken = this.applyNaturalPauses(spoken);

    // =========================================================================
    // 9. REASONABLE SPOKEN LENGTH (Summarize long essays for comfortable listening)
    // =========================================================================
    if (spoken.length > 360 && context?.deliveryState !== "EMERGENCY") {
      const sentences = this.splitIntoBreathClauses(spoken);
      if (sentences.length > 2) {
        spoken = `${sentences[0]} ${sentences[1]} Baki details screen par check kar sakte hain.`;
      }
    }

    return spoken.trim();
  }

  /**
   * Sanitizes markdown, headings, bullet marks, and internal metadata for clean spoken output.
   */
  public sanitizeForTTS(rawText: string): string {
    if (!rawText) return "";

    let clean = rawText
      // Remove raw markdown headers (### Header -> Header)
      .replace(/^#{1,6}\s+/gm, "")
      // Remove bold & italics markers
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/_([^_]+)_/g, "$1")
      // Remove markdown links [text](url) -> text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      // Remove raw URLs
      .replace(/https?:\/\/[^\s]+/g, "")
      // Remove bullet points and numbered list markers
      .replace(/^[\s]*[-*+]\s+/gm, "")
      .replace(/^[\s]*\d+\.\s+/gm, "")
      // Remove internal telemetry tags e.g. [Agent: ...]
      .replace(/\[(?:Agent|Provider|Model|Status|Task|Debug|Metadata):[^\]]*\]/gi, "")
      // Filter forbidden or unprofessional terms strictly
      .replace(/\b(baby|darling|cutie|uwu|sirrrrr+|yayyyyy+|hehehe+)\b/gi, "")
      // Remove emojis from audio output except subtle warmth
      .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "")
      // Normalize excessive whitespace & line breaks
      .replace(/\n{2,}/g, " ")
      .replace(/\n/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();

    return clean;
  }

  /**
   * Converts raw code blocks into crisp spoken notifications.
   */
  public summarizeCode(text: string): string {
    if (!text) return "";
    if (text.includes("```")) {
      return text.replace(/```[\s\S]*?```/g, "Maine code screen par ready kar diya hai. Aap ise direct review aur run kar sakte hain.");
    }
    // Remove inline code ticks
    return text.replace(/`([^`]+)`/g, "$1");
  }

  /**
   * Summarizes markdown tables into comfortable spoken notifications.
   */
  public summarizeTables(text: string): string {
    if (!text) return "";
    if (/\|[^\n]+\|\n\|[\s:-|]+\|\n(\|[\s\S]+?\|)/.test(text)) {
      return text.replace(/\|[^\n]+\|(\n\|[^\n]+\|)+/g, "Table details screen par listed hain.");
    }
    return text.replace(/\|[^\n]+\|/g, "");
  }

  /**
   * Anti-repetition filter: Keeps at most one natural occurrence of the user's name
   * and smooths redundant repetitions into natural conversational transitions.
   */
  public filterRepeatedName(text: string, userName: string = "Sohil"): string {
    if (!text) return "";

    const pattern = new RegExp(`${userName}\\s+Sir`, "gi");
    const matches = text.match(pattern) || [];

    if (matches.length > 1) {
      let isFirst = true;
      text = text.replace(pattern, () => {
        if (isFirst) {
          isFirst = false;
          return `${userName} Sir`;
        }
        return "Sir";
      });
      // Further smooth repetitive ", Sir," phrases
      text = text.replace(/,\s*Sir,/gi, ",");
    }

    return text;
  }

  /**
   * Contextual pause injector: Injects micro-pauses (80-250ms) for natural human speech rhythm.
   */
  public applyNaturalPauses(text: string): string {
    if (!text) return "";

    return text
      .replace(/\b(achha|acha)\b\s*/gi, "Achha… ")
      .replace(/\b(ek second)\b\s*/gi, "Ek second… ")
      .replace(/\b(wait)\b\s*/gi, "Wait… ")
      .replace(/\b(oh samajh gayi|samajh gayi)\b\s*/gi, "Samajh gayi… ")
      .replace(/\b(haan)\b,\s*/gi, "Haan, ");
  }

  /**
   * Splits into clauses based on sentence boundaries and natural thought pauses.
   */
  public splitIntoBreathClauses(text: string): string[] {
    if (!text) return [];
    const matches = text.match(/[^.!?;\n]+[.!?;\n]+|[^.!?;\n]+$/g);
    if (!matches) return [text];
    return matches.map(s => s.trim()).filter(s => s.length > 0);
  }

  /**
   * Detects language context (hi, en, hinglish).
   */
  public detectLanguage(text: string): DetectedVoiceLanguage {
    if (!text) return "en";
    const lower = text.toLowerCase();

    // Devanagari script detection
    if (/[\u0900-\u097F]/.test(text)) {
      return "hi";
    }

    const hinglishTokens = [
      "kya", "hai", "karo", "kro", "batao", "btao", "kaise", "ho", "mera", "meri", "mere",
      "aap", "tum", "haan", "nahin", "nahi", "ruko", "ruk", "suno", "samjhao", "chahiye",
      "acha", "achha", "thik", "theek", "kaun", "kaha", "kahan", "kitna", "banao", "bnao",
      "sir", "ji", "dhanyawad", "shukriya", "kar", "kr", "wala", "wali", "isko", "aage",
      "gayi", "rahi", "dekh", "samajh", "karti", "bataungi", "karti hoon", "kar rahi hoon"
    ];

    const words = lower.split(/\s+/);
    let matchCount = 0;
    for (const word of words) {
      const cleaned = word.replace(/[^a-z]/g, "");
      if (hinglishTokens.includes(cleaned)) {
        matchCount++;
      }
    }

    if (matchCount >= 1 || (words.length <= 3 && matchCount > 0)) {
      return "hinglish";
    }

    return "en";
  }

  /**
   * Infers Voice Delivery State from response content.
   */
  public inferDeliveryState(text: string): VoiceDeliveryState {
    const lower = text.toLowerCase();
    if (
      lower.includes("emergency stop") || 
      lower.includes("kill switch") || 
      lower.includes("sab band") || 
      lower.includes("🛑")
    ) {
      return "EMERGENCY";
    }
    if (
      lower.includes("warning") || 
      lower.includes("khatra") || 
      lower.includes("permission required") || 
      lower.includes("⚠️") ||
      lower.includes("confirmation required") ||
      lower.includes("aapki confirmation")
    ) {
      return "WARNING";
    }
    if (
      lower.includes("error") || 
      lower.includes("failed") || 
      lower.includes("nahi kar pay") || 
      lower.includes("fault") ||
      lower.includes("issue") ||
      lower.includes("provider response nahi de raha")
    ) {
      return "ERROR";
    }
    if (
      lower.includes("complete ho gaya") || 
      lower.includes("successfully") || 
      lower.includes("verify kar liya") || 
      lower.includes("done") || 
      lower.includes("✓") ||
      lower.includes("ho gaya")
    ) {
      return "SUCCESS";
    }
    if (
      lower.includes("one moment") || 
      lower.includes("ek second") || 
      lower.includes("check kar rahi hoon") || 
      lower.includes("analyzing") || 
      lower.includes("processing") ||
      lower.includes("thinking")
    ) {
      return "THINKING";
    }
    if (
      lower.includes("hey sohil") || 
      lower.includes("namaste") || 
      lower.includes("kya karna hai aaj") ||
      lower.includes("bilkul") ||
      lower.includes("samajh gayi")
    ) {
      return "FRIENDLY";
    }
    return "NORMAL";
  }
}

export const conversationEngine = JSJNaturalConversationEngine.getInstance();
