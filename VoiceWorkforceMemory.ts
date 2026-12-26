import { safeSetLocalStorage } from "../services/safeStorage";

export interface WorkforceMemory {
  userName: string;
  userPreference: string;
  lastExecutedTaskDate: string;
  lastMarketingTask: {
    id: string;
    description: string;
    timestamp: string;
    status: "completed" | "interrupted" | "pending";
  };
  voicePin: string;
  isUnlocked: boolean;
  userRole: "Administrator" | "Superuser" | "Operator";
}

export class VoiceWorkforceMemory {
  private memoryKey = "JSJ_V47_WORKFORCE_MEMORY";

  constructor() {
    this.initializeDefault();
  }

  private initializeDefault() {
    if (typeof localStorage !== "undefined" && !localStorage.getItem(this.memoryKey)) {
      const defaultMem: WorkforceMemory = {
        userName: "Sohil Sir",
        userPreference: "Nova Marketing Agent",
        lastExecutedTaskDate: "2026-06-12",
        lastMarketingTask: {
          id: "task-902",
          description: "Generate high-converting summer campaign copy and dispatch to WhatsApp leads",
          timestamp: "Yesterday, 14:32",
          status: "completed"
        },
        voicePin: "4477",
        isUnlocked: false,
        userRole: "Administrator"
      };
      safeSetLocalStorage(this.memoryKey, defaultMem);
    }
  }

  public getMemory(): WorkforceMemory {
    const saved = localStorage.getItem(this.memoryKey);
    if (!saved) {
      return {
        userName: "Sohil",
        userPreference: "Astra Sales Agent",
        lastExecutedTaskDate: "Never",
        lastMarketingTask: {
          id: "task-0",
          description: "Default fallback",
          timestamp: "Never",
          status: "pending"
        },
        voicePin: "4477",
        isUnlocked: false,
        userRole: "Operator"
      };
    }
    return JSON.parse(saved);
  }

  public saveMemory(mem: WorkforceMemory) {
    safeSetLocalStorage(this.memoryKey, mem);
  }

  public authenticate(enteredPin: string): boolean {
    const mem = this.getMemory();
    if (mem.voicePin === enteredPin) {
      mem.isUnlocked = true;
      this.saveMemory(mem);
      return true;
    }
    return false;
  }

  public lock() {
    const mem = this.getMemory();
    mem.isUnlocked = false;
    this.saveMemory(mem);
  }
}
