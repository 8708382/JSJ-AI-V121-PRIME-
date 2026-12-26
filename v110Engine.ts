/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI - UNIFIED V110 AI CORE & ROUTER BACKEND
 * 
 * Central AI engine that coordinates all application features:
 * - Chat Bot
 * - Voice Assistant
 * - Image Generator (Prompt Enhancer & Design Reasoning)
 * - Custom API Keys (AI Provider Router)
 * - Memory Engine (Fact Extraction & Personalization)
 * - Autonomous Agents (Planning & Execution)
 */

import { globalProviderManager, AIProviderConfig, maskKey } from "./providerManager";

export interface V110EngineInput {
  message: string;
  mode?: "chat" | "voice" | "image-prompt" | "agent" | "memory" | "summary" | "translate" | "code" | string;
  provider?: string; // "auto" | provider ID | "gemini" | "openai" | "custom"
  clientModel?: string;
  modelId?: string;
  conversationId?: string;
  history?: Array<{ role: string; content?: string; text?: string }>;
  isJarvesMode?: boolean;
  webSearchEnabled?: boolean;
  attachedImage?: string;
  attachedDoc?: { name: string; text: string };
  userMemories?: Array<{ fact: string; category: string }>;
  userName?: string;
  language?: "en" | "hi" | "ur" | string;
  style?: string;
  customApiKey?: string;
  temperature?: number;
}

export interface V110EngineResult {
  reply: string;
  response: string;
  mode: string;
  providerUsed?: string;
  modelUsed?: string;
  searchSources?: Array<{ title: string; url: string }>;
  detectedLang?: string;
  fallbackTriggered?: boolean;
  fallbackReason?: string;
  enhancedPrompt?: string;
  factsExtracted?: Array<{ fact: string; category: string }>;
  agentPlan?: any;
}

/**
 * Select the best active provider dynamically
 */
export async function selectBestProvider(): Promise<string> {
  const activeId = globalProviderManager.getActiveProviderId();
  if (activeId) return activeId;
  return "gemini-default";
}

/**
 * Primary Core Execution Function for V110
 */
export async function runV110(input: V110EngineInput): Promise<V110EngineResult> {
  const {
    message,
    mode = "chat",
    provider = "auto",
    clientModel,
    modelId,
    history = [],
    isJarvesMode = false,
    webSearchEnabled = false,
    attachedImage,
    attachedDoc,
    userMemories = [],
    userName = "Sohil",
    language,
    style = "Realistic",
    customApiKey
  } = input;

  if (!message && mode !== "memory") {
    throw new Error("Message is required for V110 AI Core execution.");
  }

  // 1. Resolve Provider Target
  let targetProviderId: string | undefined = undefined;
  if (provider && provider !== "auto") {
    targetProviderId = provider;
  }

  // 2. Format Prompt & Context depending on mode
  let finalMessage = message || "";
  let modeSpecificInstruction = "";

  switch (mode) {
    case "voice":
      modeSpecificInstruction = `
[VOICE ASSISTANT MODE ACTIVE]
You are speaking as the voice assistant of JSJ AI for ${userName}.
- Give clear, concise, highly articulate spoken replies.
- Keep responses short, punchy, and conversational (typically 1 to 4 sentences).
- Do NOT use markdown tables, excessive bullet points, or code blocks unless explicitly asked.
- Support English, Hindi/Hinglish, and Urdu naturally based on user speech context.
`;
      break;

    case "image-prompt":
      modeSpecificInstruction = `
[IMAGE PROMPT ASSISTANT MODE ACTIVE]
You are an expert prompt engineer for AI image generators (Gemini Imagen 3, DALL-E-3, Midjourney).
Analyze the brief prompt: "${message}" and style: "${style}".
Formulate a rich, visually descriptive image generation prompt (lighting, composition, render shaders, textures).
Output ONLY the expanded prompt string under 250 characters. No quotes or introductory text.
`;
      break;

    case "agent":
      modeSpecificInstruction = `
[AUTONOMOUS AGENT MODE ACTIVE]
You are the JSJ AI Autonomous Agent Execution Core.
Analyze the user task: "${message}".
Formulate a structured analysis with:
1. Objective Summary
2. Strategic Action Steps
3. Tool Execution & Output Plan
Provide concrete, actionable solutions.
`;
      break;

    case "memory":
      modeSpecificInstruction = `
[MEMORY ENGINE MODE ACTIVE]
Analyze the provided dialogue/text: "${message}".
Extract any key persistent facts, preferences, or personal background about ${userName}.
Format your response as a JSON array of objects: [{"fact": "...", "category": "preference|work|personal|tech"}].
If no new facts are found, return [].
`;
      break;

    case "summary":
      modeSpecificInstruction = `
[EXECUTIVE SUMMARY MODE ACTIVE]
Provide a crisp, high-level executive summary of the text with key takeaways.
`;
      break;

    case "translate":
      modeSpecificInstruction = `
[TRANSLATION ENGINE MODE ACTIVE]
Translate the text faithfully and elegantly between English, Hindi, and Urdu while preserving tone and nuance.
`;
      break;

    case "code":
      modeSpecificInstruction = `
[CODE SYNTHESIZER MODE ACTIVE]
You are a senior full-stack software architect. Output clean, modular, bug-free code with modern TypeScript / Tailwind patterns.
`;
      break;

    case "chat":
    default:
      modeSpecificInstruction = `
[CHAT BOT MODE ACTIVE]
You are JSJ AI v110, an ultra-advanced sovereign personal companion and AI system designed for ${userName}.

IMPORTANT TOOL ROUTING RULE:
You are JSJ AI v110 and you have access to an Image Generation Engine.

When the user asks to:
- create an image
- generate a photo
- make a picture
- draw something
- design a logo
- create artwork
- make a thumbnail
- enhance a photo
- edit an uploaded image
- remove or change a background

DO NOT say that you cannot generate images.
DO NOT provide only a prompt or description.

Instead, automatically route the request to the appropriate image tool.

For image generation:
Return action: IMAGE_GENERATE
Include the user's complete request as the prompt.

For image editing:
Return action: IMAGE_EDIT
Use the uploaded image and the user's instructions.

The generated result must be displayed directly inside the chat.
`;
      break;
  }

  // Prepend mode instruction into message if passing through standard router
  const enhancedMessage = modeSpecificInstruction 
    ? `${modeSpecificInstruction.trim()}\n\nUser Request: ${finalMessage}`
    : finalMessage;

  // 3. Dispatch to Global Provider Router
  const routerResult = await globalProviderManager.executeChatWithRouting({
    message: enhancedMessage,
    history,
    providerId: targetProviderId,
    clientModel: clientModel || modelId,
    isJarvesMode,
    webSearchEnabled,
    attachedImage,
    attachedDoc,
    userMemories,
    userName
  });

  const replyText = routerResult.reply || "";

  // 4. Mode-specific post-processing
  let enhancedPrompt: string | undefined = undefined;
  let factsExtracted: Array<{ fact: string; category: string }> | undefined = undefined;

  if (mode === "image-prompt") {
    enhancedPrompt = replyText.replace(/^["']|["']$/g, "").trim();
  } else if (mode === "memory") {
    try {
      const jsonMatch = replyText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        factsExtracted = JSON.parse(jsonMatch[0]);
      }
    } catch (e) {
      console.warn("[V110 Memory Engine] Parse error, ignoring fallback:", e);
    }
  }

  return {
    reply: replyText,
    response: replyText,
    mode,
    providerUsed: routerResult.providerUsed,
    modelUsed: routerResult.modelUsed,
    searchSources: routerResult.searchSources,
    detectedLang: routerResult.detectedLang,
    fallbackTriggered: routerResult.fallbackTriggered,
    fallbackReason: routerResult.fallbackReason,
    enhancedPrompt,
    factsExtracted
  };
}
