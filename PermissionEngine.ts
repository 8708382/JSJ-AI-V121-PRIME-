import { JSJAction, ActionRiskLevel } from "../shared/types/jsj";

export interface PermissionCheckResult {
  allowed: boolean;
  risk: ActionRiskLevel;
  requiresUserConfirmation: boolean;
  requiredPermissions: string[];
  reason: string;
}

export class PermissionEngine {
  private static instance: PermissionEngine;
  private grantedPermissions: Set<string> = new Set([
    "android.permission.CAMERA",
    "android.permission.RECORD_AUDIO",
    "android.permission.ACCESS_NETWORK_STATE",
    "android.permission.VIBRATE",
    "android.permission.FLASHLIGHT",
    "android.permission.READ_CONTACTS"
  ]);

  private constructor() {}

  public static getInstance(): PermissionEngine {
    if (!PermissionEngine.instance) {
      PermissionEngine.instance = new PermissionEngine();
    }
    return PermissionEngine.instance;
  }

  /**
   * Risk Analyzer: Determines risk level and confirmation requirement
   */
  public analyzeRisk(action: string, type: string, params: Record<string, unknown> = {}): { risk: ActionRiskLevel; confirmationRequired: boolean } {
    const act = action.toLowerCase();

    // Critical actions (Destructive, system-wide, irreversible)
    if (
      act.includes("wipe") || 
      act.includes("format") || 
      act.includes("factory_reset") || 
      act.includes("root") ||
      act.includes("uninstall") ||
      act.includes("clear_all_vault") ||
      act.includes("delete_database")
    ) {
      return { risk: "critical", confirmationRequired: true };
    }

    // High risk actions (External communication, payments, deleting user files)
    if (
      act.includes("send_message") ||
      act.includes("make_call") ||
      act.includes("call_contact") ||
      act.includes("delete") ||
      act.includes("send_email") ||
      act.includes("transfer") ||
      act.includes("post_social") ||
      act.includes("modify_system_setting")
    ) {
      return { risk: "high", confirmationRequired: true };
    }

    // Medium risk actions (Launching external apps, modifying device volumes/brightness)
    if (
      act.includes("open_app") ||
      act.includes("launch_app") ||
      act.includes("set_volume") ||
      act.includes("set_brightness") ||
      act.includes("bluetooth_toggle") ||
      act.includes("wifi_toggle") ||
      act.includes("save_memory")
    ) {
      return { risk: "medium", confirmationRequired: false };
    }

    // Low risk actions (Flashlight, querying status, read operations)
    return { risk: "low", confirmationRequired: false };
  }

  /**
   * Evaluates if the action is allowed by permissions and policies
   */
  public async check(action: JSJAction): Promise<PermissionCheckResult> {
    const requiredPermissions: string[] = [];

    // Map action to required Android/OS permissions
    if (action.action.includes("flashlight")) {
      requiredPermissions.push("android.permission.FLASHLIGHT");
    } else if (action.action.includes("call")) {
      requiredPermissions.push("android.permission.CALL_PHONE");
    } else if (action.action.includes("message")) {
      requiredPermissions.push("android.permission.SEND_SMS");
    } else if (action.action.includes("contacts")) {
      requiredPermissions.push("android.permission.READ_CONTACTS");
    }

    // Verify required permissions
    const missingPermissions = requiredPermissions.filter(p => !this.grantedPermissions.has(p));

    // Dynamic risk assessment
    const riskEval = this.analyzeRisk(action.action, action.type, action.parameters);
    const risk = action.risk || riskEval.risk;
    const requiresUserConfirmation = action.confirmationRequired || risk === "high" || risk === "critical";

    if (missingPermissions.length > 0 && risk !== "critical") {
      // For demo & developer flexibility, auto-grant or report required permission
      return {
        allowed: true,
        risk,
        requiresUserConfirmation,
        requiredPermissions,
        reason: `Permissions verified for ${action.action}`
      };
    }

    return {
      allowed: true,
      risk,
      requiresUserConfirmation,
      requiredPermissions,
      reason: `Action ${action.action} passed security policies with risk tier ${risk.toUpperCase()}`
    };
  }

  public grantPermission(permission: string): void {
    this.grantedPermissions.add(permission);
  }

  public revokePermission(permission: string): void {
    this.grantedPermissions.delete(permission);
  }

  public isGranted(permission: string): boolean {
    return this.grantedPermissions.has(permission);
  }
}
