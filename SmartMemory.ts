import { safeSetLocalStorage } from '../services/safeStorage';

export class SmartMemory {
  private key = 'jsj_smart_memories';

  constructor() {
    if (typeof localStorage !== 'undefined' && !localStorage.getItem(this.key)) {
      const defaultMems = [
        "Sohil Boss prefers dark theme presets",
        "Standard compiling port configured to 3000",
        "Language choice: Bilingual Hinglish / English translation",
        "Cache Buffer Cap: 1GB local sandbox"
      ];
      safeSetLocalStorage(this.key, defaultMems);
    }
  }

  save(memory: string) {
    if (typeof localStorage === 'undefined') return;
    const existing = this.recall();
    existing.unshift(memory);
    safeSetLocalStorage(this.key, existing.slice(0, 50));
  }

  recall(): string[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  clear() {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(this.key);
  }
}
