import { SecurityLog } from "../typesv40";

export class AuditGuardian {
  private auditLogs: SecurityLog[] = [
    { id: "aud_0", timestamp: "1 hour ago", eventType: "BOOT_KERNEL", severity: "low", message: "Successfully loaded JSJ AI v40.0 Nexus Engine.", source: "Kernel" },
    { id: "aud_1", timestamp: "30 mins ago", eventType: "MIGRATED_DATABASE", severity: "medium", message: "PG standard schema compilation finalized. Indexes optimized.", source: "DrizzleORM" }
  ];

  public getLogs(): SecurityLog[] {
    return this.auditLogs;
  }

  public appendLog(eventType: string, message: string, severity: "low" | "medium" | "high" | "critical" = "low") {
    this.auditLogs.unshift({
      id: `aud_${Date.now()}`,
      timestamp: "Just now",
      eventType,
      severity,
      message,
      source: "AuditGuardian"
    });
  }
}
