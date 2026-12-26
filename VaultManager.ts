export interface VaultSecret {
  key: string;
  maskedValue: string;
  isUnlocked: boolean;
  algorithm: string;
}

export class VaultManager {
  private secrets: Record<string, VaultSecret> = {
    GEMINI_API_KEY: { key: "GEMINI_API_KEY", maskedValue: "AIzaSy...v40NX", isUnlocked: true, algorithm: "AES-256GCM" },
    STRI_SECRET_KEY: { key: "STRIPE_SECRET_KEY", maskedValue: "sk_live_...98sa", isUnlocked: false, algorithm: "AES-256GCM" },
    PG_DATABASE_URL: { key: "DATABASE_URL", maskedValue: "postgresql://...:3000/jsjai", isUnlocked: true, algorithm: "ChaCha20" }
  };

  public getSecrets(): Record<string, VaultSecret> {
    return this.secrets;
  }

  public unlockSecret(key: string): boolean {
    const s = this.secrets[key];
    if (s) {
      s.isUnlocked = true;
      return true;
    }
    return false;
  }

  public lockSecret(key: string): boolean {
    const s = this.secrets[key];
    if (s) {
      s.isUnlocked = false;
      return true;
    }
    return false;
  }
}
