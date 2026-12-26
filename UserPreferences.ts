import { safeSetLocalStorage } from '../services/safeStorage';

export interface UserPreferenceProfile {
  theme: 'dark' | 'light';
  language: 'hi' | 'en';
  latencyThreshold: number;
  listenPort: number;
  apiEndpoints: Record<string, string>;
}

export class UserPreferences {
  private key = 'jsj_user_preferences';

  getProfile(): UserPreferenceProfile {
    if (typeof localStorage === 'undefined') {
      return this.getDefaults();
    }
    try {
      const stored = localStorage.getItem(this.key);
      if (stored) return JSON.parse(stored);
    } catch {}
    return this.getDefaults();
  }

  saveProfile(profile: Partial<UserPreferenceProfile>) {
    if (typeof localStorage === 'undefined') return this.getDefaults();
    const current = this.getProfile();
    const updated = { ...current, ...profile };
    safeSetLocalStorage(this.key, updated);
    return updated;
  }

  private getDefaults(): UserPreferenceProfile {
    return {
      theme: 'dark',
      language: 'hi',
      latencyThreshold: 4,
      listenPort: 3000,
      apiEndpoints: {
        gemini: '/api/gemini',
        weather: 'https://api.weatherapi.com',
        news: 'https://newsapi.org'
      }
    };
  }
}
