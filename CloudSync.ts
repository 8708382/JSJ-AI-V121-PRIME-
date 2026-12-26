import { ChatSession, UserMemory, UserProfile } from "../types";

export interface SyncData {
  sessions: ChatSession[];
  memories: UserMemory[];
  profile: UserProfile;
}

export class CloudSync {
  /**
   * Pushes the entire active dashboard payload states to the server
   */
  static async syncToCloud(email: string, payload: SyncData): Promise<{ success: boolean; message: string; syncedAt?: string }> {
    try {
      if (!email || !email.includes("@")) {
        throw new Error("A valid email address is required for Cloud Synchronizations.");
      }

      const response = await fetch("/api/user/sync", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          profile: payload.profile,
          memories: payload.memories,
          sessions: payload.sessions,
        }),
      });

      if (!response.ok) {
        throw new Error(`Sync Server failed: ${response.status}`);
      }

      return await response.json();
    } catch (e: any) {
      console.error("CloudSync: Push error", e);
      return {
        success: false,
        message: e.message || "Failed to establish cloud backup."
      };
    }
  }

  /**
   * Pulls the saved states from the server
   */
  static async loadFromCloud(email: string): Promise<SyncData | null> {
    try {
      if (!email || !email.includes("@")) return null;

      const response = await fetch(`/api/user/sync?email=${encodeURIComponent(email)}`);
      if (!response.ok) {
        if (response.status === 404) {
          console.log(`CloudSync: No cloud backup state found for username: ${email}`);
          return null;
        }
        throw new Error(`Cloud system sync pull failed: ${response.status}`);
      }

      return await response.json();
    } catch (e) {
      console.error("CloudSync: Pull error", e);
      return null;
    }
  }

  /**
   * Tracks local-to-cloud sync latency, size metric logs, and server health.
   */
  static estimatePayloadSize(payload: SyncData): { bytes: number; humanSize: string } {
    try {
      const str = JSON.stringify(payload);
      const bytes = str.length;
      const kb = bytes / 1024;
      return {
        bytes,
        humanSize: `${kb.toFixed(2)} KB`
      };
    } catch (e) {
      return { bytes: 0, humanSize: "0 KB" };
    }
  }
}
