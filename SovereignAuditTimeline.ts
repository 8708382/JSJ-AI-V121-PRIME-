import { SovereignAuditRecord } from "../../shared/types/v110_5";

export class SovereignAuditTimeline {
  private static instance: SovereignAuditTimeline;

  private records: SovereignAuditRecord[] = [
    {
      id: "aud-001",
      timestamp: Date.now() - 1000 * 60 * 35,
      isoTime: new Date(Date.now() - 1000 * 60 * 35).toLocaleTimeString(),
      initiator: "Sovereign Operator",
      agent: "CognitiveControlPlane",
      actionSummary: "Cognitive Control Plane initialized with full safety policy guards.",
      permissionState: "sandbox_fs=true, network_live=true, production_write=gated",
      beforeStateHash: "0000000000000000",
      afterStateHash: "a18ef902b4c104e7",
      recordHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      previousRecordHash: "0000000000000000",
      resultStatus: "SUCCESS",
      sanitized: true,
    },
    {
      id: "aud-002",
      timestamp: Date.now() - 1000 * 60 * 25,
      isoTime: new Date(Date.now() - 1000 * 60 * 25).toLocaleTimeString(),
      initiator: "AutonomousTestingLab",
      agent: "SecurityAuditor",
      toolUsed: "static_ast_analyzer",
      actionSummary: "Completed 5-stage verification suite on router circuit breaker.",
      permissionState: "sandbox_fs=true, network_live=true",
      beforeStateHash: "a18ef902b4c104e7",
      afterStateHash: "9f82d1c7e6b04a91",
      recordHash: "7d1a2f4c8b9e0134a654921bce471029481adbf74032a4e120194bcde1029481",
      previousRecordHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      resultStatus: "SUCCESS",
      sanitized: true,
    },
    {
      id: "aud-003",
      timestamp: Date.now() - 1000 * 60 * 12,
      isoTime: new Date(Date.now() - 1000 * 60 * 12).toLocaleTimeString(),
      initiator: "ConflictDetector",
      agent: "ConflictResolutionEngine",
      toolUsed: "evidence_ranker",
      actionSummary: "Arbitrated conflict between Coding Agent and Security Reviewer on AST parser.",
      permissionState: "policy_check=enforced",
      beforeStateHash: "9f82d1c7e6b04a91",
      afterStateHash: "c41092ab71e49051",
      recordHash: "4b9e0134a654921bce471029481adbf74032a4e120194bcde10294817d1a2f4c",
      previousRecordHash: "7d1a2f4c8b9e0134a654921bce471029481adbf74032a4e120194bcde1029481",
      resultStatus: "SUCCESS",
      sanitized: true,
    },
    {
      id: "aud-004",
      timestamp: Date.now() - 1000 * 60 * 4,
      isoTime: new Date(Date.now() - 1000 * 60 * 4).toLocaleTimeString(),
      initiator: "Sovereign Operator",
      agent: "AutonomousTestingLab",
      actionSummary: "Approved production promote for router optimization change.",
      permissionState: "human_operator_signed=true",
      beforeStateHash: "c41092ab71e49051",
      afterStateHash: "d83017fa42be9102",
      recordHash: "8b9e0134a654921bce471029481adbf74032a4e120194bcde10294817d1a2f4c",
      previousRecordHash: "4b9e0134a654921bce471029481adbf74032a4e120194bcde10294817d1a2f4c",
      resultStatus: "SUCCESS",
      sanitized: true,
    },
  ];

  private constructor() {}

  public static getInstance(): SovereignAuditTimeline {
    if (!SovereignAuditTimeline.instance) {
      SovereignAuditTimeline.instance = new SovereignAuditTimeline();
    }
    return SovereignAuditTimeline.instance;
  }

  public getRecords(): SovereignAuditRecord[] {
    return [...this.records];
  }

  public appendRecord(
    initiator: string,
    agent: string,
    actionSummary: string,
    permissionState: string,
    resultStatus: "SUCCESS" | "BLOCKED" | "FAILED" | "REVERTED" = "SUCCESS",
    toolUsed?: string
  ): SovereignAuditRecord {
    // Sanitize any accidental secrets
    const sanitizedAction = actionSummary
      .replace(/sk-[a-zA-Z0-9_-]{20,}/g, "[REDACTED_API_KEY]")
      .replace(/AIza[a-zA-Z0-9_-]{20,}/g, "[REDACTED_GEMINI_KEY]");

    const prevRecord = this.records[0];
    const prevHash = prevRecord ? prevRecord.recordHash : "0000000000000000";
    const timestamp = Date.now();
    const beforeStateHash = prevRecord ? prevRecord.afterStateHash : "a18ef902b4c104e7";
    const afterStateHash = Math.random().toString(36).substring(2, 18);
    const recordHash = `${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`;

    const record: SovereignAuditRecord = {
      id: `aud-${timestamp}`,
      timestamp,
      isoTime: new Date(timestamp).toLocaleTimeString(),
      initiator,
      agent,
      toolUsed,
      actionSummary: sanitizedAction,
      permissionState,
      beforeStateHash,
      afterStateHash,
      recordHash,
      previousRecordHash: prevHash,
      resultStatus,
      sanitized: true,
    };

    this.records.unshift(record);
    if (this.records.length > 200) this.records.pop();
    return record;
  }

  public recordEvent(record: {
    initiator?: string;
    agent?: string;
    actionSummary?: string;
    permissionState?: string;
    resultStatus?: "SUCCESS" | "BLOCKED" | "FAILED" | "REVERTED";
    toolUsed?: string;
    beforeStateHash?: string;
    afterStateHash?: string;
    [key: string]: any;
  }): SovereignAuditRecord {
    return this.appendRecord(
      record.initiator || "SovereignMesh",
      record.agent || "MeshOS",
      record.actionSummary || "Sovereign Mesh event logged",
      record.permissionState || "mesh_trust=enforced",
      record.resultStatus || "SUCCESS",
      record.toolUsed
    );
  }
}
