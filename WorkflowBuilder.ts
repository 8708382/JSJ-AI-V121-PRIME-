import { safeSetLocalStorage } from "../services/safeStorage";

export interface CustomWorkflow {
  id: string;
  name: string;
  triggerEvent: string;
  actionChannel: 'whatsapp' | 'telegram' | 'email' | 'webchat';
  actionTemplate: string;
  active: boolean;
}

export class WorkflowBuilder {
  private key = 'jsj_omni_workflows';

  getDefaultWorkflows(): CustomWorkflow[] {
    return [
      { id: 'wf1', name: "Urgent Security Threat Alarm", triggerEvent: "cyber_shield_exploit", actionChannel: "telegram", actionTemplate: "⚠️ Exploit alert detected near proxy 3000!", active: true },
      { id: 'wf2', name: "Immediate Welcome Auto-respond", triggerEvent: "client_signup", actionChannel: "whatsapp", actionTemplate: "Hello from JSJ AI v37! Your ultimate autonomous engine is set up.", active: true },
      { id: 'wf3', name: "Banned IP Traffic Alert", triggerEvent: "ddos_pattern", actionChannel: "email", actionTemplate: "Alert: Repeated connection requests received.", active: false }
    ];
  }

  getWorkflows(): CustomWorkflow[] {
    if (typeof localStorage === 'undefined') return this.getDefaultWorkflows();
    try {
      const stored = localStorage.getItem(this.key);
      return stored ? JSON.parse(stored) : this.getDefaultWorkflows();
    } catch {
      return this.getDefaultWorkflows();
    }
  }

  saveWorkflows(wfs: CustomWorkflow[]) {
    if (typeof localStorage === 'undefined') return;
    safeSetLocalStorage(this.key, wfs);
  }
}
