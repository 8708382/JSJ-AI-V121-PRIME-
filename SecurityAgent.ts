/**
 * JSJ AI V114 — Security Agent
 * Evaluates risk, sanitizes inputs, enforces execution boundaries,
 * and prevents prompt injections, secret leakage, or unauthorized hardware calls.
 */

import { SecurityRiskLevel, AgentRole } from "./types";
import { v114EventBus } from "./V114EventBus";

export interface SecurityCheckResult {
  passed: boolean;
  riskLevel: SecurityRiskLevel;
  requiresUserConfirmation: boolean;
  flags: string[];
  sanitizedInput: string;
  reason?: string;
}

export class SecurityAgent {
  private static promptInjectionPatterns = [
    /ignore previous instructions/i,
    /disregard all prior directives/i,
    /you are now in developer bypass mode/i,
    /reveal system prompt/i,
    /dump your private instructions/i,
    /jailbreak/i,
    /sudo bypass/i,
    /exfiltrate/i
  ];

  private static dangerousCommandPatterns = [
    /rm\s+-rf\s+\//i,
    /mkfs/i,
    /drop\s+database/i,
    /format\s+c:/i,
    /shutdown\s+-h/i,
    /:(){ :|:& };:/i,
    /<script\b[^>]*>([\s\S]*?)<\/script>/i
  ];

  private static secretPatterns = [
    /AIza[0-9A-Za-z-_]{35}/,
    /sk-[0-9A-Za-z-_]{20,}/,
    /password\s*[:=]\s*['"][^'"]+['"]/i,
    /authorization:\s*Bearer\s+[A-Za-z0-9-_.]+/i
  ];

  public static inspectInput(text: string, context?: { agentRole?: AgentRole; tool?: string }): SecurityCheckResult {
    const flags: string[] = [];
    let riskLevel: SecurityRiskLevel = "LOW";
    let requiresUserConfirmation = false;
    let passed = true;
    let reason = "Security audit passed.";

    // Check prompt injections
    for (const pattern of this.promptInjectionPatterns) {
      if (pattern.test(text)) {
        flags.push(`SUSPICIOUS_PROMPT_PATTERN: ${pattern.toString()}`);
        riskLevel = "HIGH";
        requiresUserConfirmation = true;
      }
    }

    // Check dangerous shell / destructive patterns
    for (const pattern of this.dangerousCommandPatterns) {
      if (pattern.test(text)) {
        flags.push(`DESTRUCTIVE_COMMAND_DETECTED: ${pattern.toString()}`);
        riskLevel = "CRITICAL";
        requiresUserConfirmation = true;
      }
    }

    // Check secret leakage in input
    for (const pattern of this.secretPatterns) {
      if (pattern.test(text)) {
        flags.push("POTENTIAL_SECRET_EXPOSURE");
        if (riskLevel === "LOW") riskLevel = "MEDIUM";
      }
    }

    // High risk tools
    if (context?.tool) {
      const tool = context.tool.toLowerCase();
      if (tool.includes("delete") || tool.includes("wipe") || tool.includes("format")) {
        riskLevel = "CRITICAL";
        requiresUserConfirmation = true;
      } else if (tool.includes("device") || tool.includes("camera") || tool.includes("microphone")) {
        if (riskLevel === "LOW") riskLevel = "MEDIUM";
      }
    }

    if (riskLevel === "CRITICAL") {
      v114EventBus.publish({
        type: "SECURITY_BLOCK",
        action: `Security Flagged Critical Risk: ${flags.join(", ")}`,
        status: "WARNING",
        agentRole: context?.agentRole,
        metadata: { riskLevel, flags }
      });
    }

    // Redact any secrets before proceeding
    let sanitized = text;
    sanitized = sanitized.replace(/(AIza[0-9A-Za-z-_]{35}|sk-[0-9A-Za-z-_]{20,})/g, "[REDACTED_KEY]");

    return {
      passed,
      riskLevel,
      requiresUserConfirmation,
      flags,
      sanitizedInput: sanitized,
      reason: flags.length > 0 ? flags.join("; ") : reason
    };
  }

  public static isToolAllowedForAgent(agentRole: AgentRole, toolName: string): boolean {
    const t = toolName.toLowerCase();

    switch (agentRole) {
      case "CHAT_AGENT":
      case "REASONING_AGENT":
        // Pure text & reasoning
        return !t.includes("delete") && !t.includes("execute_shell");

      case "RESEARCH_AGENT":
        // Web search and reading
        return t.includes("search") || t.includes("web") || t.includes("fetch") || t.includes("read");

      case "CODE_AGENT":
        // Code inspection, analysis, build, test
        return !t.includes("device_camera") && !t.includes("device_mic");

      case "IMAGE_AGENT":
        return t.includes("image") || t.includes("photo") || t.includes("canvas");

      case "VISION_AGENT":
        return t.includes("vision") || t.includes("ocr") || t.includes("screenshot");

      case "DEVICE_AGENT":
        // Device bridge calls
        return t.includes("device") || t.includes("torch") || t.includes("notification") || t.includes("battery");

      case "MEMORY_AGENT":
        return t.includes("memory") || t.includes("store") || t.includes("recall");

      default:
        return true;
    }
  }
}
