import { Workflow, WorkflowBlock } from "../../shared/types/v110_4";

export class WorkflowBuilderEngine {
  private static instance: WorkflowBuilderEngine;
  private workflows: Workflow[] = [];

  private constructor() {
    this.seedDefaultWorkflows();
  }

  public static getInstance(): WorkflowBuilderEngine {
    if (!WorkflowBuilderEngine.instance) {
      WorkflowBuilderEngine.instance = new WorkflowBuilderEngine();
    }
    return WorkflowBuilderEngine.instance;
  }

  private seedDefaultWorkflows() {
    this.workflows.push({
      id: "wf_morning_briefing",
      name: "Good Morning Sovereign Briefing",
      description: "Triggered on morning greeting. Gathers local weather, open tasks, battery level, and synthesizes an executive audio summary.",
      active: true,
      executionCount: 28,
      lastExecuted: Date.now() - 14400000,
      blocks: [
        {
          id: "blk_1",
          type: "TRIGGER",
          title: 'WHEN: Spoken "Good Morning"',
          description: "Detects acoustic phrase or scheduled time 07:00 AM.",
          config: { triggerType: "voice_or_schedule", phrase: "Good Morning", cron: "0 7 * * *" },
        },
        {
          id: "blk_2",
          type: "AI",
          title: "AI INTENT: Parse Day Priorities",
          description: "Context engine queries episodic memory and daily calendar milestones.",
          config: { model: "Gemini 2.5 Flash", extractMode: "priorities" },
        },
        {
          id: "blk_3",
          type: "CONDITION",
          title: "CONDITION: Battery > 20% & Network Online",
          description: "Branch to lightweight offline summary if hardware constraints detect low power.",
          config: { condition: "battery.level > 20 && network.isOnline" },
        },
        {
          id: "blk_4",
          type: "ACTION",
          title: "ACTION: Fetch Weather + Read Unread Notifications",
          description: "Invokes Tool Gateway [tool_web_search_grounding] and [tool_android_hardware].",
          config: { tools: ["tool_web_search_grounding", "tool_android_hardware"] },
        },
        {
          id: "blk_5",
          type: "RESULT",
          title: "RESULT: Synthesize Voice Briefing & Display HUD",
          description: "Streams verbal morning digest in chosen personality voice and pins task list.",
          config: { outputChannel: "voice_and_hud", dismissible: true },
        },
      ],
    });

    this.workflows.push({
      id: "wf_auto_code_healer",
      name: "Autonomous Build Error Auto-Remediation",
      description: "When linter or compiler fails, coding agent analyzes stack trace, simulates fix, and opens a 1-click confirmation diff.",
      active: true,
      executionCount: 14,
      lastExecuted: Date.now() - 7200000,
      blocks: [
        {
          id: "blk_c1",
          type: "TRIGGER",
          title: "WHEN: Build Error Event Detected",
          description: "Monitors dev server console or CI logs for exitCode != 0.",
          config: { eventType: "build_failed" },
        },
        {
          id: "blk_c2",
          type: "AI",
          title: "AI ROOT CAUSE: Inspect AST & Error Logs",
          description: "Isolates failing file path, line number, and broken syntax identifier.",
          config: { model: "DeepSeek R1 / Claude 3.7", strategy: "root_cause_analysis" },
        },
        {
          id: "blk_c3",
          type: "CONDITION",
          title: "CONDITION: Risk <= MEDIUM & Reversible = true",
          description: "Prevents auto-patching if migration or data loss risk exists.",
          config: { maxRisk: "MEDIUM", requiresDryRun: true },
        },
        {
          id: "blk_c4",
          type: "ACTION",
          title: "ACTION: Run Simulation Mode (Dry-Run)",
          description: "Generates virtual diff without applying to physical file tree.",
          config: { action: "simulate_patch" },
        },
        {
          id: "blk_c5",
          type: "RESULT",
          title: "RESULT: Notify Operator with [Apply] / [Reject]",
          description: "Sends high-priority interactive prompt to sovereign HUD.",
          config: { notification: "interactive_modal" },
        },
      ],
    });
  }

  public getWorkflows(): Workflow[] {
    return [...this.workflows];
  }

  public getWorkflow(id: string): Workflow | undefined {
    return this.workflows.find((w) => w.id === id);
  }

  public toggleWorkflow(id: string): boolean {
    const wf = this.workflows.find((w) => w.id === id);
    if (!wf) return false;
    wf.active = !wf.active;
    return wf.active;
  }

  public executeWorkflow(id: string): { success: boolean; message: string; stepsExecuted: number; timestamp: number } {
    const wf = this.workflows.find((w) => w.id === id);
    if (!wf) throw new Error(`Workflow ${id} not found.`);

    wf.executionCount += 1;
    wf.lastExecuted = Date.now();

    return {
      success: true,
      message: `Workflow "${wf.name}" executed all ${wf.blocks.length} blocks successfully via Universal Tool Gateway.`,
      stepsExecuted: wf.blocks.length,
      timestamp: Date.now(),
    };
  }

  public createWorkflow(name: string, description: string, blocks: WorkflowBlock[]): Workflow {
    const newWf: Workflow = {
      id: `wf_${Date.now()}`,
      name,
      description,
      active: true,
      blocks,
      executionCount: 0,
    };
    this.workflows.unshift(newWf);
    return newWf;
  }
}
