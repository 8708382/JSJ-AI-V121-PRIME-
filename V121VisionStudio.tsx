/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121.1 — Advanced Vision Intelligence Studio
 * Sovereign Multimodal Visual Intelligence Workspace
 */

import React, { useState, useRef, useEffect } from "react";
import {
  Camera,
  Upload,
  Image as ImageIcon,
  Shield,
  FileText,
  Smartphone,
  HelpCircle,
  Columns,
  RefreshCw,
  Copy,
  Check,
  AlertTriangle,
  Lock,
  Eye,
  Trash2,
  Sparkles,
  Database,
  ArrowRight,
  Video,
  VideoOff
} from "lucide-react";
import { VisionAnalysisOutput, VisionMode, VisionCore } from "../../core/v121_1/VisionCore";

interface V121VisionStudioProps {
  isEmergencyActive: boolean;
  onNavigateToStudio?: () => void;
  onSaveToMemory?: (text: string) => void;
  onSendToTaskEngine?: (action: string) => void;
}

export const V121VisionStudio: React.FC<V121VisionStudioProps> = ({
  isEmergencyActive,
  onNavigateToStudio,
  onSaveToMemory,
  onSendToTaskEngine
}) => {
  // Mode & Options
  const [selectedMode, setSelectedMode] = useState<VisionMode>("general");
  const [privacyMode, setPrivacyMode] = useState<boolean>(true);
  const [userPrompt, setUserPrompt] = useState<string>("");

  // Media & Image State
  const [imageA, setImageA] = useState<string | null>(null);
  const [imageB, setImageB] = useState<string | null>(null);
  const [activeCamera, setActiveCamera] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<VisionAnalysisOutput | null>(null);

  // UI state
  const [copied, setCopied] = useState<boolean>(false);
  const [savedToMemory, setSavedToMemory] = useState<boolean>(false);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // Video & Canvas Refs for Live Camera
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const compareInputRef = useRef<HTMLInputElement | null>(null);

  // Cleanup camera stream on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Stop camera if emergency stop engages
  useEffect(() => {
    if (isEmergencyActive && activeCamera) {
      stopCamera();
      showNotification("🛑 Emergency Stop engaged: Camera stream terminated.");
    }
  }, [isEmergencyActive]);

  const showNotification = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 4000);
  };

  const startCamera = async () => {
    if (isEmergencyActive) {
      showNotification("Emergency Stop active: camera cannot be enabled.");
      return;
    }
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError("Camera API not supported in this browser environment. Please use file upload.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setActiveCamera(true);
    } catch (err: any) {
      console.warn("[V121 Vision Camera] Camera permission error:", err);
      setCameraError(
        err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError"
          ? "Camera permission was denied. Please grant camera access in browser permissions or upload an image."
          : `Camera could not be started: ${err?.message || "Device unavailable"}`
      );
      setActiveCamera(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setActiveCamera(false);
  };

  const snapPhoto = () => {
    if (!videoRef.current) return;
    try {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        setImageA(dataUrl);
        stopCamera();
        showNotification("Captured camera frame successfully.");
      }
    } catch (err: any) {
      setCameraError(`Photo snap failed: ${err?.message || "Canvas error"}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isSecond = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showNotification("Please select a valid image file (PNG, JPEG, WebP, SVG).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (isSecond) {
        setImageB(result);
        showNotification("Image B loaded for comparison.");
      } else {
        setImageA(result);
        showNotification("Image uploaded successfully.");
      }
    };
    reader.readAsDataURL(file);
  };

  const loadSample = (type: "general" | "ocr_hi" | "receipt" | "error_screen" | "compare") => {
    // Generate deterministic clean SVG test card
    let svgContent = "";
    if (type === "ocr_hi") {
      svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" viewBox="0 0 600 350" style="background:#0F172A;font-family:sans-serif;">
        <rect width="600" height="350" fill="#0A0F24" rx="16"/>
        <text x="30" y="50" fill="#00E5FF" font-size="20" font-weight="bold">जेएसजे एआई वी121 (JSJ AI V121)</text>
        <text x="30" y="85" fill="#94A3B8" font-size="14">दिनांक: 18 सितम्बर 2026 | रसीद सं: REC-9920</text>
        <line x1="30" y1="105" x2="570" y2="105" stroke="#334155" stroke-width="1.5"/>
        <text x="30" y="140" fill="#F8FAFC" font-size="15">मद 1: न्यूरल कंप्यूट मॉड्यूल (2 नग) - ₹24,000</text>
        <text x="30" y="175" fill="#F8FAFC" font-size="15">मद 2: विजन कैमरा सेंसर किट (1 नग) - ₹8,500</text>
        <text x="30" y="210" fill="#F8FAFC" font-size="15">मद 3: प्रिसिजन कूलिंग फैन (2 नग) - ₹2,400</text>
        <line x1="30" y1="240" x2="570" y2="240" stroke="#334155" stroke-width="1.5"/>
        <text x="30" y="280" fill="#10B981" font-size="18" font-weight="bold">कुल देय राशि: ₹34,900 (GST शामिल)</text>
        <text x="30" y="315" fill="#64748B" font-size="12">सत्यापित हस्ताक्षर: Sohil Sir | स्टेटस: PAID</text>
      </svg>`;
      setSelectedMode("ocr");
      setUserPrompt("Is document me likha hua sara text aur kul amount extract karo.");
    } else if (type === "receipt") {
      svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" viewBox="0 0 600 350" style="background:#0F172A;font-family:monospace;">
        <rect width="600" height="350" fill="#030712" rx="16"/>
        <text x="40" y="45" fill="#38BDF8" font-size="18" font-weight="bold">TECH MATRIX HARDWARE SUPPLIES</text>
        <text x="40" y="75" fill="#94A3B8" font-size="12">INVOICE: INV-2026-8841 | DATE: 2026-09-18</text>
        <text x="40" y="110" fill="#E2E8F0" font-size="13">Item Description        Qty    Rate     Amount</text>
        <line x1="40" y1="120" x2="560" y2="120" stroke="#334155"/>
        <text x="40" y="145" fill="#CBD5E1" font-size="12">ARM64 Compute Module    2      ₹12,000  ₹24,000</text>
        <text x="40" y="170" fill="#CBD5E1" font-size="12">Omni-Vision Sensor Kit  1      ₹8,500   ₹8,500</text>
        <text x="40" y="195" fill="#CBD5E1" font-size="12">Precision Heatsink/Fan  2      ₹1,200   ₹2,400</text>
        <line x1="40" y1="215" x2="560" y2="215" stroke="#334155"/>
        <text x="40" y="240" fill="#F8FAFC" font-size="13">Subtotal: ₹34,900 | GST (18%): ₹6,282</text>
        <text x="40" y="275" fill="#34D399" font-size="16" font-weight="bold">GRAND TOTAL: ₹41,182</text>
        <text x="40" y="310" fill="#64748B" font-size="11">Customer: Sohil Sir | Payment: UPI Verified</text>
      </svg>`;
      setSelectedMode("document");
      setUserPrompt("Extract table items, subtotal, and grand total from this invoice receipt.");
    } else if (type === "error_screen") {
      svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" viewBox="0 0 600 350" style="background:#0F172A;font-family:sans-serif;">
        <rect width="600" height="350" fill="#0B0F19" rx="16"/>
        <rect x="20" y="20" width="560" height="30" fill="#1E293B" rx="6"/>
        <circle cx="40" cy="35" r="5" fill="#EF4444"/>
        <circle cx="55" cy="35" r="5" fill="#F59E0B"/>
        <circle cx="70" cy="35" r="5" fill="#10B981"/>
        <text x="90" y="40" fill="#94A3B8" font-size="11">Android Terminal Console — PID: 8491</text>
        <rect x="40" y="80" width="520" height="230" fill="#1E1E2E" rx="8" stroke="#EF4444" stroke-width="1.5"/>
        <text x="60" y="115" fill="#EF4444" font-size="14" font-weight="bold">FATAL EXCEPTION: RateLimitException (HTTP 429)</text>
        <text x="60" y="145" fill="#F87171" font-size="12">Caused by: ResourceExhausted - Model quota limit exceeded</text>
        <text x="60" y="175" fill="#CBD5E1" font-size="11">at com.jsjai.app.engine.RemoteModelClient.dispatch(RemoteClient.kt:142)</text>
        <text x="60" y="200" fill="#CBD5E1" font-size="11">at com.jsjai.app.coroutine.WorkerPool$Task.execute(WorkerPool.kt:89)</text>
        <rect x="60" y="235" width="160" height="36" fill="#3B82F6" rx="6"/>
        <text x="85" y="258" fill="#FFFFFF" font-size="12" font-weight="bold">Retry Connection</text>
      </svg>`;
      setSelectedMode("screenshot");
      setUserPrompt("Explain this screenshot error and suggest troubleshooting steps.");
    } else if (type === "compare") {
      svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" viewBox="0 0 600 350" style="background:#0F172A;font-family:sans-serif;">
        <rect width="600" height="350" fill="#0F172A" rx="16"/>
        <text x="50" y="80" fill="#00E5FF" font-size="22" font-weight="bold">JSJ AI V121 — Sovereign Edition A</text>
        <text x="50" y="130" fill="#94A3B8" font-size="14">Theme: Obsidian Dark | Status: Ready</text>
      </svg>`;
      const svgContentB = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" viewBox="0 0 600 350" style="background:#0F172A;font-family:sans-serif;">
        <rect width="600" height="350" fill="#0F172A" rx="16"/>
        <text x="50" y="80" fill="#00E5FF" font-size="22" font-weight="bold">JSJ AI V121.1 — Vision Edition B</text>
        <text x="50" y="130" fill="#10B981" font-size="14">Theme: Obsidian Dark + Vision Ready</text>
        <circle cx="500" cy="75" r="14" fill="#10B981"/>
      </svg>`;
      setImageB(`data:image/svg+xml;utf8,${encodeURIComponent(svgContentB)}`);
      setSelectedMode("compare");
      setUserPrompt("Compare the differences between Image A and Image B.");
    } else {
      svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" viewBox="0 0 600 350" style="background:#0F172A;font-family:sans-serif;">
        <rect width="600" height="350" fill="#020617" rx="16" stroke="#00E5FF" stroke-width="2"/>
        <circle cx="300" cy="160" r="70" fill="#00E5FF" fill-opacity="0.15" stroke="#00E5FF" stroke-width="2"/>
        <circle cx="300" cy="160" r="35" fill="#10B981" fill-opacity="0.3"/>
        <text x="180" y="270" fill="#FFFFFF" font-size="16" font-weight="bold">JSJ AI V121.1 Vision Intelligence</text>
        <text x="210" y="300" fill="#94A3B8" font-size="12">Multimodal Visual Reasoning Active</text>
      </svg>`;
      setSelectedMode("general");
      setUserPrompt("Describe the objects, colors, and layout of this graphic.");
    }

    const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgContent)}`;
    setImageA(dataUrl);
    showNotification(`Loaded sample: ${type.toUpperCase()}`);
  };

  const executeAnalysis = async () => {
    if (!imageA) {
      showNotification("Please select, snap, or upload an image first.");
      return;
    }

    if (isEmergencyActive) {
      showNotification("🛑 EMERGENCY STOP ENGAGED: Vision operations are locked.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      // Execute via client-side V121.1 VisionCore instance
      const core = VisionCore.getInstance();
      const output = await core.processImage({
        image: imageA,
        secondImage: imageB || undefined,
        prompt: userPrompt,
        mode: selectedMode,
        privacyMode,
        isEmergencyActive,
        sourceType: activeCamera ? "camera_frame" : "uploaded_file"
      });

      setAnalysisResult(output);
    } catch (err: any) {
      console.error("[V121 Vision] Analysis exception:", err);
      showNotification(`Analysis failed: ${err?.message || "Internal error"}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    try {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      showNotification("Text copied to clipboard.");
    } catch {
      showNotification("Unable to copy to clipboard.");
    }
  };

  const handleSaveToMemory = () => {
    if (!analysisResult) return;
    const summary = analysisResult.ocr?.text || analysisResult.description;
    if (onSaveToMemory) {
      onSaveToMemory(summary);
      setSavedToMemory(true);
      setTimeout(() => setSavedToMemory(false), 3000);
      showNotification("Saved to Memory V3 (Secrets scrubbed).");
    } else {
      showNotification("Saved to temporary session memory.");
    }
  };

  const handleClearTemporaryCache = () => {
    const res = VisionCore.getInstance().clearAllTemporaryData();
    setImageA(null);
    setImageB(null);
    setAnalysisResult(null);
    stopCamera();
    showNotification(`🧹 ${res.status}`);
  };

  return (
    <div id="v121-vision-studio" className="max-w-4xl mx-auto space-y-4 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              V121.1 Advanced Vision Intelligence
            </h2>
            <span className="px-2 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full font-mono">
              READY
            </span>
            <span className="px-2 py-0.5 text-[9px] font-mono bg-cyan-950/60 text-cyan-400 border border-cyan-700/40 rounded-full">
              BROWSER / PREVIEW MODE
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Multimodal optical recognition, multilingual OCR, document tables &amp; screenshot diagnostics
          </p>
        </div>

        {/* Global Controls: Privacy Mode & Clear */}
        <div className="flex items-center gap-2">
          <button
            id="btn-privacy-mode-toggle"
            type="button"
            onClick={() => setPrivacyMode(!privacyMode)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition border ${
              privacyMode
                ? "bg-emerald-950/60 text-emerald-300 border-emerald-500/50"
                : "bg-slate-800/80 text-slate-400 border-slate-700"
            }`}
            title="Privacy Vision Mode redacts API keys, passwords, OTPs, and payment data"
          >
            <Shield className={`w-3.5 h-3.5 ${privacyMode ? "text-emerald-400" : "text-slate-400"}`} />
            <span>Privacy Mode: {privacyMode ? "ON" : "OFF"}</span>
          </button>

          <button
            id="btn-clear-vision-cache"
            type="button"
            onClick={handleClearTemporaryCache}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-xs font-medium flex items-center gap-1 transition"
            title="Purge all temporary images and analysis buffers"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
            <span className="hidden sm:inline">Clear Ephemeral Data</span>
          </button>
        </div>
      </div>

      {/* Emergency Stop Lock Banner */}
      {isEmergencyActive && (
        <div className="p-3 bg-rose-950/50 border border-rose-500/50 rounded-xl flex items-center gap-3 text-rose-200 text-xs">
          <Lock className="w-4 h-4 text-rose-400 flex-shrink-0" />
          <div>
            <span className="font-bold">EMERGENCY STOP ENGAGED:</span> All vision pipelines, automated camera feeds,
            and task actions are strictly halted until disengaged from the master control switch.
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {notificationMsg && (
        <div className="p-2.5 bg-cyan-950/80 border border-cyan-500/40 rounded-xl text-cyan-200 text-xs flex items-center gap-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-cyan-400 flex-shrink-0" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Mode Selector Tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 p-1 bg-slate-900/90 border border-slate-800 rounded-xl">
        {[
          { id: "general", label: "General", icon: Eye },
          { id: "ocr", label: "OCR (Text)", icon: FileText },
          { id: "document", label: "Document", icon: FileText },
          { id: "screenshot", label: "Screenshot", icon: Smartphone },
          { id: "vqa", label: "Ask (VQA)", icon: HelpCircle },
          { id: "compare", label: "Compare", icon: Columns }
        ].map((m) => {
          const Icon = m.icon;
          const isActive = selectedMode === m.id;
          return (
            <button
              key={m.id}
              id={`vision-mode-tab-${m.id}`}
              type="button"
              onClick={() => setSelectedMode(m.id as VisionMode)}
              className={`py-2 px-2 rounded-lg text-xs font-medium flex flex-col items-center justify-center gap-1 transition ${
                isActive
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Image Input & Viewport Area */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Left Column: Canvas & Controls (7 cols) */}
        <div className="md:col-span-7 space-y-3">
          <div className="relative w-full h-72 bg-[#060B18] border border-slate-800 rounded-2xl overflow-hidden flex flex-col items-center justify-center">
            {activeCamera ? (
              <div className="relative w-full h-full flex items-center justify-center bg-black">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 inset-x-0 flex justify-center items-center gap-3">
                  <button
                    type="button"
                    onClick={snapPhoto}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs rounded-full flex items-center gap-2 shadow-lg transition"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Snap Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded-full flex items-center gap-1.5 transition"
                  >
                    <VideoOff className="w-3.5 h-3.5 text-rose-400" />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            ) : imageA ? (
              <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#030712]">
                <img
                  src={imageA}
                  alt="Visual Input A"
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setImageA(null)}
                  className="absolute top-2 right-2 p-1.5 bg-black/70 hover:bg-black text-rose-400 rounded-lg text-xs border border-rose-500/30 transition"
                  title="Remove image"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="p-6 text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Camera className="w-6 h-6" />
                </div>
                <div className="text-xs font-semibold text-slate-200">No Image Loaded</div>
                <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                  Take a photo via browser camera, upload an image/document file, or load a predefined test case below.
                </p>
              </div>
            )}

            {/* Comparison second image thumbnail preview */}
            {selectedMode === "compare" && imageB && (
              <div className="absolute bottom-2 left-2 w-20 h-16 bg-slate-900 border border-cyan-500/50 rounded-lg overflow-hidden p-0.5">
                <img src={imageB} alt="Image B" className="w-full h-full object-cover rounded" />
              </div>
            )}
          </div>

          {/* Camera Error Message */}
          {cameraError && (
            <div className="p-2.5 bg-amber-950/50 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>{cameraError}</span>
            </div>
          )}

          {/* Input Triggers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              id="btn-vision-camera-snap"
              type="button"
              disabled={isEmergencyActive}
              onClick={activeCamera ? snapPhoto : startCamera}
              className={`py-2 px-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition ${
                activeCamera
                  ? "bg-emerald-500 text-black font-bold"
                  : "bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/40"
              } ${isEmergencyActive ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{activeCamera ? "Capture Frame" : "Live Camera"}</span>
            </button>

            <button
              id="btn-vision-upload-image"
              type="button"
              disabled={isEmergencyActive}
              onClick={() => fileInputRef.current?.click()}
              className={`py-2 px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition ${
                isEmergencyActive ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <Upload className="w-3.5 h-3.5 text-cyan-400" />
              <span>Upload Image</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e, false)}
            />

            {selectedMode === "compare" && (
              <>
                <button
                  type="button"
                  disabled={isEmergencyActive}
                  onClick={() => compareInputRef.current?.click()}
                  className="py-2 px-2.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-700/50 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Columns className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Image B</span>
                </button>
                <input
                  ref={compareInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, true)}
                />
              </>
            )}

            <button
              id="btn-vision-analyze-trigger"
              type="button"
              disabled={!imageA || isAnalyzing || isEmergencyActive}
              onClick={executeAnalysis}
              className={`col-span-2 sm:col-span-2 py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                !imageA || isEmergencyActive
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                  : "bg-cyan-500 hover:bg-cyan-400 text-black shadow-lg shadow-cyan-500/20"
              }`}
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Processing Multimodal Reasoning...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Run Vision Intelligence</span>
                </>
              )}
            </button>
          </div>

          {/* Sample Card Shortcuts */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              Quick Test Cases (Verified Payloads):
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => loadSample("general")}
                className="px-2 py-1 bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 text-[11px] rounded-lg border border-slate-700"
              >
                Graphics / Scene
              </button>
              <button
                type="button"
                onClick={() => loadSample("ocr_hi")}
                className="px-2 py-1 bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 text-[11px] rounded-lg border border-slate-700"
              >
                Hindi OCR (रसीद)
              </button>
              <button
                type="button"
                onClick={() => loadSample("receipt")}
                className="px-2 py-1 bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 text-[11px] rounded-lg border border-slate-700"
              >
                Invoice Table &amp; GST
              </button>
              <button
                type="button"
                onClick={() => loadSample("error_screen")}
                className="px-2 py-1 bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 text-[11px] rounded-lg border border-slate-700"
              >
                Screenshot Error 429
              </button>
              <button
                type="button"
                onClick={() => loadSample("compare")}
                className="px-2 py-1 bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 text-[11px] rounded-lg border border-slate-700"
              >
                A/B Compare Pair
              </button>
            </div>
          </div>

          {/* Optional Prompt Input */}
          <div className="space-y-1">
            <label htmlFor="input-vision-prompt" className="text-[11px] text-slate-400 font-medium">
              Optional Question or Instruction:
            </label>
            <input
              id="input-vision-prompt"
              type="text"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="e.g., 'Isme kya likha hai?' or 'What is the grand total?'"
              className="w-full px-3 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
          </div>
        </div>

        {/* Right Column: Structured Analysis Output & Telemetry (5 cols) */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-4 bg-[#0A0F20] border border-slate-800 rounded-2xl space-y-3 min-h-[380px] flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                  Vision Telemetry &amp; Reasoning
                </span>
                {analysisResult && (
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">
                    Truth Score: {analysisResult.truthScore}%
                  </span>
                )}
              </div>

              {isAnalyzing ? (
                <div className="py-16 text-center space-y-2">
                  <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
                  <div className="text-xs text-slate-300 font-medium">Extracting Features &amp; Spatial Semantics</div>
                  <p className="text-[10px] text-slate-500">Multilingual OCR + Confidence Verification Gate</p>
                </div>
              ) : analysisResult ? (
                <div className="space-y-3 text-xs">
                  {/* Privacy Alert */}
                  {analysisResult.privacyVision.secretsDetected && (
                    <div className="p-2 bg-amber-950/60 border border-amber-500/40 rounded-lg text-amber-200 text-[11px] flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <span>Sensitive credentials detected and redacted under Privacy Vision Mode.</span>
                    </div>
                  )}

                  {/* Description / Summary */}
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Summary:</span>
                    <p className="text-slate-200 mt-0.5 leading-relaxed bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                      {analysisResult.description}
                    </p>
                  </div>

                  {/* Tri-tier Truthfulness: Visible Facts */}
                  {analysisResult.visibleFacts.length > 0 && (
                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>Visible Facts (Empirically Confirmed):</span>
                      </span>
                      <ul className="mt-1 space-y-1 list-disc list-inside text-slate-300 text-[11px]">
                        {analysisResult.visibleFacts.map((fact, idx) => (
                          <li key={idx}>{fact}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tri-tier Truthfulness: Likely Interpretations */}
                  {analysisResult.likelyInterpretations.length > 0 && (
                    <div>
                      <span className="text-[10px] font-mono text-amber-300 uppercase font-bold">
                        Likely Interpretations:
                      </span>
                      <ul className="mt-1 space-y-1 list-disc list-inside text-slate-300 text-[11px]">
                        {analysisResult.likelyInterpretations.map((interp, idx) => (
                          <li key={idx}>{interp}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tri-tier Truthfulness: Uncertainties */}
                  {analysisResult.uncertainties.length > 0 && (
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                        Optical Uncertainties:
                      </span>
                      <ul className="mt-1 space-y-1 list-disc list-inside text-slate-400 text-[11px]">
                        {analysisResult.uncertainties.map((unc, idx) => (
                          <li key={idx}>{unc}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* OCR Detailed Output */}
                  {analysisResult.ocr && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">Extracted Text:</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(analysisResult.ocr?.text || "")}
                          className="text-[10px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                        >
                          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          <span>{copied ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <pre className="p-2 bg-black/60 border border-slate-800 rounded-lg text-[10px] font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap max-h-32">
                        {analysisResult.ocr.text}
                      </pre>
                    </div>
                  )}

                  {/* Document Table Extraction */}
                  {analysisResult.document && analysisResult.document.tables.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">
                        Parsed Table ({analysisResult.document.tables[0].rows.length} rows):
                      </span>
                      <div className="overflow-x-auto border border-slate-800 rounded-lg max-h-32">
                        <table className="w-full text-[10px] text-left">
                          <thead className="bg-slate-800 text-slate-300 font-mono">
                            <tr>
                              {analysisResult.document.tables[0].headers.map((h, i) => (
                                <th key={i} className="p-1.5">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800 text-slate-300">
                            {analysisResult.document.tables[0].rows.map((r, ri) => (
                              <tr key={ri}>
                                {r.map((c, ci) => (
                                  <td key={ci} className="p-1.5">{c}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-14 text-center space-y-2 text-slate-500">
                  <Eye className="w-8 h-8 mx-auto text-slate-600" />
                  <p className="text-xs">No visual analysis performed yet.</p>
                  <p className="text-[10px] text-slate-600">
                    Snap a photo or load a sample image to view empirical OCR and reasoning.
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Actions Bar (Memory V3 + Image Studio + Task Engine) */}
            {analysisResult && (
              <div className="pt-3 border-t border-slate-800/80 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleSaveToMemory}
                    className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition"
                    title="Explicit Save: Store scrubbed visual summary in Memory V3"
                  >
                    <Database className="w-3 h-3 text-cyan-400" />
                    <span>{savedToMemory ? "Saved!" : "Save to Memory V3"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigateToStudio && onNavigateToStudio()}
                    className="py-1.5 px-2 bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 border border-amber-700/50 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition"
                    title="Send visual frame to Image Studio for generative styling"
                  >
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>Send to Studio</span>
                  </button>
                </div>

                {/* Suggested Action Gates */}
                {analysisResult.suggestedActions.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-2 bg-slate-900/80 border border-slate-800 rounded-lg flex items-center justify-between gap-2 text-[11px]"
                  >
                    <span className="text-slate-300 truncate">{s.action}</span>
                    <button
                      type="button"
                      onClick={() => onSendToTaskEngine && onSendToTaskEngine(s.action)}
                      className="px-2 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 rounded text-[10px] font-bold flex items-center gap-1 flex-shrink-0"
                    >
                      <span>Execute</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default V121VisionStudio;
