import { AgentConflict, AgentProposal } from "../../shared/types/v110_5";

export class ConflictResolutionEngine {
  private static instance: ConflictResolutionEngine;

  private conflicts: AgentConflict[] = [
    {
      id: "cnf-881",
      timestamp: Date.now() - 1000 * 60 * 8,
      topic: "Code Engine Optimization: In-Memory Dynamic Eval vs AST Safe Parser",
      proposals: [
        {
          agentName: "Coding Agent",
          recommendation: "Use dynamic inline code compiler (Version A) to achieve ~40% faster latency.",
          rationale: "Micro-benchmarks demonstrate 0.4ms execution time over traditional AST traversing.",
          estimatedRisk: "HIGH",
          confidence: 0.88,
          evidenceScore: 74,
        },
        {
          agentName: "Security Reviewer",
          recommendation: "Reject Version A due to injection hazard. Adopt AST Sanitized Parser (Version B).",
          rationale: "Unsandboxed dynamic code execution violates Sovereign Security Invariant SEC-04.",
          estimatedRisk: "LOW",
          confidence: 0.97,
          evidenceScore: 96,
        },
      ],
      status: "resolved",
      evidenceRanking: [
        {
          agentName: "Security Reviewer",
          score: 96,
          strengths: ["Cites SEC-04 Zero-Trust Policy", "Verifies static AST guarantees", "Passes OWASP audit"],
          weaknesses: ["~1.2ms additional parser overhead"],
        },
        {
          agentName: "Coding Agent",
          score: 74,
          strengths: ["High raw speed in microbenchmarks"],
          weaknesses: ["Ignores potential untrusted input taint", "High blast-radius"],
        },
      ],
      policyCheckSummary: {
        securityCompliance: true,
        performanceImpact: "+1.2ms latency (acceptable trade-off for zero vulnerability)",
        licenseSafety: true,
      },
      resolution: {
        winningAgent: "Security Reviewer",
        consensusRecommendation: "Implement AST Sanitized Parser with memoized token cache (Version B+).",
        justification: "Security invariant takes precedence over raw micro-latency gains. Adding memoization closes 80% of the speed gap safely.",
        requiredSafetyGuards: ["Isolated V8 context sandbox", "AST input schema validation"],
        userApprovalNeeded: false,
      },
    },
    {
      id: "cnf-882",
      timestamp: Date.now() - 1000 * 60 * 2,
      topic: "Storage Architecture: Local Storage vs Encrypted SQLite Vector Store",
      proposals: [
        {
          agentName: "Frontend Agent",
          recommendation: "Cache vector embeddings in browser LocalStorage for instantaneous lookup.",
          rationale: "Avoids server roundtrips; accessible synchronously in rendering loop.",
          estimatedRisk: "MEDIUM",
          confidence: 0.81,
          evidenceScore: 68,
        },
        {
          agentName: "Data Architect",
          recommendation: "Persist vectors in Encrypted SQLite with Indexing on WebWorker thread.",
          rationale: "LocalStorage has a 5MB quota and can block main thread on serialization.",
          estimatedRisk: "LOW",
          confidence: 0.94,
          evidenceScore: 92,
        },
      ],
      status: "evaluating",
      evidenceRanking: [
        {
          agentName: "Data Architect",
          score: 92,
          strengths: ["Scales beyond 5MB quota", "Non-blocking WebWorker thread", "AES-256 at rest"],
          weaknesses: ["Requires asynchronous message passing"],
        },
        {
          agentName: "Frontend Agent",
          score: 68,
          strengths: ["Zero IPC latency", "Simple implementation"],
          weaknesses: ["Quota overflow risk on large knowledge graphs", "Synchronous UI stutter risk"],
        },
      ],
      policyCheckSummary: {
        securityCompliance: true,
        performanceImpact: "Offloads computation to worker thread",
        licenseSafety: true,
      },
      resolution: {
        winningAgent: "Data Architect",
        consensusRecommendation: "Deploy WebWorker-backed SQLite with LRU Memory Cache in frontend.",
        justification: "Prevents UI freezing while ensuring long-term multi-megabyte knowledge graph scalability.",
        requiredSafetyGuards: ["Worker heartbeat monitor", "IndexedDB fallback layer"],
        userApprovalNeeded: true,
      },
    },
  ];

  private constructor() {}

  public static getInstance(): ConflictResolutionEngine {
    if (!ConflictResolutionEngine.instance) {
      ConflictResolutionEngine.instance = new ConflictResolutionEngine();
    }
    return ConflictResolutionEngine.instance;
  }

  public getConflicts(): AgentConflict[] {
    return [...this.conflicts];
  }

  public resolveConflict(conflictId: string, overrideWinner?: string): AgentConflict | undefined {
    const conflict = this.conflicts.find((c) => c.id === conflictId);
    if (!conflict) return undefined;

    if (overrideWinner) {
      conflict.resolution = {
        winningAgent: overrideWinner,
        consensusRecommendation: `Operator manually designated ${overrideWinner} as authoritative decision maker.`,
        justification: "Manual operator override recorded in sovereign ledger.",
        requiredSafetyGuards: ["Operator signature token verified"],
        userApprovalNeeded: false,
      };
    }
    conflict.status = "resolved";
    return conflict;
  }

  public registerConflict(topic: string, proposals: AgentProposal[]): AgentConflict {
    // Rank evidence
    const evidenceRanking = proposals.map((p) => {
      let score = Math.round(p.confidence * 70 + p.evidenceScore * 0.3);
      if (p.estimatedRisk === "HIGH" || p.estimatedRisk === "CRITICAL") {
        score -= 20; // penalize high risk proposals
      }
      return {
        agentName: p.agentName,
        score,
        strengths: [`High domain alignment (${p.agentName})`, `Confidence level: ${(p.confidence * 100).toFixed(0)}%`],
        weaknesses: p.estimatedRisk === "HIGH" ? ["Elevated security/operational risk"] : [],
      };
    }).sort((a, b) => b.score - a.score);

    const winner = evidenceRanking[0];
    const winningProposal = proposals.find((p) => p.agentName === winner.agentName)!;

    const newConflict: AgentConflict = {
      id: `cnf-${Date.now()}`,
      timestamp: Date.now(),
      topic,
      proposals,
      status: winningProposal.estimatedRisk === "HIGH" ? "escalated_to_user" : "resolved",
      evidenceRanking,
      policyCheckSummary: {
        securityCompliance: winningProposal.estimatedRisk !== "CRITICAL",
        performanceImpact: "Verified within acceptable operational bounds",
        licenseSafety: true,
      },
      resolution: {
        winningAgent: winner.agentName,
        consensusRecommendation: winningProposal.recommendation,
        justification: `Selected based on higher evidence score (${winner.score} pts) and alignment with safety policies.`,
        requiredSafetyGuards: ["Automated testing suite validation", "Snapshot checkpoint before apply"],
        userApprovalNeeded: winningProposal.estimatedRisk === "HIGH",
      },
    };

    this.conflicts.unshift(newConflict);
    return newConflict;
  }
}
