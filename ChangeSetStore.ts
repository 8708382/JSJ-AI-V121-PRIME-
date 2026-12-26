/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.5 — Change Set Store with Version Lock Guard
 */

import { ChangeSet, FileChange } from "./SafeDeploymentTypes";
import crypto from "crypto";

export function hashChangeSet(changes: FileChange[]): string {
  const content = JSON.stringify(
    changes.map((c) => ({
      path: c.path,
      operation: c.operation,
      before: c.before || "",
      after: c.after || "",
      risk: c.risk,
    }))
  );
  return crypto.createHash("sha256").update(content).digest("hex");
}

export class ChangeSetStore {
  private static instance: ChangeSetStore;
  private changeSets: Map<string, ChangeSet> = new Map();

  private constructor() {
    this.seedDefaultChangeSet();
  }

  public static getInstance(): ChangeSetStore {
    if (!ChangeSetStore.instance) {
      ChangeSetStore.instance = new ChangeSetStore();
    }
    return ChangeSetStore.instance;
  }

  private seedDefaultChangeSet() {
    const defaultChanges: FileChange[] = [
      {
        path: "src/components/MainChatScreen.tsx",
        operation: "update",
        before: "const [sessions, setSessions] = useState<ChatSession[]>(initialSessions);",
        after: "const [sessions, setSessions] = useState<ChatSession[]>(initialSessions);\nconst activeSession = useMemo(() => sessions.find(s => s.id === currentSessionId), [sessions, currentSessionId]);",
        risk: "low",
      },
      {
        path: "src/components/chat/ChatMessagesList.tsx",
        operation: "update",
        before: "return messages.map(msg => <MessageItem key={msg.id} msg={msg} />);",
        after: "return <VirtualMessageList messages={messages} theme={theme} />;",
        risk: "low",
      },
      {
        path: "src/hooks/useV110Telemetry.ts",
        operation: "update",
        before: "useEffect(() => { subscribeAllEvents(setData); }, [setData]);",
        after: "useEffect(() => { return subscribeWithThrottling(setData, 100); }, []);",
        risk: "low",
      },
    ];

    const approvalHash = hashChangeSet(defaultChanges);

    const defaultChangeSet: ChangeSet = {
      id: "cs-v110-opt-1",
      taskId: "task-code-opt-1",
      userId: "operator-sohil",
      status: "awaiting_approval",
      changes: defaultChanges,
      validationScore: 99,
      testingGatesPassed: "5/5 passed",
      approvalHash,
      isVersionLocked: false,
      canaryModeEnabled: false,
      canaryTrafficPercent: 10,
      expectedImpact: {
        reRenderReduction: "-45%",
        regressionsDetected: 0,
        testingGates: "5/5 passed",
        latencyDelta: "-38%",
      },
      diffSummary: "+64 lines / -22 lines across 3 critical components",
      diffPreview: `@@ -42,15 +42,27 @@ export function MainChatScreen() {
-  const [sessions, setSessions] = useState<ChatSession[]>(initialSessions);
+  // V110.5 Optimized memoized session state
+  const [sessions, setSessions] = useState<ChatSession[]>(initialSessions);
+  const activeSession = useMemo(() => sessions.find(s => s.id === currentSessionId), [sessions, currentSessionId]);

@@ -128,12 +140,24 @@ export const ChatMessagesList = memo(({ messages, theme }: Props) => {
-  return messages.map(msg => <MessageItem key={msg.id} msg={msg} />);
+  // Eliminated unmemoized re-renders; memoized virtualized window
+  return <VirtualMessageList messages={messages} theme={theme} />;

@@ -89,8 +101,16 @@ export function useV110Telemetry() {
-  useEffect(() => { subscribeAllEvents(setData); }, [setData]);
+  // Stabilized event listener callback with LRU buffer
+  useEffect(() => { return subscribeWithThrottling(setData, 100); }, []);`,
      affectedFiles: [
        "src/components/MainChatScreen.tsx",
        "src/components/chat/ChatMessagesList.tsx",
        "src/hooks/useV110Telemetry.ts",
      ],
      createdAt: new Date(),
    };

    this.changeSets.set(defaultChangeSet.id, defaultChangeSet);
  }

  public async get(id: string): Promise<ChangeSet | undefined> {
    const cs = this.changeSets.get(id);
    return cs ? { ...cs } : undefined;
  }

  public async save(changeSet: ChangeSet): Promise<ChangeSet> {
    if (!changeSet.approvalHash && changeSet.changes) {
      changeSet.approvalHash = hashChangeSet(changeSet.changes);
    }
    this.changeSets.set(changeSet.id, { ...changeSet });
    return { ...changeSet };
  }

  /**
   * Update with Feature 1: ChangeSet Version Lock Guard
   */
  public async update(id: string, updates: Partial<ChangeSet>): Promise<ChangeSet> {
    const existing = this.changeSets.get(id);
    if (!existing) {
      throw new Error(`ChangeSet ${id} not found in store`);
    }

    // Version Lock Guard: If version is locked, changes cannot be tampered with
    if (existing.isVersionLocked && updates.changes) {
      const newHash = hashChangeSet(updates.changes);
      if (newHash !== existing.approvalHash) {
        throw new Error(
          `Version Lock Violation: ChangeSet ${id} is locked post-approval. Changes cannot be modified.`
        );
      }
    }

    const updated: ChangeSet = {
      ...existing,
      ...updates,
    };

    this.changeSets.set(id, updated);
    return { ...updated };
  }

  public async getAll(): Promise<ChangeSet[]> {
    return Array.from(this.changeSets.values()).map((c) => ({ ...c }));
  }
}

export const changeSetStore = ChangeSetStore.getInstance();
