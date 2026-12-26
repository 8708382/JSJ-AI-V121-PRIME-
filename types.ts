/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  status?: 'sending' | 'delivered' | 'failed';
  type?: 'text' | 'image';
  loading?: boolean;
  imageUrl?: string;
  prompt?: string;
  error?: string | null;
  containsImage?: string;
  language?: 'en' | 'hi' | 'ur';
  searchSources?: { title: string; url: string }[];
  attachedDocName?: string;
  isImageLoading?: boolean;
  imageProgressText?: string;
  imageStyle?: string;
  imageSize?: string;
  originalImagePrompt?: string;
  task?: {
    id: string;
    status: string;
    progress?: number;
    title?: string;
  };
  actions?: Array<{
    id: string;
    goal?: string;
    action?: string;
    reason?: string;
    expectedResult?: string;
    risk?: string;
    isReversible?: boolean;
    status?: string;
    parameters?: Record<string, any>;
    initiatingAgent?: string;
  }>;
  copilotPlan?: {
    goal: string;
    contextUnderstood: string;
    detectedBottlenecks: string[];
    plans: Array<{
      id: string;
      title: string;
      category: string;
      expectedImpact: string;
      complexity: string;
      risk: string;
      diffSummary: string;
    }>;
    selectedPlanId?: string;
    activeDiff?: string;
    stage?: string;
  };
  changeSet?: {
    id: string;
    title: string;
    status: string;
    validationScore: number;
    testingGatesPassed: string;
    expectedImpact: {
      reRenderReduction: string;
      regressionsDetected: number;
      testingGates: string;
      latencyDelta: string;
    };
    changes: string[];
    diffSummary: string;
    diff: string;
    affectedFiles: string[];
    snapshotId?: string;
  };
  metadata?: {
    agentsUsed?: string[];
    intent?: string;
    confidence?: number;
    criticScore?: number;
    criticVerdict?: string;
    modelUsed?: string;
    priority?: string;
  };
  routeUsed?: string;
  targetDevice?: string;
  checkpointId?: string;
  offlineQueued?: boolean;
  meshContext?: any;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  activeLanguage: 'en' | 'hi' | 'ur';
}

export interface UserMemory {
  id: string;
  fact: string;
  category: string;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  isLoggedIn: boolean;
  preferences: {
    voiceOutput: boolean;
    autoTranslate: boolean;
    defaultLanguage: 'en' | 'hi' | 'ur';
  };
}

export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  badge?: string;
  bullets?: string[];
}

export type TransitionType = 'slide' | 'fade' | 'zoom' | 'flip';

export interface BenchmarkData {
  model: string;
  latency: number; // millisecond
  accuracy: number; // percentage
  cost: number; // relative factor
}

export type ProviderType = 'gemini' | 'openai' | 'custom';

export interface AIProviderConfig {
  id: string;
  provider: ProviderType;
  name: string;
  apiKey?: string;
  baseUrl?: string;
  model: string;
  status: 'connected' | 'failed' | 'untested';
  latencyMs?: number;
  lastTestedAt?: string;
  errorMessage?: string;
  isDefault?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ClientProviderView {
  id: string;
  provider: ProviderType;
  name: string;
  maskedKey: string;
  baseUrl?: string;
  model: string;
  status: 'connected' | 'failed' | 'untested';
  latencyMs?: number;
  lastTestedAt?: string;
  errorMessage?: string;
  isDefault?: boolean;
}

