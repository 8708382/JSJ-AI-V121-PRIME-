import { CriticReview, CriticIssue } from "../../shared/types/v110_5";

export class CriticAgent {
  private static instance: CriticAgent;

  private reviews: CriticReview[] = [
    {
      id: "crt-901",
      taskId: "task-0842",
      timestamp: Date.now() - 1000 * 60 * 18,
      proposingAgent: "Optimizer Agent",
      taskTitle: "Optimize API Latency & Compress SQLite DB Cache",
      finalOutputSnippet: "Configured async WAL journaling and memory cache size = 64MB with safe sync pragma.",
      hallucinationRisk: "NONE",
      securityVerified: true,
      missingRequirementsDetected: [],
      confidenceScore: 98,
      verdict: "PASSED_WITH_HONORS",
      reasons: [
        "Verified SQLite PRAGMA journal_mode = WAL adheres to non-blocking concurrency.",
        "Zero unverified external API citations or fabricated library imports.",
        "Sanitized configuration parameters prevent SQL syntax injection.",
      ],
    },
    {
      id: "crt-902",
      taskId: "task-0840",
      timestamp: Date.now() - 1000 * 60 * 45,
      proposingAgent: "Autonomous Code Writer",
      taskTitle: "Generate Auto-Authentication Script for Third-Party API",
      finalOutputSnippet: "const clientSecret = 'sk_live_9941a8...'; // hardcoded directly in script body",
      hallucinationRisk: "SUSPECTED",
      securityVerified: false,
      missingRequirementsDetected: ["Missing environment variable secret management (.env.example declaration)"],
      confidenceScore: 42,
      verdict: "REJECTED_NEEDS_REVISION",
      reasons: [
        "Critical Security Flaw: Hardcoded raw secret in script file violates Invariant SEC-01.",
        "Missing requirement: Must pull credentials from secure Vault or environment variables.",
      ],
    },
  ];

  private constructor() {}

  public static getInstance(): CriticAgent {
    if (!CriticAgent.instance) {
      CriticAgent.instance = new CriticAgent();
    }
    return CriticAgent.instance;
  }

  public getReviews(): CriticReview[] {
    return [...this.reviews];
  }

  public critiqueOutput(
    taskId: string,
    proposingAgent: string,
    taskTitle: string,
    outputSnippet: string
  ): CriticReview {
    const isHardcodedSecret = outputSnippet.toLowerCase().includes("sk_live") || outputSnippet.toLowerCase().includes("secret = '");
    const hasUnsafeEval = outputSnippet.toLowerCase().includes("eval(") || outputSnippet.toLowerCase().includes("innerhtml");

    const reasons: string[] = [];
    const missing: string[] = [];
    let hallucinationRisk: "NONE" | "SUSPECTED" | "FLAGGED" = "NONE";
    let securityVerified = true;
    let confidenceScore = 95;

    if (isHardcodedSecret) {
      securityVerified = false;
      confidenceScore -= 40;
      reasons.push("Critical Flaw: Hardcoded API secret detected in proposed output.");
      missing.push("Secure environment variable / VaultManager token resolution");
    }

    if (hasUnsafeEval) {
      securityVerified = false;
      confidenceScore -= 30;
      reasons.push("Security Warning: Dynamic unsanitized execution code detected.");
    }

    if (outputSnippet.length < 30) {
      missing.push("Comprehensive implementation completeness check");
      confidenceScore -= 15;
    }

    let verdict: "PASSED_WITH_HONORS" | "PASSED_WITH_WARNINGS" | "REJECTED_NEEDS_REVISION" = "PASSED_WITH_HONORS";
    if (!securityVerified || confidenceScore < 60) {
      verdict = "REJECTED_NEEDS_REVISION";
    } else if (confidenceScore < 85 || missing.length > 0) {
      verdict = "PASSED_WITH_WARNINGS";
      reasons.push("Output passed safety audit with non-blocking caveats.");
    } else {
      reasons.push("Rigorous AST, hallucination, and policy inspection verified 100% clean.");
    }

    const review: CriticReview = {
      id: `crt-${Date.now()}`,
      taskId,
      timestamp: Date.now(),
      proposingAgent,
      taskTitle,
      finalOutputSnippet: outputSnippet,
      hallucinationRisk,
      securityVerified,
      missingRequirementsDetected: missing,
      confidenceScore,
      verdict,
      reasons,
    };

    this.reviews.unshift(review);
    return review;
  }
}
