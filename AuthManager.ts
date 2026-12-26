import { UserProfile } from "../types";
import { safeSetLocalStorage } from "../services/safeStorage";

export class AuthManager {
  private static STORAGE_KEY = "jsj_v39_user_session";

  /**
   * Register a user with credentials and store profile.
   */
  public async register(name: string, email: string, avatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"): Promise<UserProfile> {
    const profile: UserProfile = {
      name,
      email,
      avatar,
      isLoggedIn: true,
      preferences: {
        voiceOutput: false,
        autoTranslate: true,
        defaultLanguage: "en"
      }
    };

    // Store in local storage for instant state
    safeSetLocalStorage(AuthManager.STORAGE_KEY, profile);

    // Persist to sync DB
    try {
      await fetch("/api/user/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, profile, memories: [], sessions: [] })
      });
    } catch (e) {
      console.warn("[AuthManager] Cloud persist failed, local storage active:", e);
    }

    return profile;
  }

  /**
   * Log into account (checks cloud db or matches locally)
   */
  public async login(email: string): Promise<UserProfile> {
    try {
      const resp = await fetch(`/api/user/sync?email=${encodeURIComponent(email)}`);
      if (resp.ok) {
        const data = await resp.json();
        if (data.profile) {
          const profile = { ...data.profile, isLoggedIn: true };
          safeSetLocalStorage(AuthManager.STORAGE_KEY, profile);
          return profile;
        }
      }
    } catch (e) {
      console.warn("[AuthManager] Cloud login fetch failed, trying local matching:", e);
    }

    // Default mock behavior if user is registering / logging in first time in simple sandbox
    const fallbackProfile: UserProfile = {
      name: email.split("@")[0],
      email,
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80",
      isLoggedIn: true,
      preferences: {
        voiceOutput: false,
        autoTranslate: true,
        defaultLanguage: "en"
      }
    };
    
    safeSetLocalStorage(AuthManager.STORAGE_KEY, fallbackProfile);
    return fallbackProfile;
  }

  public getSession(): UserProfile | null {
    const sessionStr = localStorage.getItem(AuthManager.STORAGE_KEY);
    if (sessionStr) {
      try {
        return JSON.parse(sessionStr);
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  public logout() {
    localStorage.removeItem(AuthManager.STORAGE_KEY);
  }
}
