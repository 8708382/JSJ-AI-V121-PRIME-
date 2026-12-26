import React, { useState, useEffect } from "react";
import { 
  Smartphone, Monitor, Globe, ShieldCheck, ShieldAlert, 
  Battery, BatteryCharging, Wifi, Plus, Trash2, RefreshCw,
  Cpu, HardDrive, CheckCircle2, AlertTriangle, Zap
} from "lucide-react";
import { JSJDevice } from "../../shared/types/v110_6";

interface DeviceMeshOverviewProps {
  theme: "light" | "dark";
  onSelectDevice?: (device: JSJDevice) => void;
}

export default function DeviceMeshOverview({ theme }: DeviceMeshOverviewProps) {
  const [devices, setDevices] = useState<JSJDevice[]>([]);
  const [loading, setLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [newDeviceName, setNewDeviceName] = useState("");
  const [newDeviceType, setNewDeviceType] = useState<"android" | "web" | "desktop">("android");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const fetchDevices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v110.6/devices");
      const data = await res.json();
      if (data.success && data.devices) {
        setDevices(data.devices);
      }
    } catch (err) {
      console.error("Failed to fetch mesh devices:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const handleTrust = async (deviceId: string) => {
    try {
      const res = await fetch(`/api/v110.6/devices/${deviceId}/trust`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ operatorId: "usr_sovereign_01" }),
      });
      const data = await res.json();
      if (data.success) {
        setStatusMsg(`Device trusted successfully.`);
        fetchDevices();
      }
    } catch (err: any) {
      setStatusMsg(`Error: ${err.message}`);
    }
  };

  const handleRevoke = async (deviceId: string) => {
    try {
      const res = await fetch(`/api/v110.6/devices/${deviceId}/revoke`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: "Operator manual security revocation" }),
      });
      const data = await res.json();
      if (data.success) {
        setStatusMsg(`Device trust revoked.`);
        fetchDevices();
      }
    } catch (err: any) {
      setStatusMsg(`Error: ${err.message}`);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeviceName.trim()) return;

    try {
      const res = await fetch("/api/v110.6/devices/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "usr_sovereign_01",
          type: newDeviceType,
          name: newDeviceName,
          capabilities: newDeviceType === "desktop" ? ["heavy_compute", "ast_compiler"] : ["chat_ui", "voice_input"],
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNewDeviceName("");
        setIsRegistering(false);
        setStatusMsg(`Device "${data.device.name}" registered in Sovereign Mesh.`);
        fetchDevices();
      }
    } catch (err: any) {
      setStatusMsg(`Registration failed: ${err.message}`);
    }
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "android": return <Smartphone className="w-5 h-5 text-emerald-400" />;
      case "desktop": return <Monitor className="w-5 h-5 text-blue-400" />;
      default: return <Globe className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <div className={`p-5 rounded-2xl border ${theme === "dark" ? "bg-slate-900/80 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              Sovereign Device Mesh
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {devices.filter((d) => d.status === "online").length} Online
              </span>
            </h3>
            <p className="text-xs text-slate-400">One JSJ AI Brain across Android, Web & Desktop</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchDevices}
            disabled={loading}
            className="p-1.5 rounded-lg border border-slate-700/50 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
            title="Refresh Devices"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Device
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="mb-3 px-3 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs flex items-center justify-between">
          <span>{statusMsg}</span>
          <button onClick={() => setStatusMsg(null)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Registration Form Dropdown */}
      {isRegistering && (
        <form onSubmit={handleRegister} className={`mb-4 p-3.5 rounded-xl border ${theme === "dark" ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
          <h4 className="text-xs font-bold text-slate-200 mb-2">Register New Trusted Node</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
            <input
              type="text"
              placeholder="Device name (e.g. MacBook Pro M3)"
              value={newDeviceName}
              onChange={(e) => setNewDeviceName(e.target.value)}
              className="sm:col-span-2 px-3 py-1.5 rounded-lg text-xs bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              required
            />
            <select
              value={newDeviceType}
              onChange={(e: any) => setNewDeviceType(e.target.value)}
              className="px-2 py-1.5 rounded-lg text-xs bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="android">Android Phone / Tablet</option>
              <option value="desktop">Desktop / Workstation</option>
              <option value="web">Web Browser Client</option>
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsRegistering(false)}
              className="px-3 py-1 rounded-lg text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium"
            >
              Confirm Register
            </button>
          </div>
        </form>
      )}

      {/* Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {devices.map((device) => {
          const isOnline = device.status === "online";
          const isTrusted = device.trusted;

          return (
            <div
              key={device.id}
              className={`p-3.5 rounded-xl border transition flex flex-col justify-between ${
                theme === "dark"
                  ? "bg-slate-950/60 border-slate-800/80 hover:border-slate-700"
                  : "bg-slate-50 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
                      {getDeviceIcon(device.type)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 line-clamp-1">{device.name}</h4>
                      <span className="text-[10px] text-slate-400 font-mono capitalize">{device.type}</span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                      isOnline
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-slate-700/20 text-slate-400 border border-slate-700/40"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? "bg-emerald-400 animate-pulse" : "bg-slate-500"}`} />
                    {device.status}
                  </span>
                </div>

                {/* Telemetry Chips */}
                <div className="flex items-center gap-3 text-[11px] text-slate-400 mb-2.5">
                  {device.batteryLevel !== undefined && (
                    <span className="flex items-center gap-1">
                      {device.isCharging ? (
                        <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Battery className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      {device.batteryLevel}%
                    </span>
                  )}
                  {device.networkType && (
                    <span className="flex items-center gap-1 capitalize">
                      <Wifi className="w-3.5 h-3.5 text-blue-400" />
                      {device.networkType}
                    </span>
                  )}
                  {device.hardwareSpecs && (
                    <span className="flex items-center gap-1">
                      <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                      {device.hardwareSpecs.cpuCores}c / {device.hardwareSpecs.memoryGb}GB
                    </span>
                  )}
                </div>

                {/* Capabilities */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {device.capabilities.slice(0, 3).map((cap, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/50"
                    >
                      {cap}
                    </span>
                  ))}
                  {device.capabilities.length > 3 && (
                    <span className="text-[9px] text-slate-500">+{device.capabilities.length - 3}</span>
                  )}
                </div>
              </div>

              {/* Trust Footer */}
              <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 text-[11px]">
                  {isTrusted ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                  )}
                  <span className={isTrusted ? "text-emerald-400 font-medium" : "text-rose-400 font-medium"}>
                    {isTrusted ? "Trusted" : "Untrusted"}
                  </span>
                </span>

                <div className="flex items-center gap-1.5">
                  {isTrusted ? (
                    <button
                      onClick={() => handleRevoke(device.id)}
                      className="text-[10px] text-rose-400 hover:text-rose-300 font-medium px-2 py-0.5 rounded border border-rose-500/20 hover:bg-rose-500/10 transition"
                    >
                      Revoke
                    </button>
                  ) : (
                    <button
                      onClick={() => handleTrust(device.id)}
                      className="text-[10px] text-emerald-400 hover:text-emerald-300 font-medium px-2 py-0.5 rounded border border-emerald-500/20 hover:bg-emerald-500/10 transition"
                    >
                      Grant Trust
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
