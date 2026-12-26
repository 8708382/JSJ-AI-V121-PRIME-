/**
 * JSJ AI V112 — Parallel Processor
 * Concurrently executes independent operations (e.g. image + caption + tags)
 * Guarantees strict sequential execution for dependent operations.
 */

export interface ParallelTask<T = any> {
  id: string;
  name: string;
  fn: () => Promise<T>;
  isIndependent: boolean;
  dependencies?: string[]; // IDs of tasks that must finish first
}

export interface ParallelExecutionResult<T = any> {
  taskId: string;
  name: string;
  success: boolean;
  result?: T;
  error?: string;
  latencyMs: number;
}

export class ParallelProcessor {
  private static instance: ParallelProcessor;

  private constructor() {}

  public static getInstance(): ParallelProcessor {
    if (!ParallelProcessor.instance) {
      ParallelProcessor.instance = new ParallelProcessor();
    }
    return ParallelProcessor.instance;
  }

  /**
   * Executes a set of independent tasks in parallel with isolated error boundaries
   */
  public async executeIndependent<T = any>(
    tasks: { id: string; name: string; fn: () => Promise<T> }[]
  ): Promise<ParallelExecutionResult<T>[]> {
    if (tasks.length === 0) return [];

    const promises = tasks.map(async (t) => {
      const t0 = performance.now();
      try {
        const res = await t.fn();
        const latencyMs = Math.round(performance.now() - t0);
        return {
          taskId: t.id,
          name: t.name,
          success: true,
          result: res,
          latencyMs
        };
      } catch (err: any) {
        const latencyMs = Math.round(performance.now() - t0);
        return {
          taskId: t.id,
          name: t.name,
          success: false,
          error: err?.message || "Execution error",
          latencyMs
        };
      }
    });

    return Promise.all(promises);
  }

  /**
   * Executes a DAG of tasks respecting declared dependencies.
   * Independent tasks within the same execution wave run concurrently.
   */
  public async executeTaskGraph<T = any>(tasks: ParallelTask<T>[]): Promise<Map<string, ParallelExecutionResult<T>>> {
    const results = new Map<string, ParallelExecutionResult<T>>();
    const completed = new Set<string>();
    const remaining = new Map<string, ParallelTask<T>>();
    tasks.forEach(t => remaining.set(t.id, t));

    while (remaining.size > 0) {
      // Find all tasks whose dependencies are fully satisfied
      const readyTasks: ParallelTask<T>[] = [];
      remaining.forEach(t => {
        const deps = t.dependencies || [];
        const allDepsSatisfied = deps.every(depId => completed.has(depId));
        if (allDepsSatisfied) {
          readyTasks.push(t);
        }
      });

      if (readyTasks.length === 0) {
        // Deadlock detected in dependency graph
        remaining.forEach(t => {
          results.set(t.id, {
            taskId: t.id,
            name: t.name,
            success: false,
            error: "Dependency deadlock: unresolved prerequisites",
            latencyMs: 0
          });
        });
        break;
      }

      // Execute ready tasks in parallel
      const waveResults = await this.executeIndependent(readyTasks);
      waveResults.forEach(r => {
        results.set(r.taskId, r);
        completed.add(r.taskId);
        remaining.delete(r.taskId);
      });
    }

    return results;
  }
}

export const parallelProcessor = ParallelProcessor.getInstance();
