/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Offline Router
 * Dynamically switches execution path between Cloud/Edge and Local Sovereign Core.
 */

import { localCommandEngine, LocalExecutionResult } from "./LocalCommandEngine";
import { offlineTaskQueue } from "./OfflineTaskQueue";

export class OfflineRouter {
  private static instance: OfflineRouter;
  private isOnlineState: boolean = true;

  private constructor() {}

  public static getInstance(): OfflineRouter {
    if (!OfflineRouter.instance) {
      OfflineRouter.instance = new OfflineRouter();
    }
    return OfflineRouter.instance;
  }

  public isOnline(): boolean {
    return this.isOnlineState;
  }

  public setOnline(status: boolean): void {
    this.isOnlineState = status;
  }

  /**
   * Routes user prompt based on network availability
   */
  public async route(prompt: string, context?: any): Promise<{
    route: "online_cloud" | "offline_local" | "offline_queued";
    handled: boolean;
    result?: LocalExecutionResult | any;
  }> {
    if (this.isOnlineState) {
      return {
        route: "online_cloud",
        handled: false,
      };
    }

    // Offline Mode Active
    if (localCommandEngine.canHandleLocally(prompt)) {
      const localResult = await localCommandEngine.execute(prompt, context);
      return {
        route: "offline_local",
        handled: true,
        result: localResult,
      };
    }

    // Enqueue for cloud execution when online
    const task = await offlineTaskQueue.enqueue({
      type: "pending_prompt",
      payload: { prompt, context },
      requiresCloud: true,
    });

    return {
      route: "offline_queued",
      handled: true,
      result: {
        handledLocally: true,
        command: "enqueue_task",
        response: `📴 Offline Mode: Network unavailable. Task has been queued in sovereign local storage (ID: ${task.id}) and will auto-execute upon reconnect.`,
        data: { taskId: task.id },
      },
    };
  }
}

export const offlineRouter = OfflineRouter.getInstance();
