import { safeSetLocalStorage } from "../services/safeStorage";

export interface AuditEntry {
  id: string;
  source: string;
  event: string;
  details: string;
  severity: "info" | "warning" | "security";
  timestamp: string;
}

export class AuditLogger {
  private entries: AuditEntry[] = [];

  constructor() {
    this.log("SystemInitiator", "COGNITIVE_BOOT", "JSJ AI v39 Cognitive core successfully booted.", "info");
  }

  public log(source: string, event: string, details: string, severity: AuditEntry["severity"] = "info") {
    const entry: AuditEntry = {
      id: "log_" + Math.random().toString(36).substr(2, 9),
      source,
      event,
      details,
      severity,
      timestamp: new Date().toISOString()
    };
    
    this.entries.unshift(entry);
    
    // Also save in local storage
    try {
      const saved = localStorage.getItem("jsj_v39_audit_logs") || "[]";
      const list = JSON.parse(saved);
      list.unshift(entry);
      safeSetLocalStorage("jsj_v39_audit_logs", list.slice(0, 150)); // Cap at 150 logs
    } catch (e) {
      // ignore
    }

    // Optional background hit to server endpoint for persistent remote logging
    fetch("/api/v39/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entry })
    }).catch(() => {});
  }

  public getLogs(): AuditEntry[] {
    try {
      const saved = localStorage.getItem("jsj_v39_audit_logs");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    return this.entries;
  }

  public clearLogs() {
    this.entries = [];
    localStorage.removeItem("jsj_v39_audit_logs");
  }
}
