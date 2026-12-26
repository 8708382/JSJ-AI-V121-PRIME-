import React, { useState, useEffect } from "react";
import { 
  Smartphone, Monitor, Globe, Tablet, RefreshCw, ArrowRightLeft, 
  Wifi, Battery, Shield, CheckCircle2, Clock, Play, Send, Sparkles
} from "lucide-react";
import { DeviceNode, DeviceHandoffPayload } from "../../shared/types/v110_3";
import { V110_3_Service } from "../../services/v110_3_Service";

interface Props {
  theme: "dark" | "light";
}

export default function MultiDeviceSyncPanel({ theme }: Props) {
  const [devices, setDevices] = useState<DeviceNode[]>([]);
  const [handoffs, setHandoffs] = useState<DeviceHandoffPayload[]>([]);
  const [loading, setLoading] = useState(true);

  const [fromDev, setFromDev] = useState<string>("DEV-ANDROID-01");
  const [toDev, setToDev] = useState<string>("DEV-DESKTOP-01");
  const [taskTitle, setTaskTitle] = useState("Debug and execute Flashlight HardwareBridge");
  const [handoffStatusMsg, setHandoffStatusMsg] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await V110_3_Service.getDevices();
      setDevices(data.devices);
      setHandoffs(data.handoffs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleExecuteHandoff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromDev || !toDev || !taskTitle) return;
    try {
      const result = await V110_3_Service.handoffTask({
        fromDeviceId: fromDev,
        toDeviceId: toDev,
        taskId: `TASK-${Date.now().toString().slice(-5)}`,
        taskTitle,
        context: {
          sessionContext: "MultiDevice Sovereign State Snapshot",
          transferredAt: new Date().toISOString()
        }
      });
      setHandoffStatusMsg(`Task '${taskTitle}' seamlessly handed off from ${fromDev} to ${toDev}!`);
      loadData();
    } catch (err: any) {
      setHandoffStatusMsg(`Handoff failed: ${err.message}`);
    }
  };

  const getDeviceIcon = (type: DeviceNode["deviceType"]) => {
    switch (type) {
      case "android_phone": return Smartphone;
      case "desktop": return Monitor;
      case "tablet": return Tablet;
      case "web_browser": default: return Globe;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-2xl border transition-all ${
        theme === "dark"
          ? "bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border-blue-800/40 shadow-xl"
          : "bg-gradient-to-r from-white via-blue-50 to-white border-blue-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Smartphone className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  MULTI-DEVICE SOVEREIGN SYNC
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-400 text-slate-950">
                  SEAMLESS HANDOFF ACTIVE
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Cross-Device Mesh & Continuity Core
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Start tasks on Android Phone, seamlessly hand off to Desktop or Web without losing agent context or memory state.
              </p>
            </div>
          </div>

          <button
            onClick={loadData}
            className="p-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white transition-all self-start sm:self-center"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Connected Fleet Nodes */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Wifi className="w-4 h-4 text-blue-400" />
            <span>Active Device Fleet ({devices.length} Nodes Registered)</span>
          </h3>
          <span className="text-xs font-mono text-slate-400">Zero-Trust Peer-to-Peer Relay</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {devices.map((dev) => {
            const Icon = getDeviceIcon(dev.deviceType);
            return (
              <div
                key={dev.deviceId}
                className={`p-4 rounded-xl border transition-all ${
                  dev.isOnline 
                    ? "bg-slate-900/90 border-blue-500/40 shadow-sm" 
                    : "bg-slate-950/40 border-slate-800/80 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-blue-400" />
                    <span className="font-bold text-xs text-white line-clamp-1">{dev.deviceName}</span>
                  </div>
                  <span className={`w-2 h-2 rounded-full ${dev.isOnline ? "bg-emerald-400 animate-pulse" : "bg-slate-600"}`} />
                </div>

                <div className="text-[11px] text-slate-400 font-mono mb-2">{dev.platform}</div>

                <div className="p-2 rounded-lg bg-slate-950 text-[11px] font-mono text-slate-300 space-y-1 mb-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-500">ID: {dev.deviceId}</span>
                    <span className="text-emerald-400 font-bold">{dev.batteryLevel}% Battery</span>
                  </div>
                  <div className="text-blue-300 text-[10px] line-clamp-1">
                    Task: {dev.currentTaskTitle || "Idle / Standby"}
                  </div>
                </div>

                {/* Scoped permissions pill */}
                <div className="flex items-center gap-1 flex-wrap text-[9px] font-mono">
                  {dev.devicePermissions.slice(0, 3).map((perm, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {perm}
                    </span>
                  ))}
                  {dev.devicePermissions.length > 3 && (
                    <span className="text-slate-500">+{dev.devicePermissions.length - 3}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Task Continuity Simulator */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 flex items-center gap-2">
          <ArrowRightLeft className="w-4 h-4" />
          <span>Cross-Device Task Continuity Handoff Simulator</span>
        </h3>

        {handoffStatusMsg && (
          <div className="p-3 mb-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs text-blue-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
            <span>{handoffStatusMsg}</span>
          </div>
        )}

        <form onSubmit={handleExecuteHandoff} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label className="text-xs font-bold text-slate-400 block mb-1">From Device</label>
            <select
              value={fromDev}
              onChange={(e) => setFromDev(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200"
            >
              {devices.map(d => (
                <option key={d.deviceId} value={d.deviceId}>{d.deviceName} ({d.deviceId})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 block mb-1">To Target Device</label>
            <select
              value={toDev}
              onChange={(e) => setToDev(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200"
            >
              {devices.map(d => (
                <option key={d.deviceId} value={d.deviceId}>{d.deviceName} ({d.deviceId})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 block mb-1">Active Task to Transfer</label>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200 font-mono"
              required
            />
          </div>

          <button
            type="submit"
            className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-xs shadow flex items-center justify-center gap-2 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Execute Live Handoff</span>
          </button>
        </form>

        {/* Handoff History Records */}
        <div className="mt-4 pt-3 border-t border-slate-800/80">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
            Recent State Handoff History
          </span>
          <div className="space-y-2">
            {handoffs.map((ho) => (
              <div key={ho.handoffId} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-blue-400">#{ho.handoffId}</span>
                  <span className="font-bold text-white">{ho.taskTitle}</span>
                  <span className="text-slate-400 font-mono text-[11px]">
                    ({ho.fromDeviceId} → {ho.toDeviceId})
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-300">
                    {ho.status}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {new Date(ho.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
