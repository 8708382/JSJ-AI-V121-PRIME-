export interface RenderJob {
  jobId: string;
  totalFrames: number;
  renderedFrames: number;
  status: 'pending' | 'rendering' | 'concluded' | 'aborted';
  gpuMemoryUseGb: number;
  estimatedRemainingSecs: number;
}

export class RenderManager {
  createJob(durationSecs: number, fps: number): RenderJob {
    const totalFrames = durationSecs * fps;
    const jobId = `job-${Math.floor(200000 + Math.random() * 799999)}`;
    
    return {
      jobId,
      totalFrames,
      renderedFrames: 0,
      status: 'pending',
      gpuMemoryUseGb: 0,
      estimatedRemainingSecs: Math.ceil(durationSecs * 1.5)
    };
  }

  tickProgress(job: RenderJob): RenderJob {
    if (job.status === 'concluded' || job.status === 'aborted') {
      return job;
    }

    const step = Math.ceil(job.totalFrames * 0.25); // jump by 25% increments
    const nextRendered = Math.min(job.totalFrames, job.renderedFrames + step);
    const concluded = nextRendered >= job.totalFrames;

    return {
      ...job,
      renderedFrames: nextRendered,
      status: concluded ? 'concluded' : 'rendering',
      gpuMemoryUseGb: concluded ? 0 : parseFloat((8 + Math.random() * 4.5).toFixed(2)),
      estimatedRemainingSecs: concluded ? 0 : Math.max(1, Math.ceil(job.estimatedRemainingSecs * 0.6))
    };
  }
}
