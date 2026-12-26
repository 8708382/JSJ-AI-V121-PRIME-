/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.5 — Safe Change Deployment Engine Types
 */

export interface FileChange {
  path: string;
  operation: "create" | "update" | "delete";
  before?: string;
  after?: string;
  risk: "low" | "medium" | "high";
}

export interface ChangeSet {
  id: string;
  taskId: string;
  userId: string;

  status:
    | "draft"
    | "simulating"
    | "testing"
    | "awaiting_approval"
    | "approved"
    | "applying"
    | "verifying"
    | "completed"
    | "rolled_back"
    | "failed";

  changes: FileChange[];

  validationScore: number;
  testingGatesPassed: string;

  snapshotId?: string;
  approvalHash?: string;

  // Feature 1: ChangeSet Version Lock
  isVersionLocked?: boolean;

  // Feature 2: Canary Deployment Mode
  canaryModeEnabled?: boolean;
  canaryTrafficPercent?: number;

  expectedImpact?: {
    reRenderReduction: string;
    regressionsDetected: number;
    testingGates: string;
    latencyDelta: string;
  };

  diffSummary?: string;
  diffPreview?: string;
  affectedFiles?: string[];

  approvedAt?: Date;
  appliedAt?: Date;
  rolledBackAt?: Date;
  createdAt: Date;
}

export interface SystemSnapshotData {
  id: string;
  changeSetId: string;
  userId: string;
  createdAt: Date;
  projectState: {
    branch: string;
    commitHash: string;
    activeComponents: string[];
  };
  changedFileHashes: Record<string, string>;
  dependencyState: Record<string, string>;
  environmentMetadata: {
    nodeEnv: string;
    runtimeVersion: string;
    timestamp: number;
  };
  databaseMigrationState?: string;
}

export interface DeploymentEvent {
  type:
    | "deployment.started"
    | "deployment.snapshot.created"
    | "deployment.applying"
    | "deployment.testing"
    | "deployment.verifying"
    | "deployment.completed"
    | "deployment.rollback"
    | "deployment.health.alert";
  changeSetId: string;
  payload?: any;
  timestamp: number;
}
