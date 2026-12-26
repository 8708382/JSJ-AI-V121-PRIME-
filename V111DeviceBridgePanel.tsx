import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Flashlight, 
  Camera, 
  Bell, 
  Phone, 
  Users, 
  Battery, 
  Wifi, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Radio, 
  Activity 
} from 'lucide-react';
import { deviceBridge } from '../../v111/DeviceBridge';
import { DeviceActionResponse } from '../../v111/types';

interface V111DeviceBridgePanelProps {
  theme?: 'dark' | 'light';
}

export const V111DeviceBridgePanel: React.FC<V111DeviceBridgePanelProps> = ({
  theme = 'dark'
}) => {
  const [telemetry, setTelemetry] = useState<any>(null);
  const [torchState, setTorchState] = useState(false);
  const [lastAction, setLastAction] = useState<DeviceActionResponse | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [notificationText, setNotificationText] = useState('JSJ AI Sovereign Notification Active');

  const loadTelemetry = async () => {
    const info = await deviceBridge.getDeviceInfo();
    setTelemetry(info);
  };

  useEffect(() => {
    loadTelemetry();
  }, []);

  const handleToggleTorch = async () => {
    const nextState = !torchState;
    const res = await deviceBridge.setTorch(nextState);
    setLastAction(res);
    if (res.status === 'SUCCESS') {
      setTorchState(nextState);
    }
  };

  const handleSendNotification = async () => {
    const res = await deviceBridge.sendNotification('JSJ AI V111 Alert', notificationText);
    setLastAction(res);
  };

  const handleCall = async () => {
    if (!phoneNumber.trim()) return;
    const res = await deviceBridge.makePhoneCall(phoneNumber.trim());
    setLastAction(res);
  };

  const handlePickContact = async () => {
    const res = await deviceBridge.pickContact();
    setLastAction(res);
  };

  return (
    <div className={`p-4 md:p-6 space-y-6 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-teal-400" />
            <h1 className="text-xl md:text-2xl font-black tracking-tight">Android Device Bridge V111</h1>
          </div>
          <p className="text-xs text-slate-400">
            Native hardware abstraction layer. Real device controls: torch, camera, notifications, contacts, and hardware telemetry.
          </p>
        </div>

        <button
          type="button"
          onClick={loadTelemetry}
          className="px-3 py-1.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-xs font-bold flex items-center gap-1.5"
        >
          <Activity className="w-3.5 h-3.5 text-teal-400" />
          <span>Refresh Telemetry</span>
        </button>
      </div>

      {/* 2. Real Telemetry Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Battery Level</span>
            <Battery className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg font-black text-emerald-400">
            {telemetry?.battery?.level !== undefined ? `${telemetry.battery.level}%` : 'Desktop/N/A'}
          </div>
          <span className="text-[10px] text-slate-500">
            {telemetry?.battery?.charging ? '⚡ Charging' : 'Unplugged'}
          </span>
        </div>

        <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Network State</span>
            <Wifi className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-lg font-black text-cyan-400">
            {telemetry?.network?.online ? 'Online' : 'Offline'}
          </div>
          <span className="text-[10px] text-slate-500">
            Type: {telemetry?.network?.effectiveType || 'Standard'}
          </span>
        </div>

        <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Screen Geometry</span>
            <Smartphone className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-lg font-black text-purple-400">
            {telemetry?.screen?.width ? `${telemetry.screen.width}x${telemetry.screen.height}` : 'Detecting'}
          </div>
          <span className="text-[10px] text-slate-500">
            Orientation: {telemetry?.screen?.orientation || 'Landscape'}
          </span>
        </div>

        <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Hardware Bridge</span>
            <ShieldCheck className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-lg font-black text-teal-400">
            {deviceBridge.isAndroidDevice() ? 'Native Android' : 'Web Sandbox'}
          </div>
          <span className="text-[10px] text-slate-500 truncate">
            {telemetry?.platform || 'Standard Web'}
          </span>
        </div>
      </div>

      {/* 3. Action Execution Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Hardware Toggles: Torch, Contacts, Notifications */}
        <div className={`p-4 rounded-2xl border space-y-4 ${
          theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-teal-400" />
            <span>Hardware Sensors & Output</span>
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleToggleTorch}
              className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                torchState 
                  ? 'bg-amber-400 text-slate-950 font-bold border-amber-300 shadow-lg shadow-amber-500/20' 
                  : theme === 'dark' ? 'bg-slate-800/80 border-slate-700 hover:bg-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <Flashlight className={`w-6 h-6 ${torchState ? 'text-slate-950' : 'text-amber-400'}`} />
              <span className="text-xs font-bold">
                {torchState ? 'Torch: ON' : 'Toggle Torch'}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePickContact}
              className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                theme === 'dark' ? 'bg-slate-800/80 border-slate-700 hover:bg-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <Users className="w-6 h-6 text-indigo-400" />
              <span className="text-xs font-bold">Pick Contact</span>
            </button>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="text-xs font-semibold text-slate-400">Push Notification Tester</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={notificationText}
                onChange={(e) => setNotificationText(e.target.value)}
                placeholder="Alert text"
                className={`flex-1 p-2 text-xs rounded-xl border ${
                  theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={handleSendNotification}
                className="px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1 shrink-0"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Test Alert</span>
              </button>
            </div>
          </div>
        </div>

        {/* Telephony & Phone Dialer */}
        <div className={`p-4 rounded-2xl border space-y-4 ${
          theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Telephony & Communication</span>
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-400">Dial Phone Number</label>
              <div className="flex gap-2 mt-1">
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 9876543210"
                  className={`flex-1 p-2.5 text-xs rounded-xl border ${
                    theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleCall}
                  disabled={!phoneNumber.trim()}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </button>
              </div>
            </div>

            {/* Status Feedback Box */}
            {lastAction && (
              <div className={`p-3 rounded-xl border text-xs space-y-1 font-mono ${
                lastAction.status === 'SUCCESS' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' :
                lastAction.status === 'FAILED' ? 'bg-red-500/10 border-red-500/30 text-red-300' :
                'bg-amber-500/10 border-amber-500/30 text-amber-300'
              }`}>
                <div className="flex items-center gap-1.5 font-bold uppercase">
                  {lastAction.status === 'SUCCESS' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                  <span>Status: {lastAction.status}</span>
                </div>
                <p className="text-[11px] opacity-90">{lastAction.message}</p>
                {lastAction.data && (
                  <pre className="text-[10px] opacity-75 overflow-x-auto pt-1">
                    {JSON.stringify(lastAction.data, null, 2)}
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
