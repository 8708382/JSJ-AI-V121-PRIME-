import { V111VersionInfo } from "./types";
import { eventBus } from "./EventBus";
import { securityCore } from "./SecurityCore";
import { memoryBrain } from "./MemoryBrain";
import { intelligenceRouter } from "./IntelligenceRouter";
import { contextEngine } from "./ContextEngine";
import { actionEngineAdapter } from "./ActionEngineAdapter";
import { deviceBridge } from "./DeviceBridge";
import { taskOrchestrator } from "./TaskOrchestrator";
import { imageStudio } from "./ImageStudio";
import { visionEngine } from "./VisionEngine";
import { voiceEngine } from "./VoiceEngine";
import { recoveryManager } from "./RecoveryManager";
import { performanceManager } from "./PerformanceManager";
import { diagnosticsEngine } from "./DiagnosticsEngine";

export class EvolutionCore {
  private static instance: EvolutionCore;
  private versionInfo: V111VersionInfo = {
    product: "JSJ AI",
    version: "V111 Evolution",
    internalBuild: "111.0.0",
    releaseName: "Sovereign Evolution Core",
    backwardCompatibleWith: ["V110.0", "V110.1", "V110.2", "V110.3", "V110.4", "V110.5", "V110.6"],
    migrationStatus: "COMPLETED",
    rollbackVersion: "V110.6",
    featureFlags: {
      ENABLE_V111_EVOLUTION: true,
      ENABLE_UNIFIED_ROUTER: true,
      ENABLE_MEMORY_BRAIN_V111: true,
      ENABLE_UNIVERSAL_ACTION_ENGINE: true,
      ENABLE_MULTI_STEP_TASKS: true,
      ENABLE_DEVICE_BRIDGE: true,
      ENABLE_IMAGE_STUDIO_V111: true,
      ENABLE_VISION_ENGINE: true,
      ENABLE_VOICE_ENGINE: true,
      ENABLE_DIAGNOSTICS_PANEL: true
    }
  };

  private constructor() {
    console.info(`[JSJ AI] Initialized ${this.versionInfo.product} ${this.versionInfo.version} (Build ${this.versionInfo.internalBuild})`);
  }

  public static getInstance(): EvolutionCore {
    if (!EvolutionCore.instance) {
      EvolutionCore.instance = new EvolutionCore();
    }
    return EvolutionCore.instance;
  }

  public getVersionInfo(): V111VersionInfo {
    return { ...this.versionInfo };
  }

  public isFeatureEnabled(flagName: string): boolean {
    return Boolean(this.versionInfo.featureFlags[flagName]);
  }

  public setFeatureFlag(flagName: string, enabled: boolean): void {
    this.versionInfo.featureFlags[flagName] = enabled;
  }

  // Subsystem accessors
  public get eventBus() { return eventBus; }
  public get security() { return securityCore; }
  public get memory() { return memoryBrain; }
  public get router() { return intelligenceRouter; }
  public get context() { return contextEngine; }
  public get action() { return actionEngineAdapter; }
  public get device() { return deviceBridge; }
  public get tasks() { return taskOrchestrator; }
  public get image() { return imageStudio; }
  public get vision() { return visionEngine; }
  public get voice() { return voiceEngine; }
  public get recovery() { return recoveryManager; }
  public get performance() { return performanceManager; }
  public get diagnostics() { return diagnosticsEngine; }
}

export const evolutionCore = EvolutionCore.getInstance();
