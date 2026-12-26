/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Sovereign API Client
 * Includes timeout protection, exponential backoff retries, header injection,
 * and connection health notification.
 */

import { connectionHealth } from "../services/connectionHealth";

export interface JSJFetchOptions extends RequestInit {
  timeoutMs?: number;
  retries?: number;
}

export async function jsjFetch(input: RequestInfo | URL, init?: JSJFetchOptions): Promise<Response> {
  const customKey = typeof window !== 'undefined' ? localStorage.getItem('jsj_custom_gemini_key') : null;
  const options: JSJFetchOptions = { ...(init || {}) };
  const timeoutMs = options.timeoutMs ?? 25000;
  const maxRetries = options.retries ?? 1;

  if (customKey && customKey.trim() && typeof input === 'string' && input.startsWith('/api')) {
    const trimmedKey = customKey.trim();
    let headers: Record<string, string> = {};
    if (options.headers) {
      if (options.headers instanceof Headers) {
        options.headers.forEach((value, key) => {
          headers[key] = value;
        });
      } else if (Array.isArray(options.headers)) {
        options.headers.forEach(([key, value]) => {
          headers[key] = value;
        });
      } else {
        headers = { ...(options.headers as Record<string, string>) };
      }
    }
    headers['X-Gemini-API-Key'] = trimmedKey;
    options.headers = headers;
  }

  let lastError: any = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(input, {
        ...options,
        signal: controller.signal
      });
      clearTimeout(timer);

      // If server returns 502, 503, 504 on first attempt, retry once after short backoff
      if ((response.status === 502 || response.status === 503 || response.status === 504) && attempt < maxRetries) {
        connectionHealth.setDegraded(`Status ${response.status}`);
        await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
        continue;
      }

      return response;
    } catch (err: any) {
      clearTimeout(timer);
      lastError = err;

      if (attempt < maxRetries) {
        connectionHealth.setDegraded(err.message || "Network Timeout");
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        continue;
      }
    }
  }

  connectionHealth.setDegraded(lastError?.message || "Connection Failed");
  throw lastError || new Error("Failed to contact JSJ AI server after retries");
}
