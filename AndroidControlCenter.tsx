import React, { useState } from "react";
import { 
  Smartphone, Phone, Camera, Zap, Users, Shield, Sliders, Play, 
  CheckCircle2, AlertTriangle, MessageSquare, Volume2, Wifi, Bluetooth,
  Battery, Cpu, HardDrive, Plus, Trash2, ExternalLink, Lock, ShieldCheck,
  Search, Sun, Moon, ToggleLeft, ToggleRight, Radio, RefreshCw, Send
} from "lucide-react";
import { DeviceContact, AndroidPermissionItem, SystemTelemetry } from "../../types/v110";

interface AndroidControlCenterProps {
  theme: "light" | "dark";
  telemetry: SystemTelemetry;
  onUpdateTelemetry: (updater: (prev: SystemTelemetry) => SystemTelemetry) => void;
  contacts: DeviceContact[];
  onAddContact: (contact: Omit<DeviceContact, "id">) => void;
  onDeleteContact: (id: string) => void;
  onInitiateCall: (name: string, phone: string) => void;
  onLaunchApp: (appName: string, packageName: string) => void;
  onShowToast: (msg: string) => void;
}

export default function AndroidControlCenter({
  theme,
  telemetry,
  onUpdateTelemetry,
  contacts,
  onAddContact,
  onDeleteContact,
  onInitiateCall,
  onLaunchApp,
  onShowToast
}: AndroidControlCenterProps) {
  // Sub-tabs within Android Control Center
  const [controlTab, setControlTab] = useState<"quick-toggles" | "dialer" | "contacts" | "apps" | "permissions">("quick-toggles");

  // Hardware states
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [wifiOn, setWifiOn] = useState(true);
  const [bluetoothOn, setBluetoothOn] = useState(true);
  const [dndOn, setDndOn] = useState(false);

  // Dialer states
  const [dialedNumber, setDialedNumber] = useState("");
  const [isCallingModalOpen, setIsCallingModalOpen] = useState(false);
  const [activeCallTarget, setActiveCallTarget] = useState<{ name: string; phone: string } | null>(null);

  // Contacts states
  const [searchContact, setSearchContact] = useState("");
  const [newContactName, setNewContactName] = useState("");
  const [newContactPhone, setNewContactPhone] = useState("");
  const [newContactRel, setNewContactRel] = useState("Collaborator");
  const [showAddContactModal, setShowAddContactModal] = useState(false);

  // Permissions state
  const [permissions, setPermissions] = useState<AndroidPermissionItem[]>([
    { id: "p1", permission: "RECORD_AUDIO", label: "Microphone Access", description: "Required for 'Hey JSJ' continuous wake-word and voice prompts.", granted: true, isDangerous: true },
    { id: "p2", permission: "CALL_PHONE", label: "Direct Phone Call", description: "Enables immediate dialing and voice-activated emergency calling.", granted: true, isDangerous: true },
    { id: "p3", permission: "READ_CONTACTS", label: "Read & Search Contacts", description: "Resolves names like 'Imran' or 'Papa' from contact database.", granted: true, isDangerous: false },
    { id: "p4", permission: "CAMERA", label: "Camera & Vision Preview", description: "Enables real-time camera visual analysis and flashlight control.", granted: true, isDangerous: true },
    { id: "p5", permission: "FLASHLIGHT", label: "Flashlight / Torch Hardware", description: "Direct hardware torch illumination controller.", granted: true, isDangerous: false },
    { id: "p6", permission: "POST_NOTIFICATIONS", label: "System Notification Channel", description: "Pushes status and proactive background alerts to Android status bar.", granted: true, isDangerous: false },
    { id: "p7", permission: "FOREGROUND_SERVICE", label: "Continuous Background Service", description: "Allows JSJ Sovereign OS to operate when phone screen is locked.", granted: true, isDangerous: false }
  ]);

  // Sensitive Action Confirmation Modal
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: "",
    description: "",
    onConfirm: () => {}
  });

  const toggleFlashlight = () => {
    const nextState = !flashlightOn;
    setFlashlightOn(nextState);
    onShowToast(`Flashlight ${nextState ? "ACTIVATED 🔦" : "TURNED OFF"}`);
  };

  const toggleCamera = () => {
    const nextState = !cameraActive;
    setCameraActive(nextState);
    onShowToast(`Camera preview ${nextState ? "STARTED 📷" : "STOPPED"}`);
  };

  const handleDialerPress = (num: string) => {
    if (dialedNumber.length < 15) {
      setDialedNumber((prev) => prev + num);
    }
  };

  const executeCallWithConfirmation = (name: string, phone: string) => {
    setConfirmModal({
      isOpen: true,
      title: `Confirm Phone Call`,
      description: `Are you sure you want to dial ${name} (${phone})? This will trigger the Android Telecom calling intent.`,
      onConfirm: () => {
        setConfirmModal((prev) => ({ ...prev, isOpen: false }));
        setActiveCallTarget({ name, phone });
        setIsCallingModalOpen(true);
        onInitiateCall(name, phone);
      }
    });
  };

  const appLaunchCatalog = [
    { name: "YouTube", packageName: "com.google.android.youtube", icon: "▶️", color: "bg-red-500/20 text-red-400 border-red-500/30" },
    { name: "WhatsApp", packageName: "com.whatsapp", icon: "💬", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
    { name: "Camera", packageName: "com.android.camera", icon: "📷", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
    { name: "Chrome", packageName: "com.android.chrome", icon: "🌐", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
    { name: "Instagram", packageName: "com.instagram.android", icon: "📸", color: "bg-pink-500/20 text-pink-400 border-pink-500/30" },
    { name: "Settings", packageName: "com.android.settings", icon: "⚙️", color: "bg-slate-500/20 text-slate-300 border-slate-500/30" },
    { name: "Maps", packageName: "com.google.android.apps.maps", icon: "🗺️", color: "bg-teal-500/20 text-teal-400 border-teal-500/30" },
    { name: "Calculator", packageName: "com.google.android.calculator", icon: "🧮", color: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30" }
  ];

  const filteredContacts = contacts.filter((c) => 
    c.name.toLowerCase().includes(searchContact.toLowerCase()) || 
    c.phone.includes(searchContact)
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Android OS Banner */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" 
          ? "bg-slate-900/90 border-slate-800 text-slate-100" 
          : "bg-white border-zinc-200 text-zinc-900 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 font-black shadow-md">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">Android Control Center</h3>
                <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Native Bridge Connected
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Hardware controllers, phone dialer, contacts manager, app launching & permissions security.
              </p>
            </div>
          </div>

          {/* Quick Hardware Indicators */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleFlashlight}
              className={`p-2.5 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all ${
                flashlightOn 
                  ? "bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/30 animate-pulse"
                  : theme === "dark" ? "bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200" : "bg-zinc-100 text-zinc-600 border-zinc-200"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Torch: {flashlightOn ? "ON" : "OFF"}</span>
            </button>

            <button
              onClick={toggleCamera}
              className={`p-2.5 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all ${
                cameraActive 
                  ? "bg-blue-500 text-white border-blue-400 shadow-lg shadow-blue-500/30"
                  : theme === "dark" ? "bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200" : "bg-zinc-100 text-zinc-600 border-zinc-200"
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Camera: {cameraActive ? "ACTIVE" : "OFF"}</span>
            </button>
          </div>
        </div>

        {/* JSJ CONTROL Status Bar */}
        <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">🔋 Battery: {telemetry.batteryLevel}%</span>
            <span>|</span>
            <span className="text-cyan-400 font-bold">🧠 Memory: 6.28 GB Free</span>
            <span>|</span>
            <span className="text-amber-400 font-bold">📶 Network: Connected (12ms)</span>
          </div>
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
            JSJ CONTROL ACTIVE
          </span>
        </div>

        {/* 6 Quick Action Buttons */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
          {[
            { label: "Torch", icon: Zap, action: toggleFlashlight, active: flashlightOn, color: "text-amber-400" },
            { label: "Camera", icon: Camera, action: toggleCamera, active: cameraActive, color: "text-blue-400" },
            { label: "Apps", icon: Smartphone, action: () => setControlTab("apps"), active: controlTab === "apps", color: "text-purple-400" },
            { label: "Calls", icon: Phone, action: () => setControlTab("dialer"), active: controlTab === "dialer", color: "text-emerald-400" },
            { label: "Messages", icon: MessageSquare, action: () => setControlTab("contacts"), active: controlTab === "contacts", color: "text-cyan-400" },
            { label: "Reminders", icon: Sliders, action: () => setControlTab("quick-toggles"), active: controlTab === "quick-toggles", color: "text-rose-400" }
          ].map((btn, idx) => {
            const Icon = btn.icon;
            return (
              <button
                key={idx}
                onClick={btn.action}
                className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                  btn.active 
                    ? "bg-amber-400/20 border-amber-400/60 shadow-sm" 
                    : "bg-slate-950/60 border-slate-800 hover:bg-slate-800/80"
                }`}
              >
                <Icon className={`w-4 h-4 ${btn.color}`} />
                <span className="text-[11px] font-bold text-slate-200">{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sub-Navigation Buttons */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800/80">
          {[
            { id: "quick-toggles", label: "⚡ Quick Toggles & Telemetry" },
            { id: "dialer", label: "📞 Direct Dialer" },
            { id: "contacts", label: `👤 Contacts Directory (${contacts.length})` },
            { id: "apps", label: "📱 App Launch Dispatcher" },
            { id: "permissions", label: "🛡️ Permission Manager" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setControlTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                controlTab === tab.id
                  ? "bg-amber-400 text-slate-950 shadow-md font-black"
                  : theme === "dark"
                    ? "bg-slate-800/70 hover:bg-slate-800 text-slate-300"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: QUICK TOGGLES & HARDWARE DASHBOARD */}
      {controlTab === "quick-toggles" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Flashlight Tile */}
            <div 
              onClick={toggleFlashlight}
              className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                flashlightOn 
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-300" 
                  : theme === "dark" ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-white border-zinc-200 text-zinc-700"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <Zap className={`w-5 h-5 ${flashlightOn ? "text-amber-400 animate-bounce" : "text-slate-500"}`} />
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${flashlightOn ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                  {flashlightOn ? "ON" : "OFF"}
                </span>
              </div>
              <div>
                <div className="font-bold text-sm">Flashlight / Torch</div>
                <div className="text-[10px] text-slate-500">Hardware LED toggle</div>
              </div>
            </div>

            {/* Camera Preview Tile */}
            <div 
              onClick={toggleCamera}
              className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                cameraActive 
                  ? "bg-blue-500/20 border-blue-500/50 text-blue-300" 
                  : theme === "dark" ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-white border-zinc-200 text-zinc-700"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <Camera className={`w-5 h-5 ${cameraActive ? "text-blue-400" : "text-slate-500"}`} />
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${cameraActive ? "bg-blue-400 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                  {cameraActive ? "LIVE" : "OFF"}
                </span>
              </div>
              <div>
                <div className="font-bold text-sm">Camera Stream</div>
                <div className="text-[10px] text-slate-500">Vision & AI scan</div>
              </div>
            </div>

            {/* Wi-Fi Tile */}
            <div 
              onClick={() => {
                setWifiOn(!wifiOn);
                onShowToast(`Wi-Fi ${!wifiOn ? "ENABLED" : "DISABLED"}`);
              }}
              className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                wifiOn 
                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300" 
                  : theme === "dark" ? "bg-slate-900/60 border-slate-800 text-slate-400" : "bg-white border-zinc-200 text-zinc-400"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <Wifi className={`w-5 h-5 ${wifiOn ? "text-emerald-400" : "text-slate-500"}`} />
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${wifiOn ? "bg-emerald-400 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                  {wifiOn ? "CONNECTED" : "OFF"}
                </span>
              </div>
              <div>
                <div className="font-bold text-sm">Wi-Fi Network</div>
                <div className="text-[10px] text-slate-500">High-speed 5G Band</div>
              </div>
            </div>

            {/* Bluetooth Tile */}
            <div 
              onClick={() => {
                setBluetoothOn(!bluetoothOn);
                onShowToast(`Bluetooth ${!bluetoothOn ? "ACTIVE" : "STANDBY"}`);
              }}
              className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                bluetoothOn 
                  ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300" 
                  : theme === "dark" ? "bg-slate-900/60 border-slate-800 text-slate-400" : "bg-white border-zinc-200 text-zinc-400"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <Bluetooth className={`w-5 h-5 ${bluetoothOn ? "text-indigo-400" : "text-slate-500"}`} />
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${bluetoothOn ? "bg-indigo-400 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                  {bluetoothOn ? "ACTIVE" : "OFF"}
                </span>
              </div>
              <div>
                <div className="font-bold text-sm">Bluetooth 5.3</div>
                <div className="text-[10px] text-slate-500">Earbuds & Wearable</div>
              </div>
            </div>
          </div>

          {/* Camera Viewport if Active */}
          {cameraActive && (
            <div className="p-4 rounded-2xl bg-slate-950 border-2 border-blue-500/40 text-center animate-fadeIn relative overflow-hidden">
              <div className="aspect-video w-full max-w-xl mx-auto rounded-xl bg-slate-900 flex flex-col items-center justify-center relative border border-slate-800">
                <div className="absolute top-3 left-3 flex items-center gap-2 bg-slate-950/80 px-2 py-1 rounded text-[10px] font-mono text-emerald-400 border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  CAMERA_HARDWARE: ONLINE (1080p 60FPS)
                </div>
                <Camera className="w-12 h-12 text-blue-400/60 animate-pulse mb-2" />
                <span className="text-xs text-slate-300 font-bold">Live Camera Vision Sensor Activated</span>
                <span className="text-[11px] text-slate-500">Optical character recognition & environmental context scanning ready</span>
              </div>
            </div>
          )}

          {/* Flashlight Simulation Screen Beam if Active */}
          {flashlightOn && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-400 text-slate-950 font-black text-center shadow-2xl animate-pulse">
              <div className="flex items-center justify-center gap-2 text-sm uppercase tracking-widest">
                <Zap className="w-5 h-5 fill-slate-950" />
                FLASHLIGHT TORCH BEAM ACTIVE (100% LUMENS)
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DIALER */}
      {controlTab === "dialer" && (
        <div className={`p-6 rounded-2xl border max-w-md mx-auto ${
          theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
        }`}>
          <div className="text-center mb-4">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Android Telecom Calling Intent</span>
            <div className="h-14 flex items-center justify-center border-b border-slate-800 mt-2 px-3">
              <span className="text-2xl font-mono font-black tracking-widest text-slate-100">
                {dialedNumber || <span className="text-slate-600 text-base font-normal">Enter phone number...</span>}
              </span>
            </div>
          </div>

          {/* Dialpad Matrix */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((key) => (
              <button
                key={key}
                onClick={() => handleDialerPress(key)}
                className={`py-3.5 rounded-xl font-mono text-lg font-bold transition-all ${
                  theme === "dark"
                    ? "bg-slate-800 hover:bg-slate-700 text-slate-200 active:scale-95"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 active:scale-95"
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          {/* Dialer Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDialedNumber("")}
              className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
            >
              Clear
            </button>
            <button
              onClick={() => {
                if (dialedNumber) {
                  executeCallWithConfirmation("Direct Dial", dialedNumber);
                } else {
                  onShowToast("Please enter a phone number to dial.");
                }
              }}
              className="w-2/3 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 hover:opacity-95 active:scale-98"
            >
              <Phone className="w-4 h-4 fill-slate-950" />
              <span>Call Now</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: CONTACTS DIRECTORY */}
      {controlTab === "contacts" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2 justify-between items-stretch sm:items-center">
            <div className="relative flex-grow max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchContact}
                onChange={(e) => setSearchContact(e.target.value)}
                placeholder="Search contact by name or number..."
                className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs border ${
                  theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-zinc-50 border-zinc-300 text-zinc-900"
                }`}
              />
            </div>
            <button
              onClick={() => setShowAddContactModal(true)}
              className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Contact</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${
                  theme === "dark" ? "bg-slate-900/60 border-slate-800 text-slate-200" : "bg-white border-zinc-200 text-zinc-800 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-slate-950 ${contact.avatarColor}`}>
                    {contact.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-sm flex items-center gap-2">
                      {contact.name}
                      <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-800 text-slate-400">
                        {contact.relationship}
                      </span>
                    </h5>
                    <p className="text-xs font-mono text-slate-400">{contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => executeCallWithConfirmation(contact.name, contact.phone)}
                    className="p-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30"
                    title="Direct Call"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDeleteContact(contact.id)}
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20"
                    title="Delete Contact"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: APP LAUNCH DISPATCHER */}
      {controlTab === "apps" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Installed Native Android Applications</span>
            <span className="text-[11px] text-slate-500">Voice command: "Hey JSJ, YouTube kholo"</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {appLaunchCatalog.map((app) => (
              <div
                key={app.packageName}
                onClick={() => onLaunchApp(app.name, app.packageName)}
                className={`p-4 rounded-xl border cursor-pointer transition-all hover:scale-102 ${app.color} flex flex-col justify-between`}
              >
                <div className="text-2xl mb-2">{app.icon}</div>
                <div>
                  <div className="font-bold text-sm">{app.name}</div>
                  <div className="text-[10px] opacity-70 font-mono truncate">{app.packageName}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: PERMISSIONS MANAGER */}
      {controlTab === "permissions" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Android Runtime Permission Security</span>
            <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> All critical permissions verified
            </span>
          </div>

          {permissions.map((perm) => (
            <div
              key={perm.id}
              className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                theme === "dark" ? "bg-slate-900/60 border-slate-800 text-slate-200" : "bg-white border-zinc-200 text-zinc-800 shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <h5 className="font-bold text-sm">{perm.label}</h5>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                    android.permission.{perm.permission}
                  </span>
                  {perm.isDangerous && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 font-bold">
                      Dangerous Permission
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{perm.description}</p>
              </div>

              <button
                onClick={() => {
                  setPermissions((prev) =>
                    prev.map((p) => p.id === perm.id ? { ...p, granted: !p.granted } : p)
                  );
                  onShowToast(`${perm.label} set to ${!perm.granted ? "GRANTED" : "DENIED"}`);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  perm.granted
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                    : "bg-rose-500/20 text-rose-400 border-rose-500/40"
                }`}
              >
                {perm.granted ? "✓ GRANTED" : "✕ DENIED"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add Contact Modal */}
      {showAddContactModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm p-6 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl animate-scaleUp">
            <h4 className="text-base font-bold mb-4">Add Device Contact</h4>
            <div className="space-y-3 mb-4">
              <div>
                <label className="text-xs text-slate-400">Contact Name</label>
                <input
                  type="text"
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                  placeholder="e.g. Sohil / Imran / Boss"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Phone Number</label>
                <input
                  type="text"
                  value={newContactPhone}
                  onChange={(e) => setNewContactPhone(e.target.value)}
                  placeholder="e.g. +91 99887-76655"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowAddContactModal(false)}
                className="w-1/2 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (newContactName && newContactPhone) {
                    onAddContact({
                      name: newContactName,
                      phone: newContactPhone,
                      email: `${newContactName.toLowerCase()}@jsj.ai`,
                      relationship: newContactRel,
                      avatarColor: "bg-[#ffd700]"
                    });
                    setNewContactName("");
                    setNewContactPhone("");
                    setShowAddContactModal(false);
                    onShowToast("Contact saved successfully.");
                  }
                }}
                className="w-1/2 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-black"
              >
                Save Contact
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sensitive Action Confirmation Dialog */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm p-6 rounded-2xl bg-slate-900 border-2 border-amber-500/50 text-slate-100 shadow-2xl animate-scaleUp text-left">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-3">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold mb-1">{confirmModal.title}</h4>
            <p className="text-xs text-slate-400 mb-5 leading-relaxed">{confirmModal.description}</p>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmModal((prev) => ({ ...prev, isOpen: false }))}
                className="w-1/2 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={confirmModal.onConfirm}
                className="w-1/2 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 text-xs font-black shadow"
              >
                Confirm & Proceed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Call Simulator Modal */}
      {isCallingModalOpen && activeCallTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center shadow-2xl animate-scaleUp">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto mb-4 animate-pulse">
              <Phone className="w-9 h-9" />
            </div>
            <h4 className="text-xl font-black text-slate-100">{activeCallTarget.name}</h4>
            <p className="text-sm font-mono text-slate-400 mt-1">{activeCallTarget.phone}</p>
            <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              📞 Calling via SIM 1 (VoLTE HD)...
            </span>
            <div className="mt-8">
              <button
                onClick={() => {
                  setIsCallingModalOpen(false);
                  setActiveCallTarget(null);
                  onShowToast("Call disconnected.");
                }}
                className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-sm shadow-lg shadow-rose-600/30"
              >
                End Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
