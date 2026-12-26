import { ProactiveSuggestion } from "../../shared/types/v110_4";

export class ProactiveEngine {
  private static instance: ProactiveEngine;
  private suggestions: ProactiveSuggestion[] = [];

  private constructor() {
    this.seedDefaultSuggestions();
  }

  public static getInstance(): ProactiveEngine {
    if (!ProactiveEngine.instance) {
      ProactiveEngine.instance = new ProactiveEngine();
    }
    return ProactiveEngine.instance;
  }

  private seedDefaultSuggestions() {
    this.suggestions = [
      {
        id: "sugg_bat_01",
        type: "battery",
        title: "Low Battery Warning (15% Remaining)",
        message: "Battery 15% hai. Background model sync aur voice wake-word listen ko restrict karke Battery Saver mode on karne ka suggestion hai.",
        priority: "HIGH",
        suggestedAction: "Enable Hardware Battery Saver",
        actionPayload: { subsystem: "battery", mode: "power_saver", reduceFps: true },
        status: "pending",
        timestamp: Date.now() - 900000,
      },
      {
        id: "sugg_task_02",
        type: "pending_task",
        title: "Paused Task Alert (Pending 48h)",
        message: 'Aapka paused task "Export Android APK Signature" 2 din se pending hai. Kya aap isse resume karna chahenge?',
        priority: "MEDIUM",
        suggestedAction: "Resume Task Workflow",
        actionPayload: { taskId: "TASK-812", resumeStage: "keystore_verification" },
        status: "pending",
        timestamp: Date.now() - 3600000,
      },
      {
        id: "sugg_retry_03",
        type: "agent_retry",
        title: "Coding Agent Recovery Available",
        message: "Coding Agent ka last task timeout ke karan fail hua tha. Self-Healing strategy ke sath optimized retry plan ready hai.",
        priority: "MEDIUM",
        suggestedAction: "Execute Safe Retry DAG",
        actionPayload: { agent: "Coding Agent", strategy: "exponential_backoff_model_switch" },
        status: "pending",
        timestamp: Date.now() - 7200000,
      },
    ];
  }

  public getSuggestions(): ProactiveSuggestion[] {
    return [...this.suggestions];
  }

  /**
   * OBSERVE -> DETECT -> SUGGEST -> USER APPROVES -> ACT
   * User approval is mandatory before any sensitive action is executed.
   */
  public approveSuggestion(id: string): { success: boolean; message: string; suggestion: ProactiveSuggestion } {
    const sugg = this.suggestions.find((s) => s.id === id);
    if (!sugg) throw new Error(`Suggestion ${id} not found.`);

    sugg.status = "approved";
    console.log(`[PROACTIVE ACT] User approved suggestion: ${sugg.title}. Executing payload:`, sugg.actionPayload);

    return {
      success: true,
      message: `Action "${sugg.suggestedAction}" executed successfully with user approval. System updated.`,
      suggestion: sugg,
    };
  }

  public dismissSuggestion(id: string): { success: boolean } {
    const sugg = this.suggestions.find((s) => s.id === id);
    if (sugg) {
      sugg.status = "dismissed";
    }
    return { success: true };
  }

  public triggerDetectionScan(): ProactiveSuggestion[] {
    // Scan triggers and returns current active pending suggestions
    return this.suggestions.filter((s) => s.status === "pending");
  }
}
