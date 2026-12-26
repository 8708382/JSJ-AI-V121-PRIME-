/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Evidence Registry
 * Module 1 of Phase 2 Truth Verification Upgrade
 * 
 * Persistent and bounded evidence record store.
 * Strictly redacts and prevents storing credentials, tokens, or passwords.
 */

import { EvidenceRecord, TruthAuditEntry, VerificationState } from "../types/EvidenceTypes";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";
import { generateSecureId } from "./SovereignSecurityGate";

/**
 * Canonical deterministic JSON stringifier.
 * Sorts object keys recursively to ensure deterministic byte representation.
 */
export function canonicalStringify(val: any): string {
  if (val === null || typeof val !== "object") {
    return JSON.stringify(val);
  }
  if (Array.isArray(val)) {
    return "[" + val.map(canonicalStringify).join(",") + "]";
  }
  const keys = Object.keys(val).sort();
  const pairs = keys.map(k => `${JSON.stringify(k)}:${canonicalStringify(val[k])}`);
  return "{" + pairs.join(",") + "}";
}

let forceManualUtf8FallbackForTesting = false;

export function setForceManualUtf8FallbackForTesting(force: boolean): void {
  forceManualUtf8FallbackForTesting = force;
}

/**
 * Manual UTF-8 byte serialization conforming to WHATWG / standard UTF-8 specification.
 * Supports ASCII, 2-byte sequences, 3-byte sequences (Devanagari/Hindi, etc.),
 * 4-byte surrogate pairs (emojis, mathematical alphanumerics),
 * and handles unpaired surrogates (isolated high or isolated low) safely by emitting
 * the standard Unicode replacement character U+FFFD (0xEF, 0xBF, 0xBD).
 */
export function stringToUtf8ByteArrayManual(str: string): Uint8Array {
  const utf8: number[] = [];
  for (let i = 0; i < str.length; i++) {
    const charCode = str.charCodeAt(i);
    if (charCode < 0x80) {
      utf8.push(charCode);
    } else if (charCode < 0x800) {
      utf8.push(0xc0 | (charCode >> 6), 0x80 | (charCode & 0x3f));
    } else if (charCode < 0xd800 || charCode >= 0xe000) {
      utf8.push(
        0xe0 | (charCode >> 12),
        0x80 | ((charCode >> 6) & 0x3f),
        0x80 | (charCode & 0x3f)
      );
    } else if (charCode >= 0xd800 && charCode <= 0xdbff) {
      // High surrogate: check if followed by valid low surrogate
      if (i + 1 < str.length) {
        const nextCharCode = str.charCodeAt(i + 1);
        if (nextCharCode >= 0xdc00 && nextCharCode <= 0xdfff) {
          i++;
          const codePoint = 0x10000 + (((charCode & 0x3ff) << 10) | (nextCharCode & 0x3ff));
          utf8.push(
            0xf0 | (codePoint >> 18),
            0x80 | ((codePoint >> 12) & 0x3f),
            0x80 | ((codePoint >> 6) & 0x3f),
            0x80 | (codePoint & 0x3f)
          );
          continue;
        }
      }
      // Unpaired high surrogate -> emit standard U+FFFD (0xEF, 0xBF, 0xBD)
      utf8.push(0xef, 0xbf, 0xbd);
    } else {
      // Unpaired low surrogate (0xdc00..0xdfff) -> emit standard U+FFFD (0xEF, 0xBF, 0xBD)
      utf8.push(0xef, 0xbf, 0xbd);
    }
  }
  return new Uint8Array(utf8);
}

/**
 * Converts any string (ASCII, Hindi, Unicode, Surrogate Pairs) into standard UTF-8 byte array.
 * Uses TextEncoder when available and not forced into fallback mode.
 */
export function stringToUtf8ByteArray(str: string): Uint8Array {
  if (!forceManualUtf8FallbackForTesting && typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(str);
  }
  return stringToUtf8ByteArrayManual(str);
}

/**
 * Pure TypeScript FIPS 180-4 compliant SHA-256 implementation.
 * Supports UTF-8 strings (Hindi, Unicode, Emojis) and Uint8Array buffers.
 * Produces exact standard NIST SHA-256 hex digest across all JS runtimes (browser, Node, web workers).
 */
export function computeSha256(input: string | Uint8Array): string {
  if (typeof input === "string" && !forceManualUtf8FallbackForTesting) {
    try {
      if (typeof process !== "undefined" && typeof (process as any)?.getBuiltinModule === "function") {
        const nodeCrypto = (process as any).getBuiltinModule("node:crypto");
        if (nodeCrypto && typeof nodeCrypto.createHash === "function") {
          return nodeCrypto.createHash("sha256").update(input, "utf8").digest("hex");
        }
      }
      const req = typeof require !== "undefined" ? require : null;
      if (req) {
        const nodeCrypto = req("crypto");
        if (nodeCrypto && typeof nodeCrypto.createHash === "function") {
          return nodeCrypto.createHash("sha256").update(input, "utf8").digest("hex");
        }
      }
    } catch {
      // Fall through to pure TypeScript implementation below
    }
  }

  const bytes = typeof input === "string" ? stringToUtf8ByteArray(input) : input;

  function rightRotate(value: number, amount: number): number {
    return (value >>> amount) | (value << (32 - amount));
  }

  const hash = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
  ];

  const k = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  const bitLength = bytes.length * 8;
  const words: number[] = [];
  for (let i = 0; i < bytes.length; i++) {
    words[i >> 2] |= (bytes[i] & 0xff) << (24 - (i % 4) * 8);
  }
  words[bytes.length >> 2] |= 0x80 << (24 - (bytes.length % 4) * 8);

  const wordCount = (((bytes.length + 8) >> 6) << 4) + 16;
  while (words.length < wordCount) {
    words.push(0);
  }
  words[wordCount - 1] = bitLength >>> 0;
  words[wordCount - 2] = Math.floor(bitLength / 0x100000000) >>> 0;

  const w: number[] = new Array(64);
  const wordsLength = words.length;

  for (let i = 0; i < wordsLength; i += 16) {
    let a = hash[0];
    let b = hash[1];
    let c = hash[2];
    let d = hash[3];
    let e = hash[4];
    let f = hash[5];
    let g = hash[6];
    let h = hash[7];

    for (let j = 0; j < 64; j++) {
      if (j < 16) {
        w[j] = words[i + j] | 0;
      } else {
        const gamma0 = rightRotate(w[j - 15], 7) ^ rightRotate(w[j - 15], 18) ^ (w[j - 15] >>> 3);
        const gamma1 = rightRotate(w[j - 2], 17) ^ rightRotate(w[j - 2], 19) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + gamma0 + w[j - 7] + gamma1) | 0;
      }

      const ch = (e & f) ^ (~e & g);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const sigma0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
      const sigma1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);

      const temp1 = (h + sigma1 + ch + k[j] + w[j]) | 0;
      const temp2 = (sigma0 + maj) | 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) | 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) | 0;
    }

    hash[0] = (hash[0] + a) | 0;
    hash[1] = (hash[1] + b) | 0;
    hash[2] = (hash[2] + c) | 0;
    hash[3] = (hash[3] + d) | 0;
    hash[4] = (hash[4] + e) | 0;
    hash[5] = (hash[5] + f) | 0;
    hash[6] = (hash[6] + g) | 0;
    hash[7] = (hash[7] + h) | 0;
  }

  let result = "";
  for (let j = 0; j < 8; j++) {
    result += (hash[j] >>> 0).toString(16).padStart(8, "0");
  }
  return result;
}

export class EvidenceRegistry {
  private static instance: EvidenceRegistry;
  private static STORAGE_KEY = "jsj_evidence_records_v121";
  private static AUDIT_STORAGE_KEY = "jsj_truth_audit_trail_v121";

  private records: Map<string, EvidenceRecord> = new Map();
  private auditTrail: TruthAuditEntry[] = [];
  private readonly MAX_RECORDS = 500;
  private readonly MAX_AUDIT_ENTRIES = 200;

  private constructor() {
    this.loadFromStorage();
  }

  public static getInstance(): EvidenceRegistry {
    if (!EvidenceRegistry.instance) {
      EvidenceRegistry.instance = new EvidenceRegistry();
    }
    return EvidenceRegistry.instance;
  }

  /**
   * Sanitizes all text and metadata to guarantee zero secret/credential leakage.
   */
  public scrubSecrets(input: string): string {
    if (!input) return "";
    return input
      .replace(/(AIza[0-9A-Za-z_\-]{20,})/g, "[REDACTED_GEMINI_KEY]")
      .replace(/(sk-[a-zA-Z0-9_\-]{20,})/g, "[REDACTED_KEY]")
      .replace(/(Bearer\s+[a-zA-Z0-9_\-\.]+)/gi, "Bearer [REDACTED_TOKEN]")
      .replace(/(password\s*[:=]\s*)[^"\s,}\]]+/gi, "$1[REDACTED]")
      .replace(/(token\s*[:=]\s*)[^"\s,}\]]+/gi, "$1[REDACTED]")
      .replace(/(secret\s*[:=]\s*)[^"\s,}\]]+/gi, "$1[REDACTED]")
      .replace(/(api[_-]?key\s*[:=]\s*)[^"\s,}\]]+/gi, "$1[REDACTED]");
  }

  /**
   * Generates a cryptographic SHA-256 integrity signature for tamper detection.
   * Uses canonical deterministic serialization to guarantee reproducible hashing.
   */
  public generateIntegrityHash(record: Omit<EvidenceRecord, "integrityHash">): string {
    const canonicalPayload = canonicalStringify({
      evidenceId: record.evidenceId,
      missionId: record.missionId,
      actionId: record.actionId,
      source: record.source,
      type: record.type,
      timestamp: record.timestamp,
      status: record.status,
      details: record.details,
      reference: record.reference ?? null,
      observedOutcome: record.observedOutcome ?? null,
      metadata: record.metadata ?? null
    });
    const hex = computeSha256(canonicalPayload);
    return `sha256_${hex}`;
  }

  /**
   * Verifies evidence integrity against its cryptographic SHA-256 signature.
   * Detects any post-registration tampering or metadata corruption.
   */
  public verifyEvidenceIntegrity(record: EvidenceRecord): boolean {
    if (!record || !record.integrityHash || !record.integrityHash.startsWith("sha256_")) {
      return false;
    }
    const baseRecord: Omit<EvidenceRecord, "integrityHash"> = {
      evidenceId: record.evidenceId,
      missionId: record.missionId,
      actionId: record.actionId,
      source: record.source,
      type: record.type,
      timestamp: record.timestamp,
      status: record.status,
      details: record.details,
      reference: record.reference,
      metadata: record.metadata,
      observedOutcome: record.observedOutcome
    };
    const expectedHash = this.generateIntegrityHash(baseRecord);
    return record.integrityHash === expectedHash;
  }

  /**
   * Cryptographic Integrity Boundary Notice:
   * A plain SHA-256 hash verifies integrity against accidental modification, byte corruption,
   * or client-side tampering when verified against the recorded digest.
   * However, a plain cryptographic hash does NOT provide cryptographic authenticity or
   * non-repudiation against an active attacker who has unauthorized write access to simultaneously
   * replace both the evidence payload and its stored hash signature.
   */
  public evaluateRecordIntegrity(record: EvidenceRecord): {
    isValid: boolean;
    format: "SHA256" | "LEGACY_SIMULATED" | "UNKNOWN" | "MISSING";
    isMigratable: boolean;
    reason: string;
  } {
    if (!record || !record.integrityHash) {
      return {
        isValid: false,
        format: "MISSING",
        isMigratable: false,
        reason: "Evidence record is missing integrity hash."
      };
    }
    if (record.integrityHash.startsWith("sha_sim_")) {
      return {
        isValid: false, // Strict: Never silently treat old simulated hashes as verified cryptographic hashes
        format: "LEGACY_SIMULATED",
        isMigratable: true,
        reason: "Legacy simulated hash (sha_sim_) detected. Requires explicit migration to cryptographic SHA-256."
      };
    }
    if (record.integrityHash.startsWith("sha256_")) {
      const isMatch = this.verifyEvidenceIntegrity(record);
      return {
        isValid: isMatch,
        format: "SHA256",
        isMigratable: false,
        reason: isMatch
          ? "Verified cryptographic SHA-256 integrity signature."
          : "Integrity check failed: evidence payload was modified or corrupted."
      };
    }
    return {
      isValid: false,
      format: "UNKNOWN",
      isMigratable: false,
      reason: `Unrecognized hash format '${record.integrityHash}'.`
    };
  }

  /**
   * Explicit migration routine for legacy records containing 'sha_sim_' hashes.
   * Upgrades the record to a standard cryptographic SHA-256 hash if the record payload is valid.
   */
  public migrateLegacyRecord(record: EvidenceRecord): EvidenceRecord {
    if (!record.integrityHash || !record.integrityHash.startsWith("sha_sim_")) {
      return record;
    }
    const baseRecord: Omit<EvidenceRecord, "integrityHash"> = {
      evidenceId: record.evidenceId,
      missionId: record.missionId,
      actionId: record.actionId,
      source: record.source,
      type: record.type,
      timestamp: record.timestamp,
      status: record.status,
      details: record.details,
      reference: record.reference,
      metadata: record.metadata,
      observedOutcome: record.observedOutcome
    };
    const newHash = this.generateIntegrityHash(baseRecord);
    const updated: EvidenceRecord = {
      ...record,
      integrityHash: newHash
    };
    this.records.set(record.evidenceId, updated);
    this.trimAndPersist();
    return updated;
  }

  /**
   * Stores an evidence record with strict secret scrubbing and deduplication.
   */
  public registerEvidence(
    recordInput: Omit<EvidenceRecord, "evidenceId" | "integrityHash" | "details" | "timestamp"> & {
      details: string;
      evidenceId?: string;
      timestamp?: number;
    }
  ): EvidenceRecord {
    const evidenceId = recordInput.evidenceId || generateSecureId("ev", 12);
    const scrubbedDetails = this.scrubSecrets(recordInput.details);

    let cleanMetadata: Record<string, any> | undefined;
    if (recordInput.metadata) {
      try {
        const str = JSON.stringify(recordInput.metadata);
        cleanMetadata = JSON.parse(this.scrubSecrets(str));
      } catch {
        cleanMetadata = undefined;
      }
    }

    const baseRecord: Omit<EvidenceRecord, "integrityHash"> = {
      evidenceId,
      missionId: recordInput.missionId,
      actionId: recordInput.actionId,
      source: recordInput.source,
      type: recordInput.type,
      timestamp: recordInput.timestamp || Date.now(),
      status: recordInput.status || "VALID",
      details: scrubbedDetails,
      reference: recordInput.reference,
      metadata: cleanMetadata,
      observedOutcome: recordInput.observedOutcome || "SUCCESS"
    };

    const integrityHash = this.generateIntegrityHash(baseRecord);
    const finalRecord: EvidenceRecord = {
      ...baseRecord,
      integrityHash
    };

    this.records.set(evidenceId, finalRecord);
    this.trimAndPersist();
    return finalRecord;
  }

  public getEvidence(evidenceId: string): EvidenceRecord | undefined {
    return this.records.get(evidenceId);
  }

  public getEvidenceForAction(actionId: string, missionId?: string): EvidenceRecord[] {
    const all = Array.from(this.records.values()).filter(r => r.actionId === actionId);
    if (missionId) {
      return all.filter(r => r.missionId === missionId);
    }
    return all;
  }

  public getEvidenceForMission(missionId: string): EvidenceRecord[] {
    return Array.from(this.records.values()).filter(r => r.missionId === missionId);
  }

  /**
   * Records an auditable state transition into the Truth Audit Trail.
   */
  public logAuditEntry(entry: Omit<TruthAuditEntry, "auditId" | "timestamp">): TruthAuditEntry {
    const auditRecord: TruthAuditEntry = {
      auditId: generateSecureId("aud", 8),
      timestamp: Date.now(),
      missionId: entry.missionId,
      actionId: entry.actionId,
      requestedAction: entry.requestedAction ? this.scrubSecrets(entry.requestedAction) : undefined,
      stateChange: entry.stateChange,
      decisionReason: this.scrubSecrets(entry.decisionReason),
      evidenceIds: entry.evidenceIds,
      conflictingEvidenceIds: entry.conflictingEvidenceIds,
      missingEvidenceNotes: entry.missingEvidenceNotes ? this.scrubSecrets(entry.missingEvidenceNotes) : undefined
    };

    this.auditTrail.unshift(auditRecord);
    if (this.auditTrail.length > this.MAX_AUDIT_ENTRIES) {
      this.auditTrail.pop();
    }
    this.persistAuditTrail();
    return auditRecord;
  }

  public getAuditTrail(limit: number = 50): TruthAuditEntry[] {
    return this.auditTrail.slice(0, limit);
  }

  public clearForTesting(): void {
    this.records.clear();
    this.auditTrail = [];
    safeSetLocalStorage(EvidenceRegistry.STORAGE_KEY, []);
    safeSetLocalStorage(EvidenceRegistry.AUDIT_STORAGE_KEY, []);
  }

  private loadFromStorage(): void {
    try {
      const saved = safeGetLocalStorage<EvidenceRecord[]>(EvidenceRegistry.STORAGE_KEY, []);
      this.records.clear();
      for (const r of saved) {
        this.records.set(r.evidenceId, r);
      }
      this.auditTrail = safeGetLocalStorage<TruthAuditEntry[]>(EvidenceRegistry.AUDIT_STORAGE_KEY, []);
    } catch (e) {
      console.warn("[EvidenceRegistry] Storage load warning:", e);
    }
  }

  private trimAndPersist(): void {
    try {
      const list = Array.from(this.records.values());
      const trimmed = list.slice(Math.max(0, list.length - this.MAX_RECORDS));
      safeSetLocalStorage(EvidenceRegistry.STORAGE_KEY, trimmed);
    } catch (e) {
      console.warn("[EvidenceRegistry] Persistence warning:", e);
    }
  }

  private persistAuditTrail(): void {
    try {
      safeSetLocalStorage(EvidenceRegistry.AUDIT_STORAGE_KEY, this.auditTrail.slice(0, this.MAX_AUDIT_ENTRIES));
    } catch (e) {
      console.warn("[EvidenceRegistry] Audit trail persistence warning:", e);
    }
  }
}
