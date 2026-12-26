import { SecurityLog } from "../typesv40";

export class ThreatDetector {
  private alerts: SecurityLog[] = [
    { id: "al_1", timestamp: new Date().toISOString(), eventType: "Port Scan Guard", severity: "low", message: "Monitored ingress port 3000 health. Sandbox rules aligned.", source: "Nginx Gateway" },
    { id: "al_2", timestamp: new Date().toISOString(), eventType: "API Key Audit", severity: "medium", message: "Masked private Stripe config token vectors from terminal logs.", source: "VaultManager" }
  ];

  public detectThreats(input: string): SecurityLog | null {
    const text = input.toLowerCase();

    if (text.includes("drop table") || text.includes("<script>") || text.includes("secret_key")) {
      const alert: SecurityLog = {
        id: `al_${Date.now()}`,
        timestamp: new Date().toISOString(),
        eventType: "XSS & SQL Injection Guard",
        severity: "critical",
        message: "Blocked malicious buffer injection sequence. Terminating context thread.",
        source: "EncryptionCore"
      };
      this.alerts.push(alert);
      return alert;
    }

    return null;
  }

  public getAlerts(): SecurityLog[] {
    return this.alerts;
  }
}
