import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';
import { AndroidStartupManager } from './v118/AndroidStartupManager.ts';
import { V119AndroidStartupManager } from './v119/AndroidStartupManager.ts';

// Initialize Android Direct Startup & Connection Watchdog
if (typeof window !== "undefined") {
  AndroidStartupManager.getInstance();
  V119AndroidStartupManager.getInstance();
}

// Global uncaught client error handling to prevent white-screen crashes
if (typeof window !== "undefined") {
  window.addEventListener("error", (event) => {
    console.warn("[JSJ Client Shield] Handled window error:", event.error || event.message);
  });
  window.addEventListener("unhandledrejection", (event) => {
    console.warn("[JSJ Client Shield] Handled unhandled rejection:", event.reason);
  });
}

// Register Service Worker for download and offline installation in production
if (typeof window !== "undefined" && 'serviceWorker' in navigator) {
  const isProd = Boolean((import.meta as any).env?.PROD);
  if (isProd) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then(
        (reg) => console.log('JSJ SW registered successfully', reg),
        (err) => console.warn('JSJ SW registration non-blocking:', err)
      );
    });
  } else {
    // In dev mode, unregister any existing service worker to prevent caching dev bundles
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const reg of registrations) {
        reg.unregister().catch(() => {});
      }
    }).catch(() => {});
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
