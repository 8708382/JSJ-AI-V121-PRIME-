import { CapabilityToken, CapabilityScope } from "../shared/types/jsj";
import { EventStream } from "./EventStream";
import { generateSecureId } from "./SovereignSecurityGate";

export class CapabilityTokenManager {
  private static instance: CapabilityTokenManager;
  private tokens: Map<string, CapabilityToken> = new Map();

  // Default TTL: 5 minutes (300,000 ms)
  private readonly DEFAULT_TTL_MS = 5 * 60 * 1000;

  private constructor() {}

  public static getInstance(): CapabilityTokenManager {
    if (!CapabilityTokenManager.instance) {
      CapabilityTokenManager.instance = new CapabilityTokenManager();
    }
    return CapabilityTokenManager.instance;
  }

  /**
   * Issues a temporary scoped capability token for an agent/task
   */
  public issueToken(params: {
    agentId: string;
    taskId: string;
    scopes: CapabilityScope[];
    ttlMs?: number;
  }): CapabilityToken {
    const issuedAt = Date.now();
    const ttl = params.ttlMs || this.DEFAULT_TTL_MS;
    const expiresAt = issuedAt + ttl;
    const tokenId = generateSecureId(`cap_${params.agentId.substring(0, 3)}`, 8);
    
    // Hash-like signature for verification
    const signature = `sig_v110_${Buffer.from(`${tokenId}:${params.agentId}:${params.taskId}:${expiresAt}`).toString("base64").substring(0, 16)}`;

    const token: CapabilityToken = {
      id: tokenId,
      agentId: params.agentId,
      taskId: params.taskId,
      scopes: params.scopes,
      issuedAt,
      expiresAt,
      revoked: false,
      signature
    };

    this.tokens.set(token.id, token);

    EventStream.getInstance().emit({
      type: "capability.granted",
      payload: {
        tokenId: token.id,
        agentId: token.agentId,
        taskId: token.taskId,
        scopes: token.scopes,
        expiresInSec: Math.round(ttl / 1000)
      }
    });

    return token;
  }

  /**
   * Validates if a token is active and has the required scope
   */
  public validateCapability(tokenId: string, requiredScope: CapabilityScope): {
    valid: boolean;
    token?: CapabilityToken;
    reason?: string;
  } {
    const token = this.tokens.get(tokenId);
    if (!token) {
      return { valid: false, reason: "Capability token not found or not provided." };
    }

    if (token.revoked) {
      return { valid: false, reason: `Capability token ${tokenId} has been revoked.` };
    }

    const now = Date.now();
    if (now > token.expiresAt) {
      return { valid: false, reason: `Capability token ${tokenId} expired ${Math.round((now - token.expiresAt) / 1000)}s ago.` };
    }

    if (!token.scopes.includes(requiredScope) && !token.scopes.includes("system.telemetry")) {
      return {
        valid: false,
        reason: `Capability token does not have scope '${requiredScope}'. Granted: [${token.scopes.join(", ")}]`
      };
    }

    return { valid: true, token };
  }

  /**
   * Revoke token immediately
   */
  public revokeToken(tokenId: string, reason: string = "Task completed / manual revocation"): boolean {
    const token = this.tokens.get(tokenId);
    if (!token) return false;

    token.revoked = true;
    EventStream.getInstance().emit({
      type: "capability.revoked",
      payload: { tokenId, agentId: token.agentId, reason }
    });
    return true;
  }

  /**
   * Get all active tokens
   */
  public getActiveTokens(): CapabilityToken[] {
    const now = Date.now();
    return Array.from(this.tokens.values()).filter(t => !t.revoked && t.expiresAt > now);
  }

  /**
   * Map action name to required capability scope
   */
  public getRequiredScopeForAction(action: string, type: string): CapabilityScope {
    const act = action.toLowerCase();
    if (act.includes("flashlight")) return "device.flashlight";
    if (act.includes("call") || act.includes("phone")) return "device.dial";
    if (act.includes("message") || act.includes("sms")) return "device.sms";
    if (act.includes("volume") || act.includes("brightness") || act.includes("setting")) return "device.settings";
    if (type === "memory" && (act.includes("read") || act.includes("search") || act.includes("get"))) return "memory.read";
    if (type === "memory" && (act.includes("delete") || act.includes("remove"))) return "memory.delete";
    if (type === "memory") return "memory.write";
    if (type === "image" && (act.includes("edit") || act.includes("crop"))) return "image.edit";
    if (type === "image") return "image.generate";
    return "task.execute";
  }
}
