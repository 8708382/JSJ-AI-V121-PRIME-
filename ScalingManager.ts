export interface ScalingRecommendation {
  currentReplicasCount: number;
  recommendedReplicasCount: number;
  loadIndexFactor: number; // 0 to 1
  triggerEvent: string;
  autoScaleAppliedStatus: boolean;
}

export class ScalingManager {
  evaluateLoad(activeRequests: number, cpuUsagePercent: number): ScalingRecommendation {
    let currentReplicasCount = 3;
    let recommendedReplicasCount = 3;
    let loadIndexFactor = activeRequests / 100;
    let triggerEvent = 'idle_load_acceptable';
    let autoScaleAppliedStatus = false;

    if (cpuUsagePercent > 70 || activeRequests > 50) {
      recommendedReplicasCount = 6;
      triggerEvent = 'high_cpu_concurrency_threshold';
      autoScaleAppliedStatus = true;
    } else if (cpuUsagePercent < 15 && activeRequests < 5) {
      recommendedReplicasCount = 1; // scale down
      triggerEvent = 'idle_scale_down_eco';
      autoScaleAppliedStatus = true;
    }

    return {
      currentReplicasCount,
      recommendedReplicasCount,
      loadIndexFactor,
      triggerEvent,
      autoScaleAppliedStatus
    };
  }
}
