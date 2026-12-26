import { VoiceCommandIntent } from "./VoiceCommands";

export interface VoiceRouterCallbacks {
  onInstallAgent: (agentId: string) => void;
  onUninstallAgent: (agentId: string) => void;
  onDelegateTask: (agentId: string, task: string) => void;
  onFeedbackOutput: (text: string, lang: "en-US" | "hi-IN") => void;
  
  // Advanced V47 Command center linkages
  onLaunchSwarm?: (teamId: string) => void;
  onRepeatMemoryTask?: () => void;
  onSendWhatsApp?: (message: string) => void;
  onWebSearchTrigger?: (queryType: string) => void;
  onNavigateToScreen?: (screenId: string) => void;
  onPINCodeVerify?: (pinCode: string) => void;
}

export class VoiceAgentRouter {
  private callbacks: VoiceRouterCallbacks;

  constructor(callbacks: VoiceRouterCallbacks) {
    this.callbacks = callbacks;
  }

  public routeIntent(intent: VoiceCommandIntent) {
    const { action, agentId, paramTask, responseText, detectedLang, extraPayload } = intent;

    // Trigger feedback spoken response first
    this.callbacks.onFeedbackOutput(responseText, detectedLang);

    // Act on state changes
    if (action === "INSTALL_AGENT" && agentId) {
      this.callbacks.onInstallAgent(agentId);
    } else if (action === "UNINSTALL_AGENT" && agentId) {
      this.callbacks.onUninstallAgent(agentId);
    } else if (action === "DELEGATE_TASK" && agentId) {
      this.callbacks.onDelegateTask(agentId, paramTask || "Autonomous Voice Command execution");
    } else if (action === "SWARM_LAUNCH" && extraPayload?.teamId) {
      if (this.callbacks.onLaunchSwarm) {
        this.callbacks.onLaunchSwarm(extraPayload.teamId);
      }
    } else if (action === "MEMORY_RETRIEVAL") {
      if (this.callbacks.onRepeatMemoryTask) {
        this.callbacks.onRepeatMemoryTask();
      }
    } else if (action === "WHATSAPP_BRIDGE" && extraPayload?.message) {
      if (this.callbacks.onSendWhatsApp) {
        this.callbacks.onSendWhatsApp(extraPayload.message);
      }
    } else if (action === "LIVE_INTELLIGENCE" && extraPayload?.queryType) {
      if (this.callbacks.onWebSearchTrigger) {
        this.callbacks.onWebSearchTrigger(extraPayload.queryType);
      }
    } else if (action === "SCREEN_CONTROL" && extraPayload?.screenTarget) {
      if (this.callbacks.onNavigateToScreen) {
        this.callbacks.onNavigateToScreen(extraPayload.screenTarget);
      }
    } else if (action === "PIN_AUTHENTICATE" && extraPayload?.pin) {
      if (this.callbacks.onPINCodeVerify) {
        this.callbacks.onPINCodeVerify(extraPayload.pin);
      }
    }
  }
}
