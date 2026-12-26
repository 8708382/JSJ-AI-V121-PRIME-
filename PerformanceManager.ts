export class PerformanceManager {
  private static instance: PerformanceManager;
  private activeControllers: Map<string, AbortController> = new Map();
  private cache: Map<string, { value: any; expiresAt: number }> = new Map();

  private constructor() {}

  public static getInstance(): PerformanceManager {
    if (!PerformanceManager.instance) {
      PerformanceManager.instance = new PerformanceManager();
    }
    return PerformanceManager.instance;
  }

  /**
   * Request Cancellation (AbortController) Manager
   */
  public registerRequest(requestId: string): AbortController {
    // Cancel existing if any
    this.cancelRequest(requestId);
    const controller = new AbortController();
    this.activeControllers.set(requestId, controller);
    return controller;
  }

  public cancelRequest(requestId: string): boolean {
    const controller = this.activeControllers.get(requestId);
    if (controller) {
      try {
        controller.abort();
      } catch {}
      this.activeControllers.delete(requestId);
      return true;
    }
    return false;
  }

  public completeRequest(requestId: string): void {
    this.activeControllers.delete(requestId);
  }

  /**
   * Debounce helper
   */
  public debounce<T extends (...args: any[]) => any>(fn: T, delayMs: number = 250): (...args: Parameters<T>) => void {
    let timer: any = null;
    return (...args: Parameters<T>) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        fn(...args);
      }, delayMs);
    };
  }

  /**
   * Transient in-memory TTL Cache
   */
  public setCache(key: string, value: any, ttlMs: number = 60000): void {
    this.cache.set(key, {
      value,
      expiresAt: Date.now() + ttlMs
    });
  }

  public getCache<T = any>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return entry.value as T;
  }

  public clearCache(): void {
    this.cache.clear();
  }

  /**
   * Compress image client-side before sending over network to save bandwidth and memory
   */
  public async compressImage(
    fileOrBase64: File | string, 
    maxWidth: number = 1024, 
    maxHeight: number = 1024, 
    quality: number = 0.8
  ): Promise<string> {
    if (typeof window === "undefined") {
      return typeof fileOrBase64 === "string" ? fileOrBase64 : "";
    }

    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      
      const onImageLoaded = () => {
        let { width, height } = img;
        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(typeof fileOrBase64 === "string" ? fileOrBase64 : "");
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL("image/jpeg", quality);
        resolve(compressed);
      };

      img.onerror = () => {
        resolve(typeof fileOrBase64 === "string" ? fileOrBase64 : "");
      };

      if (typeof fileOrBase64 === "string") {
        img.src = fileOrBase64;
      } else {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target?.result as string;
        };
        reader.readAsDataURL(fileOrBase64);
      }
    });
  }

  /**
   * Bounds long message conversations for memory management
   */
  public pruneConversationWindow<T>(messages: T[], maxRetained: number = 30): T[] {
    if (messages.length <= maxRetained) return messages;
    return messages.slice(-maxRetained);
  }
}

export const performanceManager = PerformanceManager.getInstance();
