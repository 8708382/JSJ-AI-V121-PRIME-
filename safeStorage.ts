/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI — Resilient Storage Architecture & Quota Guardian
 * Prevents QuotaExceededError crashes, decouples heavy assets (images/blobs)
 * from localStorage to IndexedDB, and bounds session storage to strict safety budgets.
 */

import { ChatSession, Message, UserMemory, UserProfile } from "../types";

// Maximum bounds for localStorage retention
export const MAX_SESSIONS = 20;
export const MAX_MESSAGES_PER_SESSION = 50;
export const MAX_MESSAGE_TEXT_LENGTH = 4000;
export const MAX_LOCALSTORAGE_BUDGET_BYTES = 450 * 1024; // 450 KB budget for jsj_sessions
export const MAX_IMAGE_HISTORY_ITEMS = 15;

type StorageOptimizedListener = (info: { reason: string; approximateBytes: number }) => void;
const listeners: Set<StorageOptimizedListener> = new Set();

export function onStorageOptimized(cb: StorageOptimizedListener): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function emitStorageOptimized(reason: string) {
  const health = getJSJStorageHealth();
  listeners.forEach(cb => {
    try {
      cb({ reason, approximateBytes: health.approximateBytes });
    } catch (e) {
      console.warn("[JSJ SafeStorage] Listener error:", e);
    }
  });
}

/**
 * Checks if an error is a browser storage quota exceeded error across all browsers
 */
export function isQuotaExceededError(error: any): boolean {
  return (
    error?.name === "QuotaExceededError" ||
    error?.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    error?.code === 22 ||
    error?.code === 1014 ||
    error?.number === -2147024882
  );
}

/**
 * Strips base64/data URLs and trims long text fields from messages before storing in localStorage
 */
function sanitizeMessageForStorage(msg: Message): Message {
  const sanitized: Message = { ...msg };

  // Never store base64 data URLs in localStorage
  if (sanitized.containsImage && sanitized.containsImage.startsWith("data:")) {
    sanitized.containsImage = "[Image stored in IndexedDB / Memory]";
  }
  if (sanitized.imageUrl && sanitized.imageUrl.startsWith("data:")) {
    sanitized.imageUrl = "[Image stored in IndexedDB / Memory]";
  }

  // Cap message text length if extraordinarily large (e.g. massive code dumps)
  if (sanitized.text && sanitized.text.length > MAX_MESSAGE_TEXT_LENGTH) {
    sanitized.text = sanitized.text.substring(0, MAX_MESSAGE_TEXT_LENGTH) + "\n\n... [Truncated for local cache; full text available in memory]";
  }

  // Strip non-essential heavy metadata objects from localStorage
  if (sanitized.changeSet?.diff && sanitized.changeSet.diff.length > 500) {
    sanitized.changeSet = {
      ...sanitized.changeSet,
      diff: sanitized.changeSet.diff.substring(0, 500) + "... [Diff truncated for cache]"
    };
  }

  return sanitized;
}

/**
 * Transforms an array of sessions into a bounded, lightweight payload safe for localStorage
 */
export function sanitizeSessionsForStorage(sessions: ChatSession[]): ChatSession[] {
  if (!Array.isArray(sessions)) return [];

  // 1. Keep only up to MAX_SESSIONS newest sessions
  let bounded = sessions.slice(0, MAX_SESSIONS);

  // 2. Keep only up to MAX_MESSAGES_PER_SESSION messages per session and sanitize messages
  bounded = bounded.map(session => {
    const rawMsgs = Array.isArray(session.messages) ? session.messages : [];
    // Keep the most recent messages
    const trimmedMsgs = rawMsgs.slice(-MAX_MESSAGES_PER_SESSION).map(sanitizeMessageForStorage);
    return {
      ...session,
      messages: trimmedMsgs
    };
  });

  // 3. Check estimated byte size
  try {
    let serialized = JSON.stringify(bounded);
    if (serialized.length > MAX_LOCALSTORAGE_BUDGET_BYTES) {
      // Aggressive tier 1 reduction: 10 sessions, 25 messages
      bounded = bounded.slice(0, 10).map(s => ({
        ...s,
        messages: s.messages.slice(-25)
      }));
      serialized = JSON.stringify(bounded);

      if (serialized.length > MAX_LOCALSTORAGE_BUDGET_BYTES) {
        // Aggressive tier 2 reduction: 5 sessions, 15 messages
        bounded = bounded.slice(0, 5).map(s => ({
          ...s,
          messages: s.messages.slice(-15)
        }));
      }
    }
  } catch (e) {
    console.warn("[JSJ SafeStorage] Size calculation fallback:", e);
  }

  return bounded;
}

/**
 * Automatically cleans non-critical cached data to free up space
 */
export function cleanupNonCriticalCaches(): void {
  try {
    // 1. Remove redundant mirror keys
    localStorage.removeItem("jsj_main_chat_sessions");
    localStorage.removeItem("chats");
    localStorage.removeItem("jsj_memory_backup");

    // 2. Prune image histories if stored in localStorage
    const pruneImageHistoryKey = (key: string) => {
      const raw = localStorage.getItem(key);
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            // Strip any raw base64 data URLs and limit count
            const cleaned = parsed.slice(0, MAX_IMAGE_HISTORY_ITEMS).map((item: any) => {
              if (item?.url && typeof item.url === "string" && item.url.startsWith("data:")) {
                return { ...item, url: "" };
              }
              return item;
            });
            localStorage.setItem(key, JSON.stringify(cleaned));
          }
        } catch {
          localStorage.removeItem(key);
        }
      }
    };

    pruneImageHistoryKey("jsj_v64_image_history");
    pruneImageHistoryKey("jsj_v65_image_history");
  } catch (e) {
    console.warn("[JSJ SafeStorage] cleanupNonCriticalCaches non-critical error:", e);
  }
}

/**
 * Prunes the existing `jsj_sessions` in localStorage to a bounded size
 */
export function pruneOldJSJSessions(): boolean {
  try {
    const raw = localStorage.getItem("jsj_sessions");
    if (!raw) return true;

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      localStorage.removeItem("jsj_sessions");
      return true;
    }

    const sanitized = sanitizeSessionsForStorage(parsed);
    localStorage.setItem("jsj_sessions", JSON.stringify(sanitized));
    emitStorageOptimized("pruned_sessions");
    return true;
  } catch (err) {
    console.warn("[JSJ SafeStorage] pruneOldJSJSessions warning:", err);
    try {
      // Last resort: keep only the most recent session with 5 messages
      const raw = localStorage.getItem("jsj_sessions");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const minimal = [{
            ...parsed[0],
            messages: (parsed[0].messages || []).slice(-5).map(sanitizeMessageForStorage)
          }];
          localStorage.setItem("jsj_sessions", JSON.stringify(minimal));
          return true;
        }
      }
      localStorage.removeItem("jsj_sessions");
      return true;
    } catch {
      return false;
    }
  }
}

const memoryStore: Map<string, string> = new Map();

/**
 * Universal safe localStorage writer with automatic quota error interception & recovery
 */
export function safeSetLocalStorage(key: string, value: unknown): boolean {
  try {
    const stringVal = typeof value === "string" ? value : JSON.stringify(value);
    if (typeof localStorage === "undefined") {
      memoryStore.set(key, stringVal);
      return true;
    }
    localStorage.setItem(key, stringVal);
    return true;
  } catch (error: any) {
    if (isQuotaExceededError(error)) {
      console.warn(`[JSJ] Storage quota exceeded for ${key}`);
      try {
        // Remove/prune old non-critical session data
        pruneOldJSJSessions();
        cleanupNonCriticalCaches();

        // If saving jsj_sessions itself, sanitize value immediately
        let valueToWrite = value;
        if (key === "jsj_sessions" && Array.isArray(value)) {
          valueToWrite = sanitizeSessionsForStorage(value as ChatSession[]);
        }

        const retryStringVal = typeof valueToWrite === "string" ? valueToWrite : JSON.stringify(valueToWrite);
        localStorage.setItem(key, retryStringVal);
        emitStorageOptimized("quota_recovered");
        return true;
      } catch (retryError) {
        console.error("[JSJ] Storage recovery failed:", retryError);
        // Application must continue working without persistence
        return false;
      }
    }

    console.error(`[JSJ] localStorage write failed for ${key}:`, error);
    return false;
  }
}

/**
 * Safely retrieve parsed JSON or primitive string from localStorage
 */
export function safeGetLocalStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof localStorage === "undefined") {
      const memItem = memoryStore.get(key);
      if (memItem === undefined) return fallback;
      try {
        return JSON.parse(memItem) as T;
      } catch {
        return (memItem as unknown) as T;
      }
    }
    const item = localStorage.getItem(key);
    if (item === null || item === undefined) return fallback;
    try {
      return JSON.parse(item) as T;
    } catch {
      return (item as unknown) as T;
    }
  } catch (e) {
    console.warn(`[JSJ SafeStorage] Error reading ${key}:`, e);
    return fallback;
  }
}

/**
 * Safely removes a key from localStorage
 */
export function safeRemoveLocalStorage(key: string): void {
  try {
    if (typeof localStorage === "undefined") {
      memoryStore.delete(key);
      return;
    }
    localStorage.removeItem(key);
  } catch (e) {
    console.warn(`[JSJ SafeStorage] Error removing ${key}:`, e);
  }
}

/**
 * Storage Health Check: calculates approximate bytes used and quota warning status
 */
export function getJSJStorageHealth(): {
  available: boolean;
  approximateBytes: number;
  itemCount: number;
  quotaUsagePercent: number;
  isNearQuota: boolean;
} {
  try {
    let total = 0;
    const len = localStorage.length;
    for (let i = 0; i < len; i++) {
      const key = localStorage.key(i);
      if (key) {
        total += (localStorage.getItem(key) || "").length;
      }
    }

    const estimatedMax = 5 * 1024 * 1024; // 5 MB typical browser quota
    const quotaUsagePercent = Math.min(100, Math.round((total / estimatedMax) * 100));

    return {
      available: true,
      approximateBytes: total,
      itemCount: len,
      quotaUsagePercent,
      isNearQuota: total > 4 * 1024 * 1024 // Warning if over 4MB
    };
  } catch {
    return {
      available: false,
      approximateBytes: 0,
      itemCount: 0,
      quotaUsagePercent: 0,
      isNearQuota: false
    };
  }
}

/**
 * Automatic startup storage sanitization.
 * MUST NOT delete user account, API keys, or important settings.
 */
export function cleanupStartupStorage(): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;

    // 1. Remove non-critical duplicates
    cleanupNonCriticalCaches();

    // 2. Check existing jsj_sessions
    const existingSessionsRaw = localStorage.getItem("jsj_sessions");
    if (existingSessionsRaw) {
      // If contains base64 images or exceeds budget, sanitize immediately
      if (existingSessionsRaw.includes("data:image") || existingSessionsRaw.length > MAX_LOCALSTORAGE_BUDGET_BYTES) {
        console.info("[JSJ SafeStorage] Startup sanitizing oversized jsj_sessions...");
        pruneOldJSJSessions();
      }
    }

    const health = getJSJStorageHealth();
    console.info(`[JSJ SafeStorage] Startup health check: ~${Math.round(health.approximateBytes / 1024)} KB used (${health.quotaUsagePercent}%).`);
  } catch (e) {
    console.warn("[JSJ SafeStorage] Startup cleanup caught error:", e);
  }
}

// ============================================================================
// INDEXEDDB DEEP STORAGE (Zero-quota-limit persistent store for sessions & images)
// ============================================================================

const IDB_DB_NAME = "JSJ_SOVEREIGN_STORAGE";
const IDB_DB_VERSION = 1;
const STORE_SESSIONS = "sessions";
const STORE_IMAGES = "images";

class JSJIndexedDBManager {
  private dbPromise: Promise<IDBDatabase | null> | null = null;

  private getDB(): Promise<IDBDatabase | null> {
    if (typeof window === "undefined" || !window.indexedDB) {
      return Promise.resolve(null);
    }
    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve) => {
        try {
          const req = window.indexedDB.open(IDB_DB_NAME, IDB_DB_VERSION);
          req.onupgradeneeded = (e: IDBVersionChangeEvent) => {
            const db = (e.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains(STORE_SESSIONS)) {
              db.createObjectStore(STORE_SESSIONS, { keyPath: "id" });
            }
            if (!db.objectStoreNames.contains(STORE_IMAGES)) {
              db.createObjectStore(STORE_IMAGES, { keyPath: "id" });
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => {
            console.warn("[JSJ IDB] Failed to open IndexedDB:", req.error);
            resolve(null);
          };
        } catch (e) {
          console.warn("[JSJ IDB] IndexedDB initialization error:", e);
          resolve(null);
        }
      });
    }
    return this.dbPromise;
  }

  /**
   * Persist full session to IndexedDB (with full unabridged history and images)
   */
  async saveSession(session: ChatSession): Promise<boolean> {
    try {
      const db = await this.getDB();
      if (!db) return false;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_SESSIONS, "readwrite");
        const store = tx.objectStore(STORE_SESSIONS);
        const req = store.put(session);
        req.onsuccess = () => resolve(true);
        req.onerror = () => resolve(false);
      });
    } catch {
      return false;
    }
  }

  /**
   * Persist all sessions to IndexedDB
   */
  async saveAllSessions(sessions: ChatSession[]): Promise<boolean> {
    try {
      const db = await this.getDB();
      if (!db || !Array.isArray(sessions)) return false;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_SESSIONS, "readwrite");
        const store = tx.objectStore(STORE_SESSIONS);
        sessions.forEach(s => store.put(s));
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch {
      return false;
    }
  }

  /**
   * Retrieve all sessions from IndexedDB
   */
  async getAllSessions(): Promise<ChatSession[]> {
    try {
      const db = await this.getDB();
      if (!db) return [];
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_SESSIONS, "readonly");
        const store = tx.objectStore(STORE_SESSIONS);
        const req = store.getAll();
        req.onsuccess = () => resolve((req.result as ChatSession[]) || []);
        req.onerror = () => resolve([]);
      });
    } catch {
      return [];
    }
  }

  /**
   * Persist generated or edited image asset to IndexedDB
   */
  async saveImage(id: string, urlOrData: string, metadata?: any): Promise<boolean> {
    try {
      const db = await this.getDB();
      if (!db) return false;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_IMAGES, "readwrite");
        const store = tx.objectStore(STORE_IMAGES);
        const record = {
          id,
          data: urlOrData,
          metadata: metadata || {},
          timestamp: Date.now()
        };
        const req = store.put(record);
        req.onsuccess = () => resolve(true);
        req.onerror = () => resolve(false);
      });
    } catch {
      return false;
    }
  }

  /**
   * Retrieve an image asset by id
   */
  async getImage(id: string): Promise<any | null> {
    try {
      const db = await this.getDB();
      if (!db) return null;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_IMAGES, "readonly");
        const store = tx.objectStore(STORE_IMAGES);
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }

  /**
   * Retrieve all saved images
   */
  async getAllImages(): Promise<any[]> {
    try {
      const db = await this.getDB();
      if (!db) return [];
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_IMAGES, "readonly");
        const store = tx.objectStore(STORE_IMAGES);
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });
    } catch {
      return [];
    }
  }

  /**
   * Clear all sessions from IndexedDB
   */
  async clearAllSessions(): Promise<void> {
    try {
      const db = await this.getDB();
      if (!db) return;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_SESSIONS, "readwrite");
        const store = tx.objectStore(STORE_SESSIONS);
        const req = store.clear();
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
      });
    } catch {
      // Safe no-op
    }
  }

  /**
   * Clear all stored images from IndexedDB
   */
  async clearAllImages(): Promise<void> {
    try {
      const db = await this.getDB();
      if (!db) return;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_IMAGES, "readwrite");
        const store = tx.objectStore(STORE_IMAGES);
        const req = store.clear();
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
      });
    } catch {
      // Safe no-op
    }
  }
}

export const jsjIndexedDB = new JSJIndexedDBManager();
