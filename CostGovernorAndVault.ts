import { SecuritySecretItem, SecurityAuditLog, CostGovernorStats } from "../../shared/types/v110_3";

export class CostGovernorAndVault {
  private static instance: CostGovernorAndVault;

  private secrets: SecuritySecretItem[] = [
    {
      id: "SEC-GEMINI-ROOT",
      keyName: "GEMINI_API_KEY",
      maskedValue: "AIzaSy••••••••••••••••••••38fL",
      type: "api_key",
      lastRotated: "2026-08-25T12:00:00Z",
      status: "active",
      boundDevice: "Server Cloud Run Container"
    },
    {
      id: "SEC-DEV-ANDROID",
      keyName: "DEVICE_TOKEN_ONEPLUS12",
      maskedValue: "tok_and_••••••••••••9941",
      type: "device_token",
      lastRotated: "2026-09-02T04:00:00Z",
      expiresAt: new Date(Date.now() + 86400000 * 7).toISOString(),
      status: "active",
      boundDevice: "DEV-ANDROID-01"
    },
    {
      id: "SEC-SESS-DESKTOP",
      keyName: "SESSION_KEY_MACBOOK",
      maskedValue: "sess_mac_••••••••••••1042",
      type: "session_key",
      lastRotated: "2026-09-03T01:00:00Z",
      expiresAt: new Date(Date.now() + 3600000 * 8).toISOString(),
      status: "active",
      boundDevice: "DEV-DESKTOP-01"
    },
    {
      id: "SEC-CAP-TORCH",
      keyName: "CAPABILITY_TORCH_SCOPED",
      maskedValue: "cap_scope_••••••••••••8819",
      type: "capability_token",
      lastRotated: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 300000).toISOString(),
      status: "active",
      boundDevice: "DEV-ANDROID-01"
    }
  ];

  private auditLogs: SecurityAuditLog[] = [
    {
      id: "LOG-01",
      timestamp: new Date(Date.now() - 900000).toISOString(),
      actor: "agent:device",
      action: "device.flashlight",
      resource: "HardwareBridge::toggleTorch",
      status: "allowed",
      ipOrDevice: "DEV-ANDROID-01",
      threatScore: 4
    },
    {
      id: "LOG-02",
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      actor: "unknown_inbound",
      action: "memory.dump_all",
      resource: "/api/memory/raw",
      status: "blocked",
      ipOrDevice: "45.134.22.91",
      threatScore: 89
    },
    {
      id: "LOG-03",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      actor: "agent:coding",
      action: "task.execute",
      resource: "Orchestrator::executeDAG",
      status: "allowed",
      ipOrDevice: "DEV-DESKTOP-01",
      threatScore: 2
    }
  ];

  private costStats: CostGovernorStats = {
    todayCostUsd: 0.142,
    monthlyBudgetUsd: 15.00,
    avgLatencyMs: 345,
    totalTokensToday: 74200,
    cachedRequestsCount: 142,
    failedRequestsCount: 2,
    modelUsageBreakdown: [
      { model: "gemini-2.5-flash", callsCount: 88, tokens: 41200, costUsd: 0.062 },
      { model: "gemini-3.7-flash", callsCount: 32, tokens: 24000, costUsd: 0.120 },
      { model: "gemini-2.5-pro", callsCount: 4, tokens: 7500, costUsd: 0.093 },
      { model: "imagen-3.0", callsCount: 2, tokens: 1500, costUsd: 0.045 }
    ]
  };

  public static getInstance(): CostGovernorAndVault {
    if (!CostGovernorAndVault.instance) {
      CostGovernorAndVault.instance = new CostGovernorAndVault();
    }
    return CostGovernorAndVault.instance;
  }

  public getVaultSecrets(): SecuritySecretItem[] {
    return [...this.secrets];
  }

  public getAuditLogs(): SecurityAuditLog[] {
    return [...this.auditLogs];
  }

  public getCostStats(): CostGovernorStats {
    return { ...this.costStats };
  }

  public rotateSecret(secretId: string): { success: boolean; secret?: SecuritySecretItem } {
    const sec = this.secrets.find(s => s.id === secretId);
    if (!sec) return { success: false };

    sec.lastRotated = new Date().toISOString();
    sec.maskedValue = `${sec.maskedValue.slice(0, 8)}••••••••••••${Math.floor(1000 + Math.random() * 9000)}`;
    
    // Add audit log for rotation
    this.auditLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString(),
      actor: "sovereign_operator",
      action: "security.token_rotate",
      resource: sec.keyName,
      status: "allowed",
      ipOrDevice: "LOCAL_VAULT_CONTROLLER",
      threatScore: 0
    });

    return { success: true, secret: sec };
  }
}
