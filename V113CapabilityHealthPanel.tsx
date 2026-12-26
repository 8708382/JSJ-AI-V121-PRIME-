/**
 * JSJ AI V113 — V113CapabilityHealthPanel
 * Live Capability Registry & Real-Time System Health Matrix.
 * Displays all 11 core subsystems with real diagnostic validation.
 */

import React, { useState, useEffect } from "react";
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Server,
  Zap,
  ShieldCheck,
  Cpu
} from "lucide-react";
import { capabilityRegistryV2 } from "../../v113/CapabilityRegistryV2";
import { CapabilityRegistryMap } from "../../v113/types";
import { v113EventBus } from "../../v113/V113EventBus";

export const V113CapabilityHealthPanel: React.FC = () => {
  const [caps, setCaps] = useState<CapabilityRegistryMap>(capabilityRegistryV2.getAll());
  const [testing, setTesting] = useState(false);

  const refreshCapabilities = () => {
    setCaps(capabilityRegistryV2.getAll());
  };

  useEffect(() => {
    refreshCapabilities();
    const unsub = v113EventBus.on("SYSTEM_HEALTH_CHANGED", () => {
      refreshCapabilities();
    });
    return unsub;
  }, []);

  const handleRunHealthCheck = async () => {
    setTesting(true);
    try {
      const updated = await capabilityRegistryV2.runHealthCheck();
      setCaps(updated);
    } finally {
      setTesting(false);
    }
  };

  const getHealthBadge = (health: string) => {
    switch (health) {
      case "ONLINE":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800 text-[10px] font-bold">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            ONLINE
          </span>
        );
      case "DEGRADED":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800 text-[10px] font-bold">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            DEGRADED
          </span>
        );
      case "OFFLINE":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-800 text-[10px] font-bold">
            <XCircle className="w-3 h-3 text-rose-400" />
            OFFLINE
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 text-[10px] font-bold">
            NOT CONFIGURED
          </span>
        );
    }
  };

  const capList = Object.values(caps);
  const onlineCount = capList.filter(c => c.health === "ONLINE").length;

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 rounded-xl border border-slate-800/80 shadow-2xl overflow-hidden">
      {/* Top Header */}
      <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-400" />
            Live System Health Matrix V113
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Single live capability registry • 11 active subsystem monitors • Verified status telemetry
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-xs font-mono text-emerald-300">
            {onlineCount}/{capList.length} Subsystems Healthy
          </div>
          <button
            type="button"
            onClick={handleRunHealthCheck}
            disabled={testing}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${testing ? "animate-spin" : ""}`} />
            Run Diagnostics
          </button>
        </div>
      </div>

      {/* Subsystem Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capList.map(item => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-slate-100">{item.name}</h3>
                  {getHealthBadge(item.health)}
                </div>
                <div className="space-y-1.5 text-xs text-slate-400 mt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Provider:</span>
                    <span className="font-mono text-slate-300">{item.provider}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Permission:</span>
                    <span className="font-mono text-slate-300">{item.permission}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Typical Latency:</span>
                    <span className="font-mono text-cyan-400">{item.latencyMs}ms</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
                <span>Verified live</span>
                <span className="font-mono">{new Date(item.lastChecked).toLocaleTimeString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
