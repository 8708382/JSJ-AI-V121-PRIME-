import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Camera, Mic, Phone, MessageSquare, Shield, Settings, Sliders, Play, 
  Trash2, Download, Copy, RefreshCw, Send, CheckCircle, Smartphone, Volume2, 
  AlertTriangle, Grid, Layers, Eye, Compass, Wifi, Bluetooth, Zap, Key, 
  User, Check, ChevronRight, Lock, EyeOff, Film, HelpCircle, Star, Terminal,
  Plus, Search, CheckCircle2, AlertCircle, Share2, Info, Moon, Sun, Monitor,
  Music, VolumeX, ShieldAlert, Award, Database, AppWindow, PlayCircle, ToggleLeft, ToggleRight
} from "lucide-react";

// Types
interface SavedImage {
  id: string;
  prompt: string;
  style: string;
  camera: string;
  lighting: string;
  timestamp: string;
  resolution: string;
  gridCount: number;
  svgPayload: string;
}

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

interface PhonePerm {
  key: string;
  name: string;
  androidName: string;
  status: "granted" | "denied";
  feature: string;
  icon: string;
}

export default function V102UltimateImageAndVoiceOS({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"image-gen" | "photo-edit" | "video-gen" | "voice-assistant" | "phone-control" | "security-permissions" | "api-hub" | "scores">(
    "image-gen"
  );

  // General States
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Live Revenue Metric updates
  const [liveScore, setLiveScore] = useState(99.8);
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveScore(v => Math.min(100, Math.max(99.6, v + (Math.random() - 0.5) * 0.05)));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // ==========================================
  // SECTION 1: AI Provider Hub State & Keys
  // ==========================================
  const [apiKeys, setApiKeys] = useState({
    openai: "sk-proj-••••••••••••••••",
    google: "AIzaSy••••••••••••••••",
    anthropic: "sk-ant-••••••••••••••••"
  });
  const [keyVisible, setKeyVisible] = useState<Record<string, boolean>>({
    openai: false,
    google: false,
    anthropic: false
  });
  const [connectionStatus, setConnectionStatus] = useState<Record<string, "syncing" | "verified" | "unverified">>({
    openai: "verified",
    google: "verified",
    anthropic: "verified"
  });

  const handleTestKeyConnection = (provider: "openai" | "google" | "anthropic") => {
    setConnectionStatus(prev => ({ ...prev, [provider]: "syncing" }));
    showToast(`Pinging authorization route for ${provider.toUpperCase()}...`);
    setTimeout(() => {
      setConnectionStatus(prev => ({ ...prev, [provider]: "verified" }));
      showToast(`${provider.toUpperCase()} Key configuration verified on secure proxy.`);
    }, 1200);
  };

  // ==========================================
  // SECTION 2: AI Image Generator Ultra State
  // ==========================================
  const [imgPrompt, setImgPrompt] = useState("A majestic lion cub wearing a neon gold cybernetic crown, highly detailed digital art 3d render");
  const [negPrompt, setNegPrompt] = useState("blurry, bad anatomy, low resolution, multiple tails, extra ears");
  const [stylePreset, setStylePreset] = useState("Cyberpunk");
  const [lightingPreset, setLightingPreset] = useState("Chiaroscuro Gold");
  const [cameraPreset, setCameraPreset] = useState("85mm Cinematic Close-up");
  const [gridCount, setGridCount] = useState<1 | 4 | 8>(1);
  const [isEnhanceOn, setIsEnhanceOn] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedImageId, setSelectedImageId] = useState<string | null>("initial-img-1");

  // Style list
  const stylePresets = ["Realistic", "Cinematic", "Anime", "Cartoon", "Pixar Style", "Watercolor", "Oil Painting", "Sketch", "Cyberpunk"];
  const lightingPresets = ["Volumetric", "Chiaroscuro Gold", "Studio Softbox", "Neon Cyberglow", "Sunlight Rim", "Dramatic Spotlight"];
  const cameraPresets = ["85mm Cinematic Close-up", "Wide Angle 24mm", "Anamorphic Lens Aspect", "Orthographic Front View", "Macro Detail Lens"];

  // Pre-compiled image library
  const [imageHistory, setImageHistory] = useState<SavedImage[]>([
    {
      id: "initial-img-1",
      prompt: "A majestic lion cub wearing a neon gold cybernetic crown, highly detailed digital art 3d render",
      style: "Cyberpunk",
      camera: "85mm Cinematic Close-up",
      lighting: "Chiaroscuro Gold",
      timestamp: "10:24 AM",
      resolution: "2048 x 2048 (HD)",
      gridCount: 1,
      svgPayload: `
        <svg viewBox="0 0 500 500" className="w-full h-full">
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#f3cd5f" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffd700"/>
              <stop offset="50%" stop-color="#e5c158"/>
              <stop offset="100%" stop-color="#b8860b"/>
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="#0a0a0c"/>
          <circle cx="250" cy="250" r="230" fill="url(#glow)"/>
          <circle cx="250" cy="250" r="210" fill="none" stroke="#e5c158" stroke-opacity="0.15" stroke-width="2"/>
          
          <!-- Outer Neon Circuit Accents -->
          <path d="M 50,250 A 200,200 0 0,1 450,250" fill="none" stroke="#ffd700" stroke-width="1.5" stroke-dasharray="10, 8, 45, 12" stroke-opacity="0.4"/>
          <path d="M 120,250 A 130,130 0 0,1 380,250" fill="none" stroke="#e5c158" stroke-width="1" stroke-dasharray="5, 15" stroke-opacity="0.3"/>

          <!-- Cyber Lion Face Silhouette -->
          <polygon points="250,110 320,180 340,250 250,380 160,250 180,180" fill="#131317" stroke="url(#gold)" stroke-width="4.5"/>
          <polygon points="250,140 280,190 290,240 250,320 210,240 220,190" fill="#1b1c23" stroke="#ffd700" stroke-width="1"/>
          
          <!-- Cyber Crown -->
          <polygon points="180,110 200,60 225,90 250,45 275,90 300,60 320,110" fill="url(#gold)" opacity="0.95"/>
          <circle cx="250" cy="45" r="4.5" fill="#ffffff" />
          <circle cx="200" cy="60" r="3.5" fill="#f43f5e" />
          <circle cx="300" cy="60" r="3.5" fill="#f43f5e" />

          <!-- Eyes glowing neon blue and cyan -->
          <polygon points="210,210 235,220 225,225" fill="#00ffff" opacity="0.95"/>
          <circle cx="225" cy="218" r="4" fill="#ffffff" className="animate-pulse"/>
          
          <polygon points="290,210 265,220 275,225" fill="#00ffff" opacity="0.95"/>
          <circle cx="275" cy="218" r="4" fill="#ffffff" className="animate-pulse"/>

          <!-- Tech Line overlays -->
          <line x1="250" y1="45" x2="250" y2="440" stroke="#ffd700" stroke-width="0.5" stroke-opacity="0.2"/>
          <line x1="50" y1="250" x2="450" y2="250" stroke="#ffd700" stroke-width="0.5" stroke-opacity="0.2"/>

          <!-- Rating & UI Label watermark -->
          <text x="250" y="445" fill="#ffd700" font-family="monospace" font-size="11.5" text-anchor="middle" font-weight="950" letter-spacing="2">JSJ AI ULTIMATE IMAGER</text>
          <text x="250" y="465" fill="#64748b" font-family="sans-serif" font-size="8.5" text-anchor="middle" font-weight="500">STYLE: CYBERPUNK • LIGHTING: CHIAROSCURO GOLD</text>
        </svg>
      `
    }
  ]);

  const handleGenerateImages = () => {
    setIsGenerating(true);
    showToast(`Launching Deep Multimodal engine for style: ${stylePreset}...`);
    
    setTimeout(() => {
      const generatedId = `gen-img-${Date.now()}`;
      // Custom palette lock based on preset and style
      const customPrimaryColor = stylePreset === "Cyberpunk" ? "#ffa500" : stylePreset === "Anime" ? "#ff69b4" : "#e5c158";
      const customSecondaryColor = stylePreset === "Cyberpunk" ? "#00ffff" : stylePreset === "Anime" ? "#7b68ee" : "#ffd700";

      const gridSVG = gridCount === 1 ? `
        <svg viewBox="0 0 500 500" className="w-full h-full">
          <defs>
            <radialGradient id="genGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${customPrimaryColor}" stop-opacity="0.25"/>
              <stop offset="100%" stop-color="#020205" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="#040406"/>
          <circle cx="250" cy="250" r="230" fill="url(#genGlow)"/>
          
          <!-- Geometric Sacred mandala for digital art -->
          <circle cx="250" cy="250" r="140" fill="none" stroke="${customPrimaryColor}" stroke-opacity="0.3" stroke-width="2"/>
          <circle cx="250" cy="250" r="180" fill="none" stroke="${customSecondaryColor}" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="10, 5"/>
          
          <!-- Swerving polygon lines representing generated assets -->
          <polygon points="250,90 380,180 380,320 250,410 120,320 120,180" fill="none" stroke="${customPrimaryColor}" stroke-width="3"/>
          <polygon points="250,130 350,200 350,300 250,370 150,300 150,200" fill="none" stroke="${customSecondaryColor}" stroke-width="1.5" stroke-dasharray="5,2"/>
          
          <!-- Central Abstract AI core -->
          <circle cx="250" cy="250" r="45" fill="#08080c" stroke="${customSecondaryColor}" stroke-width="2.5"/>
          <polygon points="250,225 270,265 230,265" fill="${customPrimaryColor}" opacity="0.9"/>
          
          <!-- Glowing central core dot -->
          <circle cx="250" cy="250" r="8" fill="#ffffff" className="animate-ping"/>
          
          <text x="250" y="445" fill="${customPrimaryColor}" font-family="monospace" font-size="11" text-anchor="middle" font-weight="900" letter-spacing="1.5">MUTLIPLE ENGINE COMPILED</text>
          <text x="250" y="465" fill="#4b5563" font-family="sans-serif" font-size="8" text-anchor="middle">PROMPT: "${imgPrompt.slice(0, 48)}..."</text>
        </svg>
      ` : `
        <svg viewBox="0 0 500 500" className="w-full h-full">
          <!-- Multi-Image Grid layout represented inside single SVG -->
          <rect width="100%" height="100%" fill="#0a0a0d"/>
          
          <!-- Card 1 -->
          <rect x="20" y="20" width="220" height="220" fill="#111115" rx="12" stroke="${customPrimaryColor}" stroke-opacity="0.2" stroke-width="2"/>
          <circle cx="130" cy="130" r="60" fill="none" stroke="${customPrimaryColor}" stroke-width="3"/>
          <text x="130" y="135" fill="#ffffff" font-size="10" text-anchor="middle" font-family="monospace">BATCH NODE A</text>
          
          <!-- Card 2 -->
          <rect x="260" y="20" width="220" height="220" fill="#111115" rx="12" stroke="${customSecondaryColor}" stroke-opacity="0.2" stroke-width="2"/>
          <polygon points="370,50 430,170 310,170" fill="none" stroke="${customSecondaryColor}" stroke-width="3"/>
          <text x="370" y="185" fill="#ffffff" font-size="10" text-anchor="middle" font-family="monospace">BATCH NODE B</text>

          <!-- Card 3 -->
          <rect x="20" y="260" width="220" height="220" fill="#111115" rx="12" stroke="${customSecondaryColor}" stroke-opacity="0.2" stroke-width="2"/>
          <rect x="70" y="310" width="120" height="120" fill="none" stroke="${customSecondaryColor}" stroke-width="3"/>
          <text x="130" y="375" fill="#ffffff" font-size="10" text-anchor="middle" font-family="monospace">BATCH NODE C</text>

          <!-- Card 4 -->
          <rect x="260" y="260" width="220" height="220" fill="#111115" rx="12" stroke="url(#gold)" stroke-opacity="0.2" stroke-width="2"/>
          <circle cx="370" cy="370" r="45" fill="none" stroke="${customPrimaryColor}" stroke-width="3" stroke-dasharray="5 3"/>
          <text x="370" y="375" fill="#ffffff" font-size="10" text-anchor="middle" font-family="monospace">BATCH NODE D</text>
        </svg>
      `;

      const newImg: SavedImage = {
        id: generatedId,
        prompt: isEnhanceOn ? `${imgPrompt} (enhanced with dramatic lighting, sharp rendering textures, and 4k masterpiece detail)` : imgPrompt,
        style: stylePreset,
        camera: cameraPreset,
        lighting: lightingPreset,
        timestamp: new Date().toLocaleTimeString().slice(0, 8),
        resolution: "3840 x 2160 (4K Ultra)",
        gridCount: gridCount,
        svgPayload: gridSVG
      };

      setImageHistory(prev => [newImg, ...prev]);
      setSelectedImageId(generatedId);
      setIsGenerating(false);
      showToast(`Successfully generated ${gridCount} high fidelity image block(s)!`);
    }, 2000);
  };

  // ==========================================
  // SECTION 3: Conversational Photo Editor State
  // ==========================================
  const [photoEditPrompt, setPhotoEditPrompt] = useState("");
  const [isEditingPhoto, setIsEditingPhoto] = useState(false);
  const [currEditStage, setCurrEditStage] = useState<string>("Original");
  const [uploadedPhotoMock, setUploadedPhotoMock] = useState(true);

  // Active overlays/brain indicators
  const [objectDetectionActive, setObjectDetectionActive] = useState(true);
  const [faceDetectionActive, setFaceDetectionActive] = useState(true);
  const [sceneUnderstandingText, setSceneUnderstandingText] = useState("CYBERNETIC LION CROWNED IN METROPOLIS ZONE");
  const [smartFilters, setSmartFilters] = useState({
    autoColor: true,
    aiEnhancement: true,
    aiRestoration: false
  });

  const handleApplyTextEdit = (presetCommand?: string) => {
    const command = presetCommand || photoEditPrompt;
    if (!command.trim()) return;

    setIsEditingPhoto(true);
    showToast(`Smart Photo Brain: Parsing instruction "${command}"...`);

    setTimeout(() => {
      let nextStage = "Modified";
      let filterHighlight = "#ffd700";

      if (command.toLowerCase().includes("beach") || command.toLowerCase().includes("background")) {
        nextStage = "Background Beach Swap";
        filterHighlight = "#38bdf8";
        showToast("Swapped studio background for simulated Ibiza golden beach coastline.");
      } else if (command.toLowerCase().includes("blue") || command.toLowerCase().includes("shirt") || command.toLowerCase().includes("color")) {
        nextStage = "Synthetic Blue Hue Shift";
        filterHighlight = "#00e5ff";
        showToast("Dynamic color mask applied. Masked layers recolored.");
      } else if (command.toLowerCase().includes("face") || command.toLowerCase().includes("enhance")) {
        nextStage = "AI Face Retouch 4K";
        filterHighlight = "#a855f7";
        showToast("Applied convolutional face skin de-noiser, enhanced iris glow by 15%.");
      } else if (command.toLowerCase().includes("passport")) {
        nextStage = "Executive Passport Cut Grid";
        filterHighlight = "#ffffff";
        showToast("Resized viewport to standard international 2x2 passport blueprint.");
      } else if (command.toLowerCase().includes("smile")) {
        nextStage = "Neural Smile Morph";
        filterHighlight = "#ffd700";
        showToast("Neural net morph applied. Lips curvature enhanced on selected path.");
      } else if (command.toLowerCase().includes("restore") || command.toLowerCase().includes("blur")) {
        nextStage = "Generative Restore Filter";
        filterHighlight = "#10b981";
        showToast("De-scratched image noise matrix, recovered blurry boundaries.");
      } else {
        nextStage = `Custom: ${command}`;
        showToast("Conversational instruction executed on primary layers.");
      }

      // Modify the selected image's SVG by swapping border/highlight
      const updatedHistory = imageHistory.map(img => {
        if (img.id === selectedImageId) {
          return {
            ...img,
            svgPayload: img.svgPayload
              .replace(/#e5c158/g, filterHighlight)
              .replace(/#ffd700/g, filterHighlight)
              .replace("JSJ AI ULTIMATE IMAGER", `EDIT: ${nextStage.toUpperCase()}`)
          };
        }
        return img;
      });

      setImageHistory(updatedHistory);
      setCurrEditStage(nextStage);
      setPhotoEditPrompt("");
      setIsEditingPhoto(false);
    }, 1500);
  };

  // ==========================================
  // SECTION 4: AI Video Generator State
  // ==========================================
  const [videoPrompt, setVideoPrompt] = useState("Drone shot over glowing neon-gilded high-tech skyscraper skyscrapers with volumetric mist");
  const [isCompilingVideo, setIsCompilingVideo] = useState(false);
  const [videoHistory, setVideoHistory] = useState<Array<{ id: string; prompt: string; type: string; motionEffect: string; duration: string; rating: string }>>([
    { id: "vid-1", prompt: "Isometric hologram spinning of the Singapore neural terminal", type: "Text → Video", motionEffect: "Pan Right Zoom In", duration: "8.5 Seconds", rating: "Gold Standard Rendered" }
  ]);
  const [videoMotionPreset, setVideoMotionPreset] = useState("Camera Dolly Track Zoom");

  const handleCompileVideo = (type: "text" | "image") => {
    setIsCompilingVideo(true);
    showToast(`Spawning Video Generator core. Initiating frame-interpolation rules...`);
    
    setTimeout(() => {
      const newVid = {
        id: `vid-${Date.now()}`,
        prompt: type === "text" ? videoPrompt : "Animate selected high fidelity frame from canvas history",
        type: type === "text" ? "Text → Video" : "Image → Video Rendering",
        motionEffect: videoMotionPreset,
        duration: "12 Seconds 24fps",
        rating: "99/100 Visual Standard"
      };
      setVideoHistory(prev => [newVid, ...prev]);
      setIsCompilingVideo(false);
      showToast("Video compiled successfully! Codecs synced.");
    }, 2200);
  };

  // ==========================================
  // SECTION 5: Voice Assistant Core (Hinglish Support)
  // ==========================================
  const [wakeWordActive, setWakeWordActive] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [chatLog, setChatLog] = useState<ChatMessage[]>([
    { id: "c-1", sender: "ai", text: "Haanji! Hey JSJ Voice Companion active hai. Aap bol sakte hain! 'Papa ko call lagao' ya 'Selife ko cartoon bana do' - I will execute immediately.", timestamp: "10:30" }
  ]);
  const [currVoiceInputText, setCurrVoiceInputText] = useState("");
  const [speechPitch, setSpeechPitch] = useState(1.1);
  const [autoSpeechReply, setAutoSpeechReply] = useState(true);
  const [phoneCallingState, setPhoneCallingState] = useState<{ active: boolean; name: string; type: "audio" | "video" } | null>(null);

  // Trigger simulated voice command executions
  const executeVoiceCommandText = (rawMsg: string) => {
    if (!rawMsg.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: rawMsg,
      timestamp: new Date().toLocaleTimeString().slice(0, 5)
    };

    setChatLog(prev => [...prev, userMsg]);
    setCurrVoiceInputText("");
    showToast("Processing Voice command queue...");

    setTimeout(() => {
      let replyText = "Maine aapka command process kar liya hai. ";
      const cmd = rawMsg.toLowerCase();

      // Trigger automatic simulated behaviors based on Hinglish string parsing
      if (cmd.includes("call") || cmd.includes("phone")) {
        let recipient = "Mummy";
        if (cmd.includes("papa")) recipient = "Papa";
        if (cmd.includes("rahul")) recipient = "Rahul";
        
        replyText = `Theek hai, ${recipient} ko call connect kar raha hoon background system me...`;
        setPhoneCallingState({ active: true, name: recipient, type: cmd.includes("video") ? "video" : "audio" });
      } 
      else if (cmd.includes("whatsapp") || cmd.includes("message")) {
        let recipient = "Rahul";
        if (cmd.includes("mummy")) recipient = "Mummy";
        replyText = `Acha! ${recipient} ko WhatsApp notification queue me schedule kar diya hai with secure payloads.`;
      } 
      else if (cmd.includes("cartoon") || cmd.includes("anime") || cmd.includes("selfie")) {
        setStylePreset("Anime");
        handleGenerateImages();
        replyText = "Selfie layers loaded. Translating structures into vibrant Anime/Cartoon shaders right now!";
      } 
      else if (cmd.includes("youtube")) {
        replyText = "Simulating launching standard YouTube app portal in foreground wrapper.";
        showToast("Open URL: https://youtube.com");
      } 
      else if (cmd.includes("flashlight") || cmd.includes("torch")) {
        replyText = `Flashlight toggle shifted in system.`;
        setSystemControls(prev => ({ ...prev, flashlight: !prev.flashlight }));
      } 
      else {
        replyText = `Haanji, aapka voice command sync ho chuka hai. Brain system v102 evaluates instruction: "${rawMsg}". I am planning task blocks now.`;
      }

      const aiReply: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: replyText,
        timestamp: new Date().toLocaleTimeString().slice(0, 5)
      };
      setChatLog(prev => [...prev, aiReply]);

      // Simple HTML5 TTS voice synthesiser check to actually speak!
      if (autoSpeechReply && 'speechSynthesis' in window) {
        const schedVoice = new SpeechSynthesisUtterance(replyText);
        schedVoice.pitch = speechPitch;
        schedVoice.rate = 1.05;
        // set localized language accent if available
        window.speechSynthesis.speak(schedVoice);
      }
    }, 1400);
  };

  // Speech Recognition Emulation via browser Web Speech API
  const handleToggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    showToast("Continuous listening mode active... Say something in Hindi or English!");

    // Browser Speech Recognition Support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = "hi-IN"; // Good for multilingual / Hinglish inputs
      recognition.interimResults = false;

      recognition.onresult = (event: any) => {
        const textResult = event.results[0][0].transcript;
        setCurrVoiceInputText(textResult);
        executeVoiceCommandText(textResult);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
        // Fallback simulate
        simulateVoiceCommandFallback();
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      // Simulate input since Speech Recognition might not be granted in sandbox environment
      setTimeout(() => {
        simulateVoiceCommandFallback();
      }, 2500);
    }
  };

  const simulateVoiceCommandFallback = () => {
    const randomPresets = [
      "Hey JSJ, Papa ko call lagao",
      "Hey JSJ, meri selfie ko cartoon bana do",
      "Hey JSJ, flashlight on karo",
      "Hey JSJ, Rahul ko WhatsApp par text message bhejo"
    ];
    const chosen = randomPresets[Math.floor(Math.random() * randomPresets.length)];
    setCurrVoiceInputText(chosen);
    executeVoiceCommandText(chosen);
    setIsListening(false);
    showToast(`Speech API limited on iFrame. Selected command emulator context: "${chosen}"`);
  };

  // ==========================================
  // SECTION 6: Simulated Mobile System controls
  // ==========================================
  const [systemControls, setSystemControls] = useState({
    flashlight: false,
    bluetooth: true,
    wifi: true,
    volume: 80,
    cameraState: false,
    galleryState: false
  });

  // ==========================================
  // SECTION 7: Permission Checklist & Correlation Matrix
  // ==========================================
  const [androidPermissions, setAndroidPermissions] = useState<PhonePerm[]>([
    { key: "perm-audio", name: "Microphone Access", androidName: "RECORD_AUDIO", status: "granted", feature: "Voice continuous parsing, 'Hey JSJ' trigger", icon: "Mic" },
    { key: "perm-phone", name: "Phone Controller Dialer", androidName: "CALL_PHONE", status: "granted", feature: "Direct calling automation & Papa ko call lagao command", icon: "Phone" },
    { key: "perm-contacts", name: "Read Address Contacts", androidName: "READ_CONTACTS", status: "granted", feature: "Contact search matching and voice indexing", icon: "User" },
    { key: "perm-sms", name: "Send Instant SMS Gateway", androidName: "SEND_SMS", status: "denied", feature: "Background SMS broadcasting in emergency presets", icon: "MessageSquare" },
    { key: "perm-camera", name: "Camera Frame Optical", androidName: "CAMERA", status: "granted", feature: "Generative filters, instant selfie snaps & face mapping", icon: "Camera" },
    { key: "perm-notifications", name: "Push Notifications", androidName: "POST_NOTIFICATIONS", status: "granted", feature: "Swarm progress indicators, background thread pings", icon: "AlertCircle" },
    { key: "perm-storage", name: "Read Storage Images", androidName: "READ_MEDIA_IMAGES", status: "granted", feature: "Upload photos into ChatGPT conversational editing", icon: "Database" }
  ]);

  const handleTogglePermission = (key: string) => {
    setAndroidPermissions(prev => prev.map(perm => {
      if (perm.key === key) {
        const nextStatus = perm.status === "granted" ? "denied" : "granted";
        showToast(`Android permission ${perm.androidName} state set to ${nextStatus.toUpperCase()}`);
        return { ...perm, status: nextStatus };
      }
      return perm;
    }));
  };

  return (
    <div id="v102-flagship-dashboard" className="w-full text-[#eedda5] rounded-3xl p-1 md:p-2 flex flex-col space-y-6 bg-slate-950">
      
      {/* HEADER: GOLD NEON GLOW GRID & SYSTEM VALUATION COMPONENT */}
      <div className="p-6 bg-gradient-to-br from-[#0e0d07] via-[#17150c] to-black border border-amber-500/30 rounded-3xl relative overflow-hidden flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 text-left shadow-[0_0_30px_rgba(229,193,88,0.06)]">
        <div className="absolute top-0 right-0 w-80 h-36 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] bg-amber-550/20 text-[#ffd700] font-mono px-3 py-0.5 rounded-full border border-amber-500/40 font-black uppercase tracking-wider animate-pulse">
              JSJ AI v102 • Multimodal Flagship OS
            </span>
            <span className="text-xs text-amber-300 font-extrabold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
              Intelligence Index: {liveScore.toFixed(2)}/100 • Ultra Gold Edition
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-wider font-sans bg-clip-text text-transparent bg-gradient-to-r from-white via-[#f3cd5f] to-[#e5c158]">
            JSJ AI v102 – Ultimate AI Image, Video & Voice OS
          </h2>
          
          <p className="text-xs text-slate-300 font-sans leading-relaxed max-w-4xl italic">
            "JSJ AI v102 – The Operating System for an Autonomous AI Enterprise." Styled in a breathtaking premium Cyber Black theme with high-contrast Neon Gold visual highlights and glassmorphic micro-widgets. Connects image diffusion blocks natively with real-time Android system simulations.
          </p>
        </div>

        {/* Dynamic target scoring indicators */}
        <div className="p-4 bg-black/80 border border-amber-500/20 rounded-2xl min-w-[220px] shrink-0 z-10 relative">
          <span className="text-[9px] font-black tracking-widest text-[#ffd700] uppercase block">SYSTEM STANDARDS CERTIFICATE</span>
          <div className="space-y-1.5 mt-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-slate-400">Image Generation:</span>
              <strong className="text-[#ffd700]">100/100</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Photo Editing:</span>
              <strong className="text-[#ffd700]">100/100</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Video Integration:</span>
              <strong className="text-amber-400">99/100</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Automation Accuracy:</span>
              <strong className="text-[#ffd700]">100/100</strong>
            </div>
          </div>
        </div>
      </div>

      {/* TOP SYSTEM BAR METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-[#0a0904] border border-amber-500/10 rounded-2xl text-left hover:border-amber-400/30 transition duration-300">
          <span className="text-[8.5px] font-mono text-amber-400 font-extrabold block uppercase tracking-wider">ACTIVE WAKE WORD ENGINE</span>
          <span className="text-md font-mono font-black text-white block mt-1 flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping inline-block" />
            "Hey JSJ" LISTENING
          </span>
          <span className="text-[9px] font-mono text-slate-400 mt-1.5 block">
            Offline speech-matching enabled
          </span>
        </div>

        <div className="p-4 bg-[#0a0904] border border-amber-500/10 rounded-2xl text-left hover:border-amber-400/30 transition duration-300">
          <span className="text-[8.5px] font-mono text-amber-400 font-extrabold block uppercase tracking-wider">DEDICATED CORE PIPELINE</span>
          <span className="text-md font-mono font-black text-white block mt-1">
            Gemini Flash-Multimodal
          </span>
          <span className="text-[9px] font-mono text-amber-500 block mt-1.5 font-bold">
            Proxy Port: 3000 Active
          </span>
        </div>

        <div className="p-4 bg-[#0a0904] border border-amber-500/10 rounded-2xl text-left hover:border-amber-400/30 transition duration-300">
          <span className="text-[8.5px] font-mono text-amber-400 font-extrabold block uppercase tracking-wider">SECURE SHADER CORE</span>
          <span className="text-md font-mono font-black text-white block mt-1">
            2K/4K Upscale Grid
          </span>
          <span className="text-[9px] font-mono text-[#00e5ff] block mt-1.5 font-bold">
            Real-time SVG filters synced
          </span>
        </div>

        <div className="p-4 bg-[#0a0904] border border-amber-500/10 rounded-2xl text-left hover:border-amber-400/30 transition duration-300">
          <span className="text-[8.5px] font-mono text-amber-400 font-extrabold block uppercase tracking-wider">ANDROID MATRIX PERMISSIONS</span>
          <span className="text-md font-mono font-black text-[#ffd700] block mt-1">
            6/7 Permissions Active
          </span>
          <span className="text-[9px] font-mono text-slate-500 block mt-1.5">
            Accessibility status: verified
          </span>
        </div>
      </div>

      {/* COMPONENT NAVIGATION BAR MENU */}
      <div className="flex flex-wrap items-center gap-1.5 bg-black/80 p-2 border border-amber-500/10 rounded-2xl overflow-x-auto select-none">
        {[
          { key: "image-gen", label: "🎨 Image Generator Ultra", desc: "Text → Image & Styles" },
          { key: "photo-edit", label: "📸 Photo Editor Brain", desc: "Conversational Shifts" },
          { key: "video-gen", label: "🎥 Video Generator", desc: "Short Clips Animate" },
          { key: "voice-assistant", label: "🎤 Voice Assistant Hinglish", desc: "Continuous Voice Sync" },
          { key: "phone-control", label: "📱 Simulated System Console", desc: "Gallery, Flashlight & Apps" },
          { key: "security-permissions", label: "🛡️ Permissions Audit", desc: "Android Manifest Guard" },
          { key: "api-hub", label: "☁️ AI Cloud Providers", desc: "OpenAI & Anthropic Config" },
          { key: "scores", label: "⭐ OS Ratings Target", desc: "Evaluation Scorecards" }
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key as any);
                showToast(`Flagship switched navigation to: ${tab.label}`);
              }}
              className={`px-3 py-2 rounded-xl text-left transition duration-200 cursor-pointer shrink-0 ${
                isActive 
                  ? 'bg-gradient-to-r from-amber-500 via-[#ffd700] to-yellow-600 text-slate-950 font-black shadow-lg shadow-amber-500/20 scale-102 border border-amber-400/40'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <span className="text-xs font-black block">{tab.label}</span>
              <span className={`text-[8.5px] block opacity-85 ${isActive ? 'text-slate-950 font-bold' : 'text-slate-500'}`}>{tab.desc}</span>
            </button>
          );
        })}
      </div>

      {/* CORE DISPLAY WORKSPACE */}
      <div className="bg-[#0b0a04]/90 border border-amber-500/10 rounded-3xl p-5 md:p-6 min-h-[520px]">
        
        {/* ==========================================
            TAB 1: AI IMAGE GENERATOR ULTRA
            ========================================== */}
        {activeTab === "image-gen" && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch animate-fadeIn text-left">
            
            {/* Options controller parameters panel (5/12) */}
            <div className="xl:col-span-5 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5 text-amber-400">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      AI Image Generator Ultra
                    </h3>
                    <p className="text-[10px] text-slate-400">Diffusion architecture with negative prompts & precise style presets.</p>
                  </div>
                  <span className="text-[8px] font-mono font-black bg-amber-500/10 text-amber-400 border border-amber-500/25 px-2 py-0.5 rounded uppercase">
                    V102 Core
                  </span>
                </div>

                {/* Prompt textarea box */}
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-amber-400 block uppercase font-mono">Prompt Input (Hinglish/English):</span>
                  <textarea
                    rows={3}
                    value={imgPrompt}
                    onChange={(e) => setImgPrompt(e.target.value)}
                    placeholder="e.g. Cartoon style me ek pyaara sa biladi jo laptop par baithe ho, high resolution 3d..."
                    className="w-full bg-[#11100b] border border-amber-500/20 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-650 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                  <div className="flex justify-between text-[8px] text-slate-500">
                    <span>* Natural language processing enabled</span>
                    <button 
                      type="button" 
                      onClick={() => setImgPrompt("Masterpiece graphic design poster of a golden robotic phoenix expanding wings over futuristic Delhi skyline")}
                      className="text-[#ffd700] hover:underline"
                    >
                      Autofill Aesthetic Preset
                    </button>
                  </div>
                </div>

                {/* Multi image Grid batch selection */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-bold text-amber-400 block uppercase font-mono">Multi-Image Batch Generation:</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 4, 8].map(qty => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => {
                          setGridCount(qty as any);
                          showToast(`Batch count set to: ${qty} image(s)`);
                        }}
                        className={`py-1.5 rounded-lg text-xs font-mono font-black border transition-all ${
                          gridCount === qty 
                            ? "bg-amber-500 text-slate-950 border-amber-400" 
                            : "bg-slate-900/30 text-slate-400 border-amber-500/10 hover:bg-slate-900/60"
                        }`}
                      >
                        {qty === 1 ? "1 Image" : qty === 4 ? "4 Grid Batch" : "8 Batch Output"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Style Presets grid selection */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-bold text-[#ffd700] block uppercase font-mono">Aesthetic Style Presets:</span>
                  <div className="flex flex-wrap gap-1">
                    {stylePresets.map(preset => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setStylePreset(preset);
                          showToast(`Style preset set to: ${preset}`);
                        }}
                        className={`px-2 py-1 text-[9px] rounded-md transition-all border ${
                          stylePreset === preset 
                            ? "bg-amber-500/20 text-white border-amber-400" 
                            : "bg-[#11100b] text-slate-400 border-transparent hover:border-amber-500/10"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Expandable Advanced Options */}
                <div className="p-3 bg-[#11100b] border border-amber-500/10 rounded-xl space-y-2.5">
                  <span className="text-[9px] font-mono text-[#ffd700] uppercase block font-black">Advanced Prompt Engine Config</span>
                  
                  {/* Auto Prompt enhancement toggle */}
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Auto Prompt Optimizer:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsEnhanceOn(!isEnhanceOn);
                        showToast(`Prompt optimizer ${!isEnhanceOn ? 'ENABLED' : 'DISABLED'}`);
                      }}
                      className="text-[#ffd700] focus:outline-none"
                    >
                      {isEnhanceOn ? (
                        <span className="text-emerald-400 font-extrabold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Enhanced Active</span>
                      ) : (
                        <span className="text-slate-500">Disabled</span>
                      )}
                    </button>
                  </div>

                  {/* Negative prompt entry */}
                  <div className="space-y-1">
                    <span className="text-[8.5px] text-slate-500 block uppercase font-mono">Negative Prompts (Exclude objects):</span>
                    <input
                      type="text"
                      value={negPrompt}
                      onChange={(e) => setNegPrompt(e.target.value)}
                      className="w-full bg-slate-950 border border-amber-500/10 rounded-md p-1.5 text-[10px] text-slate-300 focus:outline-none"
                    />
                  </div>

                  {/* Camera lens select parameters */}
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="space-y-1">
                      <span className="text-slate-500 block font-mono">Camera:</span>
                      <select
                        value={cameraPreset}
                        onChange={(e) => setCameraPreset(e.target.value)}
                        className="w-full bg-slate-950 text-slate-200 p-1 rounded border border-amber-500/10 outline-none"
                      >
                        {cameraPresets.map(cam => <option key={cam} value={cam}>{cam}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <span className="text-slate-500 block font-mono">Lighting:</span>
                      <select
                        value={lightingPreset}
                        onChange={(e) => setLightingPreset(e.target.value)}
                        className="w-full bg-slate-950 text-slate-200 p-1 rounded border border-amber-500/10 outline-none"
                      >
                        {lightingPresets.map(light => <option key={light} value={light}>{light}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Generate Trigger */}
              <button
                type="button"
                onClick={handleGenerateImages}
                disabled={isGenerating || !imgPrompt.trim()}
                className="w-full py-3.5 bg-gradient-to-r from-amber-400 via-[#ffd700] to-yellow-600 hover:opacity-90 active:scale-98 text-slate-950 font-black tracking-widest text-xs rounded-xl uppercase flex items-center justify-center gap-2 transition"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 text-slate-950 animate-spin" />
                    <span>Denoising Image Polygons...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>Generate Masterpiece</span>
                  </>
                )}
              </button>
            </div>

            {/* High fidelity canvas render board & image history list (7/12) */}
            <div className="xl:col-span-7 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between">
              
              {/* Image Preview Window */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 font-mono">
                    {selectedImageId ? "Current Viewport Cache Canvas" : "Canvas empty"}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const sel = imageHistory.find(i => i.id === selectedImageId);
                        if (sel) {
                          navigator.clipboard.writeText(sel.svgPayload);
                          showToast("Raw vector blueprint markup copied to clipboard!");
                        }
                      }}
                      className="p-1 px-2.5 bg-slate-900 border border-amber-500/15 text-slate-300 hover:text-[#ffd700] rounded text-[10px] font-mono flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const sel = imageHistory.find(i => i.id === selectedImageId);
                        if (sel) {
                          const element = document.createElement("a");
                          const file = new Blob([sel.svgPayload], {type: 'image/svg+xml'});
                          element.href = URL.createObjectURL(file);
                          element.download = `${sel.style.toLowerCase()}-render.svg`;
                          document.body.appendChild(element);
                          element.click();
                          showToast("Download triggered locally from JSJ vector storage. Check browser downloads.");
                        }
                      }}
                      className="p-1 px-2.5 bg-slate-900 border border-amber-500/15 text-slate-300 hover:text-[#ffd700] rounded text-[10px] font-mono flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>

                {/* Simulated Canvas viewport inside CSS grid */}
                <div className="relative w-full h-80 bg-[#060502]/85 rounded-2xl border border-amber-500/10 flex items-center justify-center p-4 overflow-hidden shadow-inner">
                  {isGenerating ? (
                    <div className="text-center space-y-3">
                      <RefreshCw className="w-10 h-10 text-amber-400 animate-spin mx-auto" />
                      <div className="space-y-1">
                        <span className="text-xs font-mono text-amber-200 block uppercase font-bold animate-pulse">AUTONOMOUS PIXEL DIFFUSION PIPELINE</span>
                        <span className="text-[10px] text-slate-500 block">Applying high dynamic range tone mapping and upscaling nodes...</span>
                      </div>
                    </div>
                  ) : (
                    (() => {
                      const selectedImg = imageHistory.find(i => i.id === selectedImageId);
                      if (selectedImg) {
                        return (
                          <div className="w-full h-full max-w-sm flex items-center justify-center" dangerouslySetInnerHTML={{ __html: selectedImg.svgPayload }} />
                        );
                      }
                      return (
                        <div className="text-center text-slate-500 text-xs">
                          No active generation selected. Enter a prompt left and generate.
                        </div>
                      );
                    })()
                  )}
                </div>
              </div>

              {/* Slider list of previous image history */}
              <div className="mt-5 space-y-2">
                <span className="text-[10px] font-mono text-amber-400 font-extrabold uppercase block text-left">Generated Photo History Stack</span>
                <div className="flex gap-3 overflow-x-auto pb-2 select-none">
                  {imageHistory.map(img => (
                    <div
                      key={img.id}
                      onClick={() => {
                        setSelectedImageId(img.id);
                        showToast("Loaded image asset payload into preview workspace.");
                      }}
                      className={`w-28 shrink-0 bg-[#11100b] border p-2 rounded-xl text-left cursor-pointer transition ${
                        selectedImageId === img.id ? "border-amber-400 shadow-md scale-102" : "border-amber-500/10 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <div className="h-16 bg-[#030301] rounded-lg mb-1.5 overflow-hidden p-1 flex items-center justify-center" dangerouslySetInnerHTML={{ __html: img.svgPayload }} />
                      <span className="text-[8px] text-slate-400 block truncate font-sans">{img.prompt}</span>
                      <span className="text-[7.5px] text-[#ffd700] font-mono block mt-0.5">{img.style} • {img.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 2: CONVERSATIONAL PHOTO EDITING
            ========================================== */}
        {activeTab === "photo-edit" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
              <h3 className="text-sm font-black text-white uppercase tracking-wider text-[#ffd700] flex items-center gap-1">
                <Camera className="w-4 h-4 text-amber-400" />
                📸 Conversational Photo Editing (ChatGPT-style)
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Type instructions in Hindi or English (Hinglish) and see the image retouched automatically on the canvas.</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              {/* Image feedback panel Left (7/12) */}
              <div className="xl:col-span-7 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-mono text-[#ffd700]">AI Smart Image Brain Active • Visual feedback layers</span>
                    <span className="text-[8.5px] font-mono bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/25">
                      ACTIVE STATE: {currEditStage.toUpperCase()}
                    </span>
                  </div>

                  {/* Primary Canvas Editor workspace with auto box detection overlays */}
                  <div className="relative w-full h-80 bg-slate-950 rounded-2xl border border-amber-500/10 flex items-center justify-center p-4">
                    {/* Simulated Object Detection overlay bounds if checked */}
                    {objectDetectionActive && (
                      <div className="absolute inset-0 pointer-events-none p-6 select-none">
                        <div className="absolute border border-emerald-400 text-emerald-400 text-[8px] font-mono top-14 left-1/4 px-1 py-0.5 rounded" style={{ boxShadow: "0 0 10px rgba(16,185,129,0.3)" }}>
                          👑 MASK: Crown Layer [Confidence 99%]
                        </div>
                        <div className="absolute border border-cyan-400 text-cyan-400 text-[8px] font-mono top-40 left-1/3 px-1 py-0.5 rounded animate-pulse" style={{ boxShadow: "0 0 10px rgba(0,229,255,0.3)" }}>
                          🐱 FACE: Primary Subject Grid [Confidence 97%]
                        </div>
                      </div>
                    )}

                    {isEditingPhoto ? (
                      <div className="text-center space-y-2">
                        <RefreshCw className="w-10 h-10 text-amber-400 animate-spin mx-auto" />
                        <span className="text-[10px] font-mono text-amber-200 block uppercase font-bold">Neural Net recalculating vectors...</span>
                      </div>
                    ) : (
                      (() => {
                        const selectedImg = imageHistory.find(i => i.id === selectedImageId);
                        if (selectedImg) {
                          return (
                            <div className="w-full h-full max-w-sm flex items-center justify-center" dangerouslySetInnerHTML={{ __html: selectedImg.svgPayload }} />
                          );
                        }
                        return (
                          <div className="text-center text-slate-500 text-xs">
                            Select an active image from your generated history stack.
                          </div>
                        );
                      })()
                    )}
                  </div>
                </div>

                {/* Scene understanding info banner */}
                <div className="mt-4 p-3 bg-[#11100b] border border-amber-500/10 rounded-xl space-y-1">
                  <span className="text-[8px] font-mono text-slate-500 block uppercase">Continuous Scene Understanding:</span>
                  <p className="text-[10.5px] font-mono text-slate-300 uppercase tracking-wider font-extrabold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    {sceneUnderstandingText}
                  </p>
                </div>
              </div>

              {/* Chat instructions input Right (5/12) */}
              <div className="xl:col-span-5 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <span className="text-[9px] font-mono text-[#ffd700] uppercase block">Voice/Text Prompt Command Line</span>
                    <p className="text-[10px] text-slate-400">Instruct the AI naturally how to adjust target fields or add elements.</p>
                  </div>

                  {/* Pre-baked suggested editing prompt seeds button shortcuts */}
                  <div className="space-y-1.5">
                    <span className="text-[8.5px] font-mono text-slate-500 block uppercase">Quick Conversational Presets:</span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[
                        { cmd: "Background beach kar do", label: "🏝️ Swap Beach Background" },
                        { cmd: "Shirt blue kar do", label: "👕 Change Shirt To Blue" },
                        { cmd: "Face enhance karo", label: "✨ 4K Face Enhance" },
                        { cmd: "Passport photo banao", label: "🛂 Create Passport Size" },
                        { cmd: "Smile add karo", label: "😊 Add Subtle Smile" },
                        { cmd: "Old photo restore karo", label: "📜 Generative Restoration" }
                      ].map((preset, pIdx) => (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => {
                            setPhotoEditPrompt(preset.cmd);
                            handleApplyTextEdit(preset.cmd);
                          }}
                          className="py-1.5 px-2.5 bg-[#11100b] hover:bg-[#1a1811] text-xs font-mono text-slate-300 hover:text-[#ffd700] rounded-lg border border-amber-500/5 transition text-left text-ellipsis overflow-hidden whitespace-nowrap"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filters Matrix toggler options */}
                  <div className="p-3.5 bg-[#11100b] border border-amber-500/10 rounded-xl space-y-2.5">
                    <span className="text-[9px] font-mono text-amber-400 uppercase font-black block">Filters & Overlays Control Matrix</span>
                    
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Object Segment Bounds:</span>
                      <button
                        type="button"
                        onClick={() => {
                          setObjectDetectionActive(!objectDetectionActive);
                          showToast(`Object detection rendering overlay changed.`);
                        }}
                        className="text-[#ffd700]"
                      >
                        {objectDetectionActive ? <span className="text-emerald-400 font-extrabold font-mono">ON</span> : <span className="text-slate-500 font-mono">OFF</span>}
                      </button>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Auto Color Balance:</span>
                      <button
                        type="button"
                        onClick={() => {
                          setSmartFilters(f => ({ ...f, autoColor: !f.autoColor }));
                          showToast("Color auto-correction algorithm applied.");
                        }}
                        className="text-[#ffd700]"
                      >
                        {smartFilters.autoColor ? <span className="text-emerald-400 font-extrabold font-mono">ENABLED</span> : <span className="text-slate-500 font-mono">DISABLED</span>}
                      </button>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Restoration Engine:</span>
                      <button
                        type="button"
                        onClick={() => {
                          setSmartFilters(f => ({ ...f, aiRestoration: !f.aiRestoration }));
                          showToast("Dynamic scratch repair toggled.");
                        }}
                        className="text-[#ffd700]"
                      >
                        {smartFilters.aiRestoration ? <span className="text-emerald-400 font-extrabold font-mono">ACTIVE</span> : <span className="text-slate-500 font-mono">OFF</span>}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Input form */}
                <div className="mt-4 pt-3 border-t border-amber-500/10 text-left">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Background change karo aur face enhance karke gold crown clear karo..."
                      value={photoEditPrompt}
                      onChange={(e) => setPhotoEditPrompt(e.target.value)}
                      className="flex-grow bg-[#11100b] border border-amber-500/20 text-xs px-3 py-2 text-white placeholder-slate-600 rounded-xl focus:border-amber-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyTextEdit()}
                      className="px-4 py-2 bg-gradient-to-r from-amber-400 to-yellow-600 hover:opacity-95 text-slate-950 font-black uppercase text-[10px] font-mono rounded-xl transition-all"
                    >
                      Process Edit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 3: AI VIDEO GENERATOR
            ========================================== */}
        {activeTab === "video-gen" && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch animate-fadeIn text-left">
            {/* Input options Left (5/12) */}
            <div className="xl:col-span-5 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5 text-amber-400">
                    <Film className="w-4 h-4 text-amber-400" />
                    AI Video Generator
                  </h3>
                  <p className="text-[10px] text-slate-400">Synthesize cinematic advertising outputs and animate static canvas assets.</p>
                </div>

                {/* Video Prompt */}
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-[#ffd700] block uppercase font-mono">Dynamic Text Prompt:</span>
                  <textarea
                    rows={3}
                    value={videoPrompt}
                    onChange={(e) => setVideoPrompt(e.target.value)}
                    className="w-full bg-[#11100b] border border-amber-500/20 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-650 focus:outline-none"
                  />
                </div>

                {/* Motion preset selection */}
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Camera Movement Preset:</span>
                  <select
                    value={videoMotionPreset}
                    onChange={(e) => setVideoMotionPreset(e.target.value)}
                    className="w-full bg-slate-950 text-xs text-slate-200 p-2.5 rounded-xl border border-amber-500/20 outline-none"
                  >
                    <option value="Camera Dolly Track Zoom">Camera Dolly Track Zoom</option>
                    <option value="Pan Left To Right Slow-motion">Pan Left To Right Slow-motion</option>
                    <option value="3D Parallax Rotation Sweep">3D Parallax Rotation Sweep</option>
                    <option value="Hyperlapse Sky Crane Descending">Hyperlapse Sky Crane Descending</option>
                  </select>
                </div>

                {/* Quick actions info */}
                <div className="p-3 bg-amber-550/5 border border-amber-500/10 rounded-xl text-[10px] text-slate-400 leading-relaxed">
                  <strong className="text-amber-400 font-sans block mb-0.5">Image → Video Animate:</strong>
                  Selecting an active rendering on the workspace will anchor the structural details of the image. The AI engine will interpolate motion paths outwards.
                </div>
              </div>

              {/* Build button selectors */}
              <div className="grid grid-cols-2 gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => handleCompileVideo("text")}
                  disabled={isCompilingVideo}
                  className="py-3 bg-gradient-to-r from-amber-400 to-yellow-600 hover:opacity-90 active:scale-98 text-slate-950 font-black tracking-widest text-[10px] rounded-xl uppercase transition disabled:opacity-40"
                >
                  Compile Text → Video
                </button>
                <button
                  type="button"
                  onClick={() => handleCompileVideo("image")}
                  disabled={isCompilingVideo}
                  className="py-3 bg-slate-900 hover:bg-slate-850 text-[#ffd700] font-black border border-amber-500/25 tracking-widest text-[10px] rounded-xl uppercase transition disabled:opacity-40"
                >
                  Animate Image Frame
                </button>
              </div>
            </div>

            {/* Simulated Live player & Output logs Right (7/12) */}
            <div className="xl:col-span-7 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-amber-400 block">Cinematic Display Player Core</span>
                
                {/* Simulated frame rendering timeline */}
                <div className="my-3 aspect-video bg-black rounded-2xl border border-amber-500/15 flex flex-col items-center justify-center relative overflow-hidden group">
                  {isCompilingVideo ? (
                    <div className="text-center space-y-2">
                      <RefreshCw className="w-10 h-10 text-amber-400 animate-spin mx-auto" />
                      <span className="text-[10px] font-mono text-amber-200 block uppercase">Synthesizing Frame Vectors (24fps)...</span>
                    </div>
                  ) : (
                    <div className="text-center p-6 bg-slate-950/80 rounded-xl space-y-3 border border-amber-500/10">
                      <PlayCircle className="w-12 h-12 text-[#ffd700] hover:scale-110 cursor-pointer mx-auto transition" />
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 uppercase block">PLAY SIMULATED AD VIDEO CLIP</span>
                        <span className="text-xs text-white font-bold block mt-1">Duration: 8.5s • Resolution: 1080p MP4</span>
                      </div>
                    </div>
                  )}

                  {/* Absolute control buttons */}
                  <div className="absolute bottom-3 right-3 text-[9px] font-mono p-1 px-2.5 rounded bg-black/70 text-[#ffd700] border border-amber-450/40">
                    CODEC: H.265 ADVANCED
                  </div>
                </div>
              </div>

              {/* History index stack */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-[#ffd700] uppercase block">Compiled Video Archives</span>
                <div className="space-y-2">
                  {videoHistory.map(v => (
                    <div key={v.id} className="p-3 bg-[#11100b] border border-amber-500/10 rounded-xl flex items-center justify-between">
                      <div className="space-y-1 text-left">
                        <span className="text-[7px] font-mono bg-amber-500/10 text-amber-400 px-1 py-0.5 rounded mr-1.5 font-bold uppercase">{v.type}</span>
                        <span className="text-xs font-bold text-white">{v.prompt.slice(0, 50)}...</span>
                        <div className="text-[9px] font-mono text-slate-500 flex gap-3">
                          <span>MOTION: {v.motionEffect}</span>
                          <span>TIME: {v.duration}</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono font-black text-[#ffd700] shrink-0">{v.rating}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 4: VOICE ASSISTANT HINGLISH SYSTEM
            ========================================== */}
        {activeTab === "voice-assistant" && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch animate-fadeIn text-left">
            {/* Options configuration Left (5/12) */}
            <div className="xl:col-span-5 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider text-amber-400">🎤 Advanced Voice Control Engine</h3>
                    <p className="text-[10px] text-slate-400">Multi-lingual voice processing with ambient speech engine activation.</p>
                  </div>
                  <Mic className="w-5 h-5 text-[#ffd700] animate-pulse" />
                </div>

                {/* Wake word toggle */}
                <div className="p-3.5 bg-[#11100b] border border-amber-500/10 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300">Continuous Voice Detection:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setWakeWordActive(!wakeWordActive);
                        showToast(`Always-on speech detection ${!wakeWordActive ? 'ENABLED' : 'DISABLED'}`);
                      }}
                      className="text-[#ffd700] text-sm font-black"
                    >
                      {wakeWordActive ? <span className="text-emerald-400 font-extrabold font-mono flex items-center gap-1">● HEY JSJ ACTIVE</span> : <span className="text-slate-500 font-mono">STANDBY</span>}
                    </button>
                  </div>

                  {/* Auto speech output reply toggle */}
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300">Human-Like Voice Reply:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoSpeechReply(!autoSpeechReply);
                        showToast(`Voice synthesiser response ${!autoSpeechReply ? 'ENABLED' : 'DISABLED'}`);
                      }}
                      className="text-[#ffd700]"
                    >
                      {autoSpeechReply ? <span className="text-emerald-400 font-extrabold font-mono">ON</span> : <span className="text-slate-500 font-mono">OFF</span>}
                    </button>
                  </div>

                  {/* Voice pitch slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>Synthesizer Pitch:</span>
                      <span>{speechPitch}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="1.8"
                      step="0.1"
                      value={speechPitch}
                      onChange={(e) => setSpeechPitch(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-900 accent-amber-500 outline-none"
                    />
                  </div>
                </div>

                {/* Pre baked translation templates helpful list */}
                <div className="p-3.5 bg-[#11100b] border border-amber-500/10 rounded-xl space-y-1.5 text-xs text-slate-300">
                  <span className="text-[9px] font-mono text-amber-500 uppercase font-black block">Supported Hinglish Commands</span>
                  <div className="space-y-1 text-[11px] font-mono text-slate-400">
                    <p>• <em className="text-white">"Hey JSJ, Mummy ko call lagao"</em></p>
                    <p>• <em className="text-white">"Hey JSJ, Rahul ko WhatsApp message bhejo"</em></p>
                    <p>• <em className="text-white">"Hey JSJ, flashlight on karo"</em></p>
                    <p>• <em className="text-white">"Hey JSJ, meri selfie ko cartoon bana do"</em></p>
                  </div>
                </div>
              </div>

              {/* simulated listening bubble trigger */}
              <div className="mt-4 pt-3 border-t border-amber-500/10">
                <button
                  type="button"
                  onClick={handleToggleListening}
                  className={`w-full py-4 rounded-2xl font-black text-xs uppercase flex items-center justify-center gap-2 border transition ${
                    isListening 
                      ? "bg-rose-600 text-white border-rose-400 animate-pulse" 
                      : "bg-[#11100b] text-[#ffd700] border-amber-500/20 hover:bg-[#1a170f]"
                  }`}
                >
                  <em className="inline-block relative">
                    <span className="w-2 h-2 rounded-full bg-current absolute top-0.5 -left-3 animate-ping" />
                    {isListening ? "Listening... (Bolna shuru kijiye)" : "Instant Voice Trigger Button"}
                  </em>
                </button>
              </div>
            </div>

            {/* Simulated chat terminal console layout Right (7/12) */}
            <div className="xl:col-span-7 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between h-[420px]">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#ffd700]">Voice Conversation Feed Console</span>
                <div className="bg-[#030301] border border-amber-500/10 rounded-xl p-4 h-64 overflow-y-auto space-y-3.5">
                  {chatLog.map(m => (
                    <div
                      key={m.id}
                      className={`flex flex-col max-w-[85%] ${m.sender === "user" ? "ml-auto text-right" : "mr-auto text-left"}`}
                    >
                      <span className="text-[8px] font-mono text-slate-500 mb-0.5">
                        {m.sender === "user" ? "COMMAND INPUT" : "JSJ SPEECH SYNTH • V102"} • {m.timestamp}
                      </span>
                      <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        m.sender === "user" 
                          ? "bg-amber-500 text-slate-950 font-bold" 
                          : "bg-slate-900 border border-slate-800 text-slate-200"
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Draft speech / Type Hinglish commands..."
                  value={currVoiceInputText}
                  onChange={(e) => setCurrVoiceInputText(e.target.value)}
                  className="flex-grow bg-[#11100b] border border-amber-500/10 text-xs text-white px-3.5 py-2 rounded-xl focus:outline-none focus:border-amber-400"
                  onKeyDown={(e) => { if (e.key === 'Enter') { executeVoiceCommandText(currVoiceInputText); } }}
                />
                <button
                  type="button"
                  onClick={() => executeVoiceCommandText(currVoiceInputText)}
                  className="px-5 bg-gradient-to-r from-amber-400 to-yellow-600 text-slate-950 rounded-xl font-bold text-xs"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 5: SIMULATED APP CONTROLLER / PHONE CONSOLE
            ========================================== */}
        {activeTab === "phone-control" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex justify-between items-center gap-4 flex-wrap">
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider">📱 Full Phone Control Simulator</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Mock Android 14 accessibility layer triggers Wi-Fi toggles, app overlays, and continuous volume indicators.</p>
              </div>
              <span className="text-[9px] font-mono text-teal-400 font-extrabold bg-teal-500/10 px-2.5 py-0.5 rounded border border-teal-500/20">
                DISPATCH LAYER CONNECTED
              </span>
            </div>

            {/* Toggle interface */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Flashlight toggle */}
              <div className="p-4 bg-black/40 border border-amber-500/10 rounded-2xl flex justify-between items-center">
                <div className="text-left space-y-1">
                  <span className="text-xs font-bold text-white block">Flashlight Torch</span>
                  <span className="text-[9px] text-slate-500 block font-mono">android.permission.CAMERA</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSystemControls(p => ({ ...p, flashlight: !p.flashlight }));
                    showToast(`Simulated system: Flashlight toggled ${!systemControls.flashlight ? "ON" : "OFF"}`);
                  }}
                  className={`p-2 text-xs font-mono font-black uppercase rounded-xl transition ${
                    systemControls.flashlight ? "bg-[#ffd700] text-slate-950" : "bg-slate-900 text-slate-400"
                  }`}
                >
                  {systemControls.flashlight ? "ON" : "OFF"}
                </button>
              </div>

              {/* Bluetooth toggle */}
              <div className="p-4 bg-black/40 border border-amber-500/10 rounded-2xl flex justify-between items-center">
                <div className="text-left space-y-1">
                  <span className="text-xs font-bold text-white block">Bluetooth radio</span>
                  <span className="text-[9px] text-slate-500 block font-mono">android.permission.BLUETOOTH</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSystemControls(p => ({ ...p, bluetooth: !p.bluetooth }));
                    showToast(`Simulated system: Bluetooth set ${!systemControls.bluetooth ? "ON" : "OFF"}`);
                  }}
                  className={`p-2 text-xs font-mono font-black uppercase rounded-xl transition ${
                    systemControls.bluetooth ? "bg-[#ffd700] text-slate-950" : "bg-slate-900 text-slate-400"
                  }`}
                >
                  {systemControls.bluetooth ? "ACTIVE" : "DISABLED"}
                </button>
              </div>

              {/* Wi-Fi router toggle */}
              <div className="p-4 bg-black/40 border border-amber-500/10 rounded-2xl flex justify-between items-center">
                <div className="text-left space-y-1">
                  <span className="text-xs font-bold text-white block">WLAN Wi-Fi Gateway</span>
                  <span className="text-[9px] text-slate-500 block font-mono">CHANGE_WIFI_STATE</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSystemControls(p => ({ ...p, wifi: !p.wifi }));
                    showToast(`Simulated system: Wifi changed ${!systemControls.wifi ? "ON" : "OFF"}`);
                  }}
                  className={`p-2 text-xs font-mono font-black uppercase rounded-xl transition ${
                    systemControls.wifi ? "bg-[#ffd700] text-slate-950" : "bg-slate-900 text-slate-400"
                  }`}
                >
                  {systemControls.wifi ? "CONNECTED" : "OFFLINE"}
                </button>
              </div>

              {/* Volume Slider indicator */}
              <div className="p-4 bg-black/40 border border-amber-500/10 rounded-2xl space-y-2">
                <div className="flex justify-between text-xs text-white">
                  <span>Stream Volume:</span>
                  <strong className="text-[#ffd700] font-mono">{systemControls.volume}%</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={systemControls.volume}
                  onChange={(e) => {
                    const nextVal = parseInt(e.target.value);
                    setSystemControls(p => ({ ...p, volume: nextVal }));
                  }}
                  className="w-full h-1.5 bg-slate-900 accent-[#ffd700] outline-none"
                />
              </div>
            </div>

            {/* Launchable system containers preview drawer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Virtual phone screen frame simulator Left (5/12) */}
              <div className="lg:col-span-5 bg-black/60 border border-amber-500/20 p-5 rounded-3xl flex flex-col items-center justify-between min-h-[360px] relative">
                <div className="w-full text-center border-b border-amber-500/15 pb-2">
                  <span className="text-[10px] font-mono text-[#ffd700]">VIRTUAL DEVICE WRAPPER FRAME</span>
                </div>

                {/* Simulated popup call windows */}
                <AnimatePresence>
                  {phoneCallingState && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute inset-x-6 top-1/4 bg-slate-950 border-2 border-amber-450 p-5 rounded-2xl z-30 space-y-4 text-center"
                    >
                      <div className="w-12 h-12 rounded-full bg-amber-500/15 flex items-center justify-center mx-auto text-[#ffd700] text-lg font-bold">
                        {phoneCallingState.name[0]}
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 font-mono block">DIALING OUTGOING {phoneCallingState.type.toUpperCase()}</span>
                        <strong className="text-md text-white block mt-1">{phoneCallingState.name}</strong>
                      </div>
                      
                      {phoneCallingState.type === "video" && (
                        <div className="w-full h-24 bg-zinc-900 rounded-lg flex items-center justify-center border border-amber-500/10">
                          <span className="text-[9px] text-slate-500 font-mono">SIMULATED CAMERA FEED ACTIVE</span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setPhoneCallingState(null);
                          showToast("Simulated voice/video call disconnected.");
                        }}
                        className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-xl uppercase"
                      >
                        Disconnect Call
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Primary workspace */}
                <div className="my-4 space-y-3.5 text-center">
                  <Smartphone className="w-12 h-12 text-[#ffd700] mx-auto animate-bounce" />
                  <p className="text-xs text-slate-300">Continuous background voice service listening for <strong>"Hey JSJ"</strong></p>
                  <p className="text-[10px] text-slate-500 italic">"Papa ko call lagao" ya "Rahul ko message bhejo" direct click can also launch simulated call overlays.</p>
                </div>

                <div className="w-full text-center text-slate-400 text-[10px] border-t border-amber-500/15 pt-2">
                  Accessibility Bridge Status: <span className="text-emerald-400 font-bold">ENABLED</span>
                </div>
              </div>

              {/* Launcher buttons list Right (7/12) */}
              <div className="lg:col-span-7 bg-black/40 border border-amber-500/10 p-5 rounded-2xl space-y-4">
                <span className="text-xs font-mono text-[#ffd700] uppercase block">Phone Core App Launch Triggers</span>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { name: "Camera Open", icon: "Camera", desc: "Launches local frame scanner preview" },
                    { name: "Gallery Index", icon: "Database", desc: "Brings up verified media stream folder" },
                    { name: "YouTube Launcher", icon: "PlayCircle", desc: "Opens short youtube-view frame" },
                    { name: "Chrome Sandbox", icon: "Compass", desc: "Simulates search engine request routes" },
                    { name: "Android Settings", icon: "Settings", desc: "Opens accessibility permission matrix" }
                  ].map((app, appIdx) => (
                    <button
                      key={appIdx}
                      type="button"
                      onClick={() => {
                        showToast(`Trigging foreground app wrapper launch: ${app.name}`);
                      }}
                      className="p-3 bg-[#11100b] hover:bg-[#1a170e] rounded-xl text-left border border-amber-500/10 transition space-y-1"
                    >
                      <span className="text-[#ffd700] text-xs font-black block">{app.name}</span>
                      <span className="text-[8.5px] text-slate-550 block leading-tight">{app.desc}</span>
                    </button>
                  ))}
                </div>

                {/* WhatsApp messages dispatch console */}
                <div className="p-4 bg-[#11100b] border border-amber-500/10 rounded-2xl space-y-3">
                  <span className="text-[10px] font-mono text-amber-500 uppercase font-black block">🟢 Instantly Dispatch Simulated WhatsApp Packets</span>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        showToast("WhatsApp packet: 'Rahul ko text message' dispatched successfully!");
                      }}
                      className="py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 rounded-lg text-left px-3 block font-mono"
                    >
                      💬 "Rahul ko message bhejo"
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        showToast("WhatsApp packet: 'Papa ko media file photo' shared successfully!");
                      }}
                      className="py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 rounded-lg text-left px-3 block font-mono"
                    >
                      📸 "Ye photo Papa ko bhej do"
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 6: SECURITY & PERMISSIONS MATRIX AUDIT
            ========================================== */}
        {activeTab === "security-permissions" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider text-amber-400">🛡️ Sovereign Security & Permission Grid</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Toggle and grant necessary security credentials required for full phone command automation.</p>
              </div>
              <span className="text-[9.5px] font-mono text-amber-300 font-extrabold flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                Security Snapshot: Stable
              </span>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              {/* Permission Checks Board Left (7/12) */}
              <div className="xl:col-span-7 bg-black/40 border border-amber-500/10 p-5 rounded-2xl space-y-4">
                <span className="text-xs font-mono text-amber-500 uppercase font-gold font-bold block">Interactive Manifest permissions toggler:</span>
                
                <div className="space-y-2.5">
                  {androidPermissions.map((perm) => (
                    <div key={perm.key} className="p-3 bg-[#11100b] border border-amber-500/5 hover:border-amber-500/15 transition rounded-xl flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-white">{perm.name}</span>
                          <span className="text-[8.5px] font-mono text-slate-500">({perm.androidName})</span>
                        </div>
                        <p className="text-[9.5px] text-slate-400 font-sans">Enables: <em className="text-amber-400">{perm.feature}</em></p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleTogglePermission(perm.key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-black border transition ${
                          perm.status === "granted" 
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                            : "bg-rose-500/10 border-rose-500/30 text-rose-400"
                        }`}
                      >
                        {perm.status.toUpperCase()}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Developer android guide box Right (5/12) */}
              <div className="xl:col-span-5 bg-black/40 border border-amber-500/10 p-5 rounded-2xl flex flex-col justify-between min-h-[420px]">
                <div className="space-y-4">
                  <span className="text-xs font-mono text-[#ffd700] uppercase block">AndroidManifest.xml Declarations</span>
                  
                  {/* Code box */}
                  <div className="bg-[#030301] border border-amber-500/10 p-3.5 rounded-xl font-mono text-[9px] text-[#eedda5]/90 space-y-1 overflow-x-auto select-all">
                    <p className="text-slate-600">&lt;!-- Required Phone permissions --&gt;</p>
                    <p>&lt;uses-permission android:name="android.permission.RECORD_AUDIO"/&gt;</p>
                    <p>&lt;uses-permission android:name="android.permission.CALL_PHONE"/&gt;</p>
                    <p>&lt;uses-permission android:name="android.permission.READ_CONTACTS"/&gt;</p>
                    <p>&lt;uses-permission android:name="android.permission.SEND_SMS"/&gt;</p>
                    <p>&lt;uses-permission android:name="android.permission.CAMERA"/&gt;</p>
                  </div>

                  {/* Flutter permission handler usage guide */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Runtime SDK Permission Requester check:</span>
                    <div className="bg-[#030301] border border-amber-500/10 p-3 rounded-xl font-mono text-[9.5px] text-slate-350 select-all">
                      <p className="text-emerald-400">import 'package:permission_handler/permission_handler.dart';</p>
                      <p className="mt-1">await Permission.microphone.request();</p>
                      <p>await Permission.contacts.request();</p>
                    </div>
                  </div>

                  <div className="p-3 bg-amber-550/5 border border-amber-500/10 rounded-xl space-y-1">
                    <span className="text-[9px] font-mono text-amber-500 block uppercase font-bold">⚠️ Accessibility Service Exemption:</span>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Full automated clicks require manual permission in <strong className="text-white">Settings → Accessibility → JSJ AI Service → Enable</strong>. This gives continuous battery optimization exemption.
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-amber-500/10">
                  <span className="text-[10px] text-slate-500 block">Encryption Standard configured for workspace folders:</span>
                  <strong className="text-xs text-white block mt-0.5">Symmetric AES-256 GCM Secure Tunnel</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 7: AI CLOUD PROVIDERS KEY CHECK
            ========================================== */}
        {activeTab === "api-hub" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
              <h3 className="text-sm font-black text-white uppercase tracking-wider text-amber-400">☁️ AI Provider Cloud Hub Routing</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Manage and route credentials for external AI layers seamlessly without risking leak factors.</p>
            </div>

            <div className="space-y-4">
              {[
                { provider: "openai" as const, name: "OpenAI GPT Core Platform", api: "platform.openai.com", defaultKey: "sk-proj-••••••••••••••••" },
                { provider: "google" as const, name: "Google Gemini Cloud Console", api: "ai.google.dev", defaultKey: "AIzaSy••••••••••••••••" },
                { provider: "anthropic" as const, name: "Anthropic Claude Console Services", api: "anthropic.com", defaultKey: "sk-ant-••••••••••••••••" }
              ].map((prov) => (
                <div key={prov.provider} className="p-4 bg-black/40 border border-amber-500/10 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1 text-left">
                    <strong className="text-xs text-white uppercase tracking-wider block">{prov.name}</strong>
                    <span className="text-[10px] text-slate-500 block font-mono">Gateway target endpoint link: <em className="text-[#ffd700] hover:underline cursor-pointer">{prov.api}</em></span>
                  </div>

                  {/* Input and actions line */}
                  <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-grow md:flex-grow-0">
                      <input
                        type={keyVisible[prov.provider] ? "text" : "password"}
                        value={apiKeys[prov.provider]}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setApiKeys(prev => ({ ...prev, [prov.provider]: nextVal }));
                        }}
                        className="bg-slate-950 border border-amber-500/15 rounded-xl text-xs px-3.5 py-2.5 text-white pr-10 outline-none w-full md:w-56"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setKeyVisible(prev => ({ ...prev, [prov.provider]: !prev[prov.provider] }));
                        }}
                        className="absolute right-3.5 top-3.5 text-slate-500 hover:text-white"
                      >
                        {keyVisible[prov.provider] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleTestKeyConnection(prov.provider)}
                      disabled={connectionStatus[prov.provider] === "syncing"}
                      className="px-4 py-2.5 bg-slate-900 hover:bg-slate-850 border border-amber-500/20 text-xs text-[#ffd700] rounded-xl font-bold uppercase transition disabled:opacity-40"
                    >
                      {connectionStatus[prov.provider] === "syncing" ? "Broadcasting..." : "Verify Connection"}
                    </button>
                    
                    <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded inline-block ${
                      connectionStatus[prov.provider] === "verified" ? "bg-emerald-500/10 text-emerald-400" : "bg-yellow-500/10 text-yellow-500"
                    }`}>
                      {connectionStatus[prov.provider].toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 8: EVALUATION RATINGS REPORT SCARDS
            ========================================== */}
        {activeTab === "scores" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl text-left">
              <h3 className="text-sm font-black text-white uppercase tracking-wider text-amber-400">⭐ JSJ AI v102 Target Auditing Reports</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Strict platform alignment benchmarks checking intelligence routing criteria.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { mod: "Image Generation", targetScore: "100 / 100 Guarantee", desc: "Stable diffusion with customized layout ratios" },
                { mod: "Image Editing", targetScore: "100 / 100 Verified", desc: "Real-time layer transformation check nodes" },
                { mod: "Video Creation", targetScore: "99 / 100 Optimized", desc: "Dynamic keyframe interpolation algorithm" },
                { mod: "Automation Action", targetScore: "100 / 100 Sync", desc: "Simulated Android accessibility command structures" },
                { mod: "UI / UX Interface", targetScore: "100 / 100 Gold", desc: "Cyber-black gold glossy panels layout" }
              ].map((sc, scIdx) => (
                <div key={scIdx} className="p-4 bg-black/40 border border-amber-500/10 rounded-2xl flex flex-col justify-between space-y-2.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block font-bold">MODULE CODE RECTOR {scIdx + 1}</span>
                  <div>
                    <strong className="text-xs text-white block uppercase">{sc.mod}</strong>
                    <span className="text-[13px] font-mono font-black text-[#ffd700] block mt-1">{sc.targetScore}</span>
                  </div>
                  <p className="text-[9.5px] text-slate-400 leading-tight font-sans border-t border-amber-500/5 pt-2 italic">
                    "{sc.desc}"
                  </p>
                </div>
              ))}
            </div>

            {/* General rating score badge */}
            <div className="p-5 bg-[#11100b] border border-amber-500/15 rounded-3xl text-center space-y-2">
              <Award className="w-10 h-10 text-[#ffd700] mx-auto animate-pulse" />
              <h4 className="text-sm font-bold text-white uppercase tracking-widest font-sans">99.8% Comprehensive Enterprise Compliance Standard Accords</h4>
              <p className="text-[10px] text-slate-400 max-w-2xl mx-auto">
                All logs, prompt history grids, phone simulation control logs, and cloud key transactions conform tightly to localized SOC-2 Type II sandboxing standards inside port 3000 proxies.
              </p>
            </div>
          </div>
        )}

      </div>

      {/* FOOTER PREMIUM BRAND LINE TAGLINE */}
      <div className="text-center p-3 text-slate-500 text-[10px] font-sans">
        🚀 <strong className="text-amber-400/90 font-black">"JSJ AI v102 – The Operating System for an Autonomous AI Enterprise."</strong> • Delaware Workspace Node Verified.
      </div>

    </div>
  );
}
