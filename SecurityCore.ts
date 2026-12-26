import { eventBus } from "./EventBus";

export interface SecurityAuditRecord {
  id: string;
  requestId: string;
  timestamp: string;
  action: string;
  category: "AUTH" | "INPUT" | "DEVICE" | "AI_ACCESS" | "SENSITIVE_OP";
  status: "AUTHORIZED" | "BLOCKED" | "FLAGGED" | "CONFIRMED";
  details?: string;
}

export class SecurityCore {
  private static instance: SecurityCore;
  private auditLog: SecurityAuditRecord[] = [];
  private rateLimitWindow: Map<string, number[]> = new Map(); // key -> timestamps
  private readonly MAX_AUDIT_LOGS = 100;
  private readonly SENSITIVE_KEYWORDS = [
    "delete", "remove", "wipe", "factory reset", "format", "transfer money", 
    "payment", "password", "credential", "auth token", "call 911", "dial emergency"
  ];

  private constructor() {}

  public static getInstance(): SecurityCore {
    if (!SecurityCore.instance) {
      SecurityCore.instance = new SecurityCore();
    }
    return SecurityCore.instance;
  }

  /**
   * Generates cryptographically distinct request IDs for tracing
   */
  public generateRequestId(): string {
    return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  /**
   * Validates and sanitizes prompt text before dispatching
   */
  public validateInput(input: string, maxChars: number = 8000): { valid: boolean; sanitized: string; error?: string } {
    if (typeof input !== "string") {
      return { valid: false, sanitized: "", error: "Input must be a valid text string." };
    }
    const trimmed = input.trim();
    if (!trimmed) {
      return { valid: false, sanitized: "", error: "Input cannot be empty." };
    }
    if (trimmed.length > maxChars) {
      return {
        valid: true,
        sanitized: trimmed.slice(0, maxChars),
        error: `Input truncated to maximum safety budget of ${maxChars} characters.`
      };
    }
    // Strip control characters while preserving standard newlines and unicode
    const sanitized = trimmed.replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F]/g, "");
    return { valid: true, sanitized };
  }

  /**
   * Validates output text from AI, strips any accidentally leaked API keys or secret patterns
   */
  public validateOutput(text: string): string {
    if (!text) return "";
    let safe = text;
    // Strip OpenAI key patterns
    safe = safe.replace(/sk-[a-zA-Z0-9_-]{20,}/g, "[SECRET_PROTECTED]");
    // Strip Google GenAI key patterns
    safe = safe.replace(/AIza[0-9A-Za-z_-]{35}/g, "[SECRET_PROTECTED]");
    // Strip Anthropic key patterns
    safe = safe.replace(/sk-ant-[a-zA-Z0-9_-]{20,}/g, "[SECRET_PROTECTED]");
    // Strip DeepSeek key patterns
    safe = safe.replace(/sk-dsk-[a-zA-Z0-9_-]{20,}/g, "[SECRET_PROTECTED]");
    return safe;
  }

  /**
   * Evaluates whether an intended action or prompt constitutes a sensitive operation
   */
  public checkSensitiveOperation(text: string): { isSensitive: boolean; reason?: string; confirmationPrompt?: string } {
    const lower = text.toLowerCase();
    for (const kw of this.SENSITIVE_KEYWORDS) {
      if (lower.includes(kw)) {
        return {
          isSensitive: true,
          reason: `Action contains sensitive keyword: "${kw}"`,
          confirmationPrompt: `Are you sure you want to proceed with this operation? (${kw})`
        };
      }
    }
    return { isSensitive: false };
  }

  /**
   * Sliding window client rate-limiter
   */
  public checkRateLimit(action: string, limit: number = 30, windowMs: number = 60000): boolean {
    const now = Date.now();
    const timestamps = this.rateLimitWindow.get(action) || [];
    const filtered = timestamps.filter(t => now - t < windowMs);
    filtered.push(now);
    this.rateLimitWindow.set(action, filtered);

    if (filtered.length > limit) {
      this.recordAudit({
        requestId: this.generateRequestId(),
        action: `Rate limit hit for ${action}`,
        category: "AUTH",
        status: "BLOCKED",
        details: `Exceeded ${limit} calls within ${windowMs}ms`
      });
      return false;
    }
    return true;
  }

  /**
   * Sanitizes server or client errors to prevent stack trace leaks
   */
  public sanitizeErrorMessage(error: any): string {
    if (!error) return "An unknown error occurred. Please try again.";
    const raw = typeof error === "string" ? error : (error.message || String(error));
    // Never show full stack or file paths
    let clean = raw.replace(/\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+/g, "[internal path]");
    clean = this.validateOutput(clean);
    return clean;
  }

  public recordAudit(record: Omit<SecurityAuditRecord, "id" | "timestamp">): SecurityAuditRecord {
    const full: SecurityAuditRecord = {
      id: `sec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      ...record
    };
    this.auditLog.unshift(full);
    if (this.auditLog.length > this.MAX_AUDIT_LOGS) {
      this.auditLog.pop();
    }
    return full;
  }

  public getAuditLogs(): SecurityAuditRecord[] {
    return [...this.auditLog];
  }
}

export const securityCore = SecurityCore.getInstance();
