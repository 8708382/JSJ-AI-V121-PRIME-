import { SplitCommand, VoiceInteractionState } from "../../shared/types/v110_3";

export class AdvancedVoiceEngine {
  private static instance: AdvancedVoiceEngine;

  private state: VoiceInteractionState = {
    isListening: false,
    isSpeaking: false,
    currentSpeechText: "",
    activeContextVariable: {
      lastDeviceAction: "none",
      targetEntity: "none",
      lastTimestamp: Date.now(),
    },
    splitCommands: []
  };

  public static getInstance(): AdvancedVoiceEngine {
    if (!AdvancedVoiceEngine.instance) {
      AdvancedVoiceEngine.instance = new AdvancedVoiceEngine();
    }
    return AdvancedVoiceEngine.instance;
  }

  public getState(): VoiceInteractionState {
    return { ...this.state };
  }

  /**
   * Interruption Trigger: "Ruko JSJ", "Stop JSJ", "Wait"
   * Immediately terminates active TTS audio generation & starts listening to fresh user input.
   */
  public triggerInterruption(interrupterPhrase: string = "Ruko JSJ..."): {
    stopped: boolean;
    interruptedText: string;
    nowListening: boolean;
  } {
    const wasSpeaking = this.state.isSpeaking;
    const interruptedText = this.state.currentSpeechText || "";

    this.state.isSpeaking = false;
    this.state.currentSpeechText = "";
    this.state.isListening = true;
    this.state.interruptedBy = interrupterPhrase;

    return {
      stopped: wasSpeaking,
      interruptedText,
      nowListening: true,
    };
  }

  /**
   * Parses contextual follow-ups and resolves anaphora.
   * Example:
   * Previous: "Torch on karo"
   * Incoming: "Ab band kar do"
   * Resolved: "Torch band karo"
   */
  public resolveContextualFollowUp(inputPhrase: string): {
    resolvedPrompt: string;
    wasContextual: boolean;
    targetEntity?: string;
  } {
    const lower = inputPhrase.toLowerCase().trim();

    // Check if phrase has relative references ("ise", "use", "ab band kar do", "turn it off", "usko band karo")
    const isRelativeOff = lower.includes("band kar") || lower.includes("turn it off") || lower.includes("stop it") || lower.includes("ise band");
    const isRelativeOn = lower.includes("chalu kar") || lower.includes("turn it on") || lower.includes("start it");

    if (isRelativeOff && this.state.activeContextVariable?.targetEntity === "torch") {
      return {
        resolvedPrompt: "Torch ko off kar do (Flashlight turned off)",
        wasContextual: true,
        targetEntity: "torch"
      };
    }

    if (isRelativeOn && this.state.activeContextVariable?.targetEntity === "torch") {
      return {
        resolvedPrompt: "Torch ko on kar do (Flashlight turned on)",
        wasContextual: true,
        targetEntity: "torch"
      };
    }

    // If new explicit entity mentioned, update activeContextVariable
    if (lower.includes("torch") || lower.includes("flashlight")) {
      this.state.activeContextVariable = {
        lastDeviceAction: lower.includes("off") || lower.includes("band") ? "torch_off" : "torch_on",
        targetEntity: "torch",
        lastTimestamp: Date.now()
      };
    }

    return {
      resolvedPrompt: inputPhrase,
      wasContextual: false,
      targetEntity: this.state.activeContextVariable?.targetEntity
    };
  }

  /**
   * Multi-command splitter:
   * "Torch on karo, Chrome kholo aur battery bhi batao"
   * -> [Action 1: Torch on, Action 2: Open Chrome, Action 3: Read battery]
   */
  public splitMultiCommands(voicePrompt: string): SplitCommand[] {
    // Delimiters: ",", "aur", "and", "phir", "then"
    const fragments = voicePrompt
      .split(/(?:,|\baur\b|\band\b|\bphir\b|\bthen\b)/i)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const commands: SplitCommand[] = [];

    fragments.forEach((frag, idx) => {
      const lower = frag.toLowerCase();
      let actionType: SplitCommand["actionType"] = "custom";
      let parameters: Record<string, any> = { raw: frag };

      if (lower.includes("torch") || lower.includes("flashlight")) {
        actionType = "torch";
        parameters = { state: lower.includes("band") || lower.includes("off") ? "off" : "on" };
        this.state.activeContextVariable = {
          lastDeviceAction: parameters.state === "on" ? "torch_on" : "torch_off",
          targetEntity: "torch",
          lastTimestamp: Date.now()
        };
      } else if (lower.includes("battery") || lower.includes("charge")) {
        actionType = "battery";
        parameters = { query: "level_and_health" };
      } else if (lower.includes("chrome") || lower.includes("browser") || lower.includes("app") || lower.includes("kholo")) {
        actionType = "app";
        parameters = { appName: lower.includes("chrome") ? "Google Chrome" : "Default App" };
      } else if (lower.includes("yaad") || lower.includes("remember") || lower.includes("save")) {
        actionType = "memory";
        parameters = { note: frag };
      }

      commands.push({
        id: `CMD-${idx + 1}`,
        rawFragment: frag,
        actionType,
        parameters,
        executionOrder: idx + 1,
        parallel: actionType === "battery" || actionType === "torch",
        status: "pending"
      });
    });

    this.state.splitCommands = commands;
    return commands;
  }
}
