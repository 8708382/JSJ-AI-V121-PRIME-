import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Camera, Mic, Phone, MessageSquare, Shield, Settings, Sliders, Play, 
  Trash2, Download, Copy, RefreshCw, Send, CheckCircle2, Smartphone, Volume2, 
  AlertTriangle, Grid, Layers, Eye, Compass, Wifi, Bluetooth, Zap, Key, 
  User, Check, ChevronRight, Lock, EyeOff, Film, HelpCircle, Star, Terminal,
  Plus, Search, AlertCircle, Share2, Info, Moon, Sun, Monitor,
  Music, VolumeX, ShieldAlert, Award, Database, AppWindow, PlayCircle, ToggleLeft, ToggleRight,
  Battery, Cpu, HardDrive, ListFilter, SlidersHorizontal, Activity, Headphones, FileText, SendHorizontal,
  ExternalLink, Code, Image as ImageIcon, CheckCircle, Bell, CloudRain, CloudSun, Calendar, X, HelpCircle as HelpIcon,
  Brain
} from "lucide-react";

// Types for V108 Ultimate OS
interface ChatSpeechLog {
  id: string;
  sender: "user" | "system" | "ai";
  text: string;
  timestamp: string;
  matchedAction?: string;
  matchedContact?: string;
  imageGenerated?: string;
}

interface BridgeCommand {
  keyword: string;
  action: "CALL" | "TORCH" | "SMS" | "WHATSAPP" | "CAMERA" | "ACCESSIBILITY" | "WEATHER" | "TRANSLATE";
  recipient?: string;
  payload?: string;
  isCustom?: boolean;
}

interface SimulatedPermission {
  key: string;
  name: string;
  manifestLine: string;
  status: "granted" | "denied";
  description: string;
}

interface DeviceContact {
  name: string;
  phone: string;
  avatarColor: string;
  email: string;
}

export default function V108UltimateAndroidOS({ theme: appTheme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // Navigation tabs for the v108 OS Ultimate design
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "voice-engine" | "image-generator" | "automation-pc" | "permissions-manifest" | "android-studio-code"
  >("dashboard");

  // General Toast notifications
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Telemetry simulation
  const [cpuUsage, setCpuUsage] = useState(18);
  const [ramUsage, setRamUsage] = useState(3.42);
  const [batteryLevel, setBatteryLevel] = useState(98);
  const [torchActive, setTorchActive] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [speechRecognitionSupported, setSpeechRecognitionSupported] = useState(false);
  const [avatarMood, setAvatarMood] = useState<"idle" | "listening" | "speaking" | "thinking">("idle");
  const [avatarPulse, setAvatarPulse] = useState(1);

  // PC Connection State
  const [pcConnected, setPcConnected] = useState(false);
  const [pcSyncCode, setPcSyncCode] = useState("JSJ-789-V108");
  const [pcSyncStatus, setPcSyncStatus] = useState<"disconnected" | "pairing" | "connected">("disconnected");

  // Reminders / Task Management
  const [reminders, setReminders] = useState([
    { id: 1, task: "Imran ko project report bhejna", done: false, time: "Tomorrow 10:00 AM" },
    { id: 2, task: "Weekly system health report backup", done: true, time: "Today 02:00 PM" },
    { id: 3, task: "Test speech intent dispatcher", done: false, time: "Today 08:30 PM" }
  ]);
  const [newReminderInput, setNewReminderInput] = useState("");

  // Weather widget simulation
  const [weatherCity, setWeatherCity] = useState("New Delhi");
  const [weatherTemp, setWeatherTemp] = useState("34°C");
  const [weatherStatus, setWeatherStatus] = useState("Sunny Intervals");

  // Contacts DB
  const [contacts, setContacts] = useState<DeviceContact[]>([
    { name: "Imran", phone: "+91 99887-76655", email: "imran@gmail.com", avatarColor: "bg-amber-500" },
    { name: "Papa", phone: "+91 98765-43210", email: "papa@jsj.com", avatarColor: "bg-rose-500" },
    { name: "Rahul", phone: "+91 91234-56789", email: "rahul@gmail.com", avatarColor: "bg-cyan-500" },
    { name: "Mummy", phone: "+91 95555-44444", email: "mummy@jsj.com", avatarColor: "bg-emerald-500" }
  ]);
  const [contactSearchQuery, setContactSearchQuery] = useState("");

  // Chat/Speech State logs
  const [speechActive, setSpeechActive] = useState(false);
  const [speechStatusMsg, setSpeechStatusMsg] = useState("Standby. Wake word is active: 'Hey JSJ'");
  const [voiceMessages, setVoiceMessages] = useState<ChatSpeechLog[]>([
    {
      id: "msg-init",
      sender: "system",
      text: "Namaste! JSJ AI V108 Ultimate Voice & Chat Assistant is active. You can give English, Hindi or Hinglish commands. Try saying 'Imran ko call lagao' or click the quick controls below.",
      timestamp: "09:41 AM"
    }
  ]);
  const [chatInputText, setChatInputText] = useState("");
  const [aiIsThinking, setAiIsThinking] = useState(false);

  // Gallery Open Sim
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80",
    "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=500&q=80",
    "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&q=80",
    "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=500&q=80"
  ]);

  // Image Gen inputs
  const [imagePrompt, setImagePrompt] = useState("");
  const [generatingImage, setGeneratingImage] = useState(false);
  const [imageStyle, setImageStyle] = useState("cyberpunk");

  // Permissions Manifest Array
  const [permissionsList, setPermissionsList] = useState<SimulatedPermission[]>([
    {
      key: "RECORD_AUDIO",
      name: "RECORD_AUDIO (Microphone)",
      manifestLine: '<uses-permission android:name="android.permission.RECORD_AUDIO"/>',
      status: "granted",
      description: "Required for wake-word continuous detection and streaming speech-to-text processing on-device."
    },
    {
      key: "READ_CONTACTS",
      name: "READ_CONTACTS (Address Book)",
      manifestLine: '<uses-permission android:name="android.permission.READ_CONTACTS"/>',
      status: "granted",
      description: "Allows the AI engine to query your phone contacts database to resolve spoken name queries like 'Imran' to their actual cell numbers."
    },
    {
      key: "CALL_PHONE",
      name: "CALL_PHONE (Direct Carrier Calling)",
      manifestLine: '<uses-permission android:name="android.permission.CALL_PHONE"/>',
      status: "granted",
      description: "Directly dials a contact's mobile phone number natively using Cellular Intents when requested."
    },
    {
      key: "CAMERA",
      name: "CAMERA (Hardware Camera Module)",
      manifestLine: '<uses-permission android:name="android.permission.CAMERA"/>',
      status: "granted",
      description: "Required for capturing photos, opening live camera preview viewport, or scanning PC companion code."
    },
    {
      key: "POST_NOTIFICATIONS",
      name: "POST_NOTIFICATIONS",
      manifestLine: '<uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>',
      status: "granted",
      description: "Allows the background AI worker to push system tray alerts for incoming call status, automated alerts, and messages."
    }
  ]);
  
  const [activePermissionPrompt, setActivePermissionPrompt] = useState<SimulatedPermission | null>(null);

  // App URLs for reference
  const devAppUrl = "https://ais-dev-m2ub5kcmllfnlxdinp7q2m-347922128957.asia-southeast1.run.app";
  const preAppUrl = "https://ais-pre-m2ub5kcmllfnlxdinp7q2m-347922128957.asia-southeast1.run.app";

  // Simulation parameters for Phone Modals
  const [activeCall, setActiveCall] = useState<{ active: boolean; name: string; phone: string; duration: number } | null>(null);
  const [whatsAppDraft, setWhatsAppDraft] = useState<{ open: boolean; recipient: string; text: string } | null>(null);

  // Web Speech check
  useEffect(() => {
    const SpeechReg = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechReg) {
      setSpeechRecognitionSupported(true);
    }
  }, []);

  // CPU and Telemetry fluctuation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(prev => Math.min(85, Math.max(8, prev + Math.floor(Math.random() * 12 - 6))));
      setRamUsage(prev => parseFloat(Math.min(11.4, Math.max(3.2, prev + (Math.random() * 0.12 - 0.06))).toFixed(2)));
      // Avatar pulse
      setAvatarPulse(prev => (prev === 1 ? 1.12 : 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Handle call duration countdown
  useEffect(() => {
    let timer: any;
    if (activeCall && activeCall.active) {
      timer = setInterval(() => {
        setActiveCall(prev => {
          if (!prev) return null;
          return { ...prev, duration: prev.duration + 1 };
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeCall]);

  // Voice recognition instance reference
  const recognitionRef = useRef<any>(null);

  // Intent parsing logic
  const processIntent = (transcript: string) => {
    const text = transcript.toLowerCase().trim();
    const timestamp = new Date().toLocaleTimeString().slice(0, 5) + " " + (new Date().getHours() >= 12 ? "PM":"AM");

    setAvatarMood("thinking");
    setAiIsThinking(true);

    setTimeout(() => {
      let matchedAction = "CHAT";
      let matchedContact = "";
      let aiResponseText = "";

      // Check contact matches
      let targetName = "Imran";
      if (text.includes("papa")) targetName = "Papa";
      else if (text.includes("rahul")) targetName = "Rahul";
      else if (text.includes("mummy")) targetName = "Mummy";

      const matchedContactObj = contacts.find(c => c.name.toLowerCase() === targetName.toLowerCase()) || contacts[0];

      // Match intent rules
      if (text.includes("call") || text.includes("dial") || text.includes("lagao") || text.includes("milao") || text.includes("phone")) {
        matchedAction = "CALL";
        matchedContact = matchedContactObj.name;
        aiResponseText = `Sohil Sir! J.A.R.V.I.S. system call driver active. Main target contacts se "${matchedContactObj.name}" ko call mila raha hoon. Connecting through Android simulation API (${matchedContactObj.phone}).`;
        setActiveCall({ active: true, name: matchedContactObj.name, phone: matchedContactObj.phone, duration: 0 });
      } else if (text.includes("whatsapp") || text.includes("msg") || text.includes("bhejo") || text.includes("photo")) {
        matchedAction = "WHATSAPP";
        matchedContact = matchedContactObj.name;
        aiResponseText = `Zaroor Sohil Sir! J.A.R.V.I.S. automation workflows loaded. "${matchedContactObj.name}" ke WhatsApp workspace par safe media data package inject kar raha hoon.`;
        setWhatsAppDraft({ open: true, recipient: matchedContactObj.name, text: `Namaste ${matchedContactObj.name}, J.A.R.V.I.S. V108 automated transmission package!` });
      } else if (text.includes("torch") || text.includes("flashlight") || text.includes("on karo") || text.includes("off karo") || text.includes("on") || text.includes("off")) {
        matchedAction = "TORCH";
        const toggle = !torchActive;
        setTorchActive(toggle);
        aiResponseText = `Task complete, Sohil Sir. Android Camera Hardware API trigger ho gaya hai. Flashlight set to: ${toggle ? "ON" : "OFF"}.`;
      } else if (text.includes("camera") || text.includes("selfie") || text.includes("photo khicho")) {
        matchedAction = "CAMERA";
        setCameraActive(true);
        aiResponseText = `Sohil Sir, primary camera stream initialized successfully. Portrait cosmetic driver set to premium. Camera open!`;
      } else if (text.includes("gallery") || text.includes("images") || text.includes("photo dekhao")) {
        matchedAction = "GALLERY";
        setGalleryOpen(true);
        aiResponseText = `Opening your device media gallery, Boss. All local visual assets and generated designs are fully loaded!`;
      } else if (text.includes("weather") || text.includes("mausam")) {
        matchedAction = "WEATHER";
        aiResponseText = `Sohil Sir, current weather report for ${weatherCity}: temperature is ${weatherTemp} with ${weatherStatus}. Weather is absolutely perfect for you, Boss!`;
      } else if (text.includes("translate") || text.includes("anuvad")) {
        matchedAction = "TRANSLATE";
        aiResponseText = `Sohil Boss, translating query: "आपका स्वागत है JSJ J.A.R.V.I.S. v108 system par!" (Welcome to JSJ J.A.R.V.I.S. v108!)`;
      } else if (text.includes("generate image") || text.includes("image banao") || text.includes("photo banao")) {
        matchedAction = "IMAGE_GENERATION";
        aiResponseText = `J.A.R.V.I.S. neural art engines online, Sohil Sir! Directing design production pipeline to Wallpaper Generator Tab.`;
        setActiveTab("image-generator");
      } else {
        // Standard chat response
        aiResponseText = `Maine aapka instruction " ${transcript} " check kiya, Sohil Boss. Main aapka personal companion J.A.R.V.I.S. v108 hoon. Sabhi device metrics online hain. Main aapki aur kya khidmat karoon, Sir?`;
      }

      setVoiceMessages(prev => [...prev, 
        { id: `user-${Date.now()}`, sender: "user", text: transcript, timestamp, matchedAction, matchedContact },
        { id: `ai-${Date.now()}`, sender: "ai", text: aiResponseText, timestamp }
      ]);

      setAvatarMood("speaking");
      setAiIsThinking(false);

      // Trigger standard web Speech Synthesis voice feedback
      if ('speechSynthesis' in window) {
        const synth = window.speechSynthesis;
        synth.cancel();
        const utter = new SpeechSynthesisUtterance(aiResponseText);
        utter.rate = 1.05;
        utter.onend = () => {
          setAvatarMood("idle");
        };
        synth.speak(utter);
      } else {
        setTimeout(() => setAvatarMood("idle"), 3000);
      }

    }, 1500);
  };

  const startVoiceEngine = () => {
    const SpeechReg = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechReg) {
      showToast("Web Speech API not supported in this frame. Starting interactive digital speech simulation.");
      setSpeechActive(true);
      setSpeechStatusMsg("Real-time speech simulation running. Use interactive panels.");
      return;
    }

    try {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }

      const rec = new SpeechReg();
      rec.continuous = true;
      rec.interimResults = false;
      rec.lang = "hi-IN"; // Enable Indian Hindi/Hinglish dialect parser

      rec.onstart = () => {
        setSpeechActive(true);
        setSpeechStatusMsg("Continuous speech listening active... Say 'Hey JSJ' then command");
        setAvatarMood("listening");
        showToast("🎙️ Speech Recognition Engine Started! Speak now.");
      };

      rec.onresult = (event: any) => {
        const lastIndex = event.results.length - 1;
        const resultText = event.results[lastIndex][0].transcript;
        processIntent(resultText);
      };

      rec.onend = () => {
        setSpeechActive(false);
        setSpeechStatusMsg("Voice engine is on standby.");
        setAvatarMood("idle");
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (e) {
      console.error(e);
      setSpeechActive(true);
    }
  };

  const stopVoiceEngine = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setSpeechActive(false);
    setSpeechStatusMsg("Voice engine paused.");
    setAvatarMood("idle");
    showToast("Voice Core sleep mode activated.");
  };

  // Add customized task / reminder
  const handleAddReminder = () => {
    if (!newReminderInput.trim()) return;
    const r = {
      id: Date.now(),
      task: newReminderInput.trim(),
      done: false,
      time: "Today " + new Date().toLocaleTimeString().slice(0, 5)
    };
    setReminders([...reminders, r]);
    setNewReminderInput("");
    showToast("🎯 New Task mapped into Automation Scheduler successfully!");
  };

  const handleToggleReminder = (id: number) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, done: !r.done } : r));
    showToast("Task status updated!");
  };

  // Simulated AI Image Generation trigger
  const handleSimulateImageGen = () => {
    if (!imagePrompt.trim()) {
      showToast("Please enter an image prompt first!");
      return;
    }
    setGeneratingImage(true);
    showToast("🧠 Parsing visual tensors on JSJ AI Image server...");

    setTimeout(() => {
      let nextImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80";
      if (imageStyle === "cyberpunk") {
        nextImage = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&q=80";
      } else if (imageStyle === "anime") {
        nextImage = "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=500&q=80";
      } else {
        nextImage = "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=500&q=80";
      }

      setGalleryImages([nextImage, ...galleryImages]);
      setGeneratingImage(false);
      setImagePrompt("");
      showToast("🎨 AI image compiled and pushed to gallery!");
    }, 2500);
  };

  // Handle permission prompt
  const handleTogglePermission = (key: string) => {
    const target = permissionsList.find(p => p.key === key);
    if (!target) return;

    if (target.status === "granted") {
      setPermissionsList(prev => prev.map(p => p.key === key ? { ...p, status: "denied" } : p));
      showToast(`Permission revoked: android.permission.${key}`);
    } else {
      setActivePermissionPrompt(target);
    }
  };

  const handleGrantPermissionResponse = (approved: boolean) => {
    if (!activePermissionPrompt) return;
    const status = approved ? "granted" : "denied";
    setPermissionsList(prev => prev.map(p => p.key === activePermissionPrompt.key ? { ...p, status } : p));
    setActivePermissionPrompt(null);
    showToast(`Android system responded: ${status.toUpperCase()} -> ${activePermissionPrompt.key}`);
  };

  // Copy code helpers
  const copyCode = (text: string, title: string) => {
    navigator.clipboard.writeText(text);
    showToast(`📋 Copied ${title} to clipboard!`);
  };

  // Filtered contacts list
  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(contactSearchQuery.toLowerCase()) || 
    c.phone.includes(contactSearchQuery)
  );

  // Source Code variables
  const codeAndroidManifest = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.jsjai.v108">

    <!-- JSJ AI V108 Core Android Permissions -->
    <uses-permission android:name="android.permission.RECORD_AUDIO"/>
    <uses-permission android:name="android.permission.READ_CONTACTS"/>
    <uses-permission android:name="android.permission.CALL_PHONE"/>
    <uses-permission android:name="android.permission.CAMERA"/>
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="JSJ AI V108"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.Material3.DayNight">

        <activity 
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>

    </application>
</manifest>`;

  const codeBuildGradle = `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.jsjai.v108"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.jsjai.v108"
        minSdk = 26
        targetSdk = 34
        versionCode = 108
        versionName = "1.0.8"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.appcompat:appcompat:1.6.1")
    implementation("androidx.core:core-ktx:1.12.0")
    implementation("com.google.android.material:material:1.11.0")
    implementation("androidx.constraintlayout:constraintlayout:2.1.4")

    // CameraX dependencies
    val camerax_version = "1.3.1"
    implementation("androidx.camera:camera-core:\${camerax_version}")
    implementation("androidx.camera:camera-camera2:\${camerax_version}")
    implementation("androidx.camera:camera-lifecycle:\${camerax_version}")
    implementation("androidx.camera:camera-view:\${camerax_version}")

    // Guava ListenableFuture for ProcessCameraProvider compatibility
    implementation("com.google.guava:guava:32.1.3-android")
}`;

  const codeMainActivity = `package com.jsjai.v108

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.database.Cursor
import android.hardware.camera2.CameraManager
import android.net.Uri
import android.os.Bundle
import android.provider.ContactsContract
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import android.widget.Button
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.camera.core.CameraSelector
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import com.google.common.util.concurrent.ListenableFuture
import java.util.*

class MainActivity : AppCompatActivity() {

    private lateinit var tts: TextToSpeech
    private lateinit var speechRecognizer: SpeechRecognizer
    private lateinit var tvStatus: TextView
    private lateinit var viewFinder: PreviewView
    private lateinit var cameraProviderFuture: ListenableFuture<ProcessCameraProvider>
    private var isListening = false

    private val PERMISSION_REQUEST_CODE = 200
    private val REQUIRED_PERMISSIONS = arrayOf(
        Manifest.permission.RECORD_AUDIO,
        Manifest.permission.READ_CONTACTS,
        Manifest.permission.CAMERA,
        Manifest.permission.CALL_PHONE
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        tvStatus = findViewById(R.id.tvStatus)
        viewFinder = findViewById(R.id.viewFinder)
        val btnVoice = findViewById<Button>(R.id.btnVoice)
        val btnCall = findViewById<Button>(R.id.btnCall)
        val btnCamera = findViewById<Button>(R.id.btnCamera)
        val btnTorch = findViewById<Button>(R.id.btnTorch)

        // Request necessary permissions at startup
        checkAndRequestPermissions()

        // TextToSpeech Initialization with fallback languages
        tts = TextToSpeech(this) { status ->
            if (status == TextToSpeech.SUCCESS) {
                val hindiLocale = Locale("hi", "IN")
                if (tts.isLanguageAvailable(hindiLocale) >= TextToSpeech.LANG_AVAILABLE) {
                    tts.language = hindiLocale
                } else {
                    tts.language = Locale.US
                }
            }
        }

        // Programmatic SpeechRecognizer setup
        initializeSpeechRecognizer()

        btnVoice.setOnClickListener {
            if (!isListening) {
                startSpeechListening()
            } else {
                stopSpeechListening()
            }
        }

        btnCall.setOnClickListener {
            // Trigger contact search and initiate the phone dialer
            val number = searchContactNumber("Imran")
            if (number != null) {
                dialContactPhone(number)
            } else {
                dialContactPhone("9988776655") // Fallback simulated number
            }
        }

        btnCamera.setOnClickListener {
            initializeCameraXPreview()
        }

        btnTorch.setOnClickListener {
            toggleDeviceTorch(true)
        }
    }

    private fun checkAndRequestPermissions() {
        val permissionsToRequest = REQUIRED_PERMISSIONS.filter {
            ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }
        if (permissionsToRequest.isNotEmpty()) {
            ActivityCompat.requestPermissions(this, permissionsToRequest.toTypedArray(), PERMISSION_REQUEST_CODE)
        }
    }

    private fun initializeSpeechRecognizer() {
        speechRecognizer = SpeechRecognizer.createSpeechRecognizer(this)
        speechRecognizer.setRecognitionListener(object : RecognitionListener {
            override fun onReadyForSpeech(params: Bundle?) {
                isListening = true
                tvStatus.text = "Voice System active: Boliye, main sun raha hoon..."
            }

            override fun onBeginningOfSpeech() {}
            override fun onRmsChanged(rmsdB: Float) {}
            override fun onBufferReceived(buffer: ByteArray?) {}
            override fun onEndOfSpeech() {
                isListening = false
            }

            override fun onError(error: Int) {
                isListening = false
                tvStatus.text = "Error in SpeechRecognizer. Tap to retry."
            }

            override fun onResults(results: Bundle?) {
                val matches = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                if (!matches.isNullOrEmpty()) {
                    val command = matches[0]
                    tvStatus.text = "Spoken: \$command"
                    parseCommandIntent(command)
                }
            }

            override fun onPartialResults(partialResults: Bundle?) {}
            override fun onEvent(eventType: Int, params: Bundle?) {}
        })
    }

    private fun startSpeechListening() {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            checkAndRequestPermissions()
            return
        }
        val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            putExtra(RecognizerIntent.EXTRA_LANGUAGE, "hi-IN")
        }
        speechRecognizer.startListening(intent)
    }

    private fun stopSpeechListening() {
        speechRecognizer.stopListening()
        isListening = false
        tvStatus.text = "Voice recognizer stopped."
    }

    private fun parseCommandIntent(command: String) {
        val lower = command.lowercase(Locale.ROOT)
        when {
            lower.contains("call") || lower.contains("lagao") || lower.contains("milao") -> {
                speakReply("Imran ko phone lagaya ja raha hai.")
                val number = searchContactNumber("Imran") ?: "9988776655"
                dialContactPhone(number)
            }
            lower.contains("whatsapp") -> {
                speakReply("WhatsApp workspace khol raha hoon.")
                openWhatsApp()
            }
            lower.contains("camera") || lower.contains("preview") -> {
                speakReply("Camera preview chalu ho raha hai.")
                initializeCameraXPreview()
            }
            lower.contains("torch") || lower.contains("flashlight") -> {
                val turnOn = lower.contains("on") || lower.contains("chalu")
                speakReply("Flashlight set to \${if (turnOn) "on" else "off"}")
                toggleDeviceTorch(turnOn)
            }
            else -> {
                speakReply("Maine suna: \$command. Is core command ka execution simulator mode mein complete kiya gaya.")
            }
        }
    }

    // Programmatic ContentProvider query for READ_CONTACTS permission check and search
    private fun searchContactNumber(nameQuery: String): String? {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_CONTACTS) != PackageManager.PERMISSION_GRANTED) {
            Toast.makeText(this, "READ_CONTACTS permission denied. Using cached list.", Toast.LENGTH_SHORT).show()
            return null
        }
        
        val uri = ContactsContract.CommonDataKinds.Phone.CONTENT_URI
        val projection = arrayOf(
            ContactsContract.CommonDataKinds.Phone.NUMBER,
            ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME
        )
        val selection = "\${ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME} LIKE ?"
        val selectionArgs = arrayOf("%\$nameQuery%")
        
        var phoneNumber: String? = null
        var cursor: Cursor? = null
        try {
            cursor = contentResolver.query(uri, projection, selection, selectionArgs, null)
            if (cursor != null && cursor.moveToFirst()) {
                val numberIndex = cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.NUMBER)
                if (numberIndex >= 0) {
                    phoneNumber = cursor.getString(numberIndex)
                }
            }
        } catch (e: Exception) {
            e.printStackTrace()
        } finally {
            cursor?.close()
        }
        return phoneNumber
    }

    // ACTION_DIAL intent for calling - completely safe and requires no extra runtime call confirmation dialogs
    private fun dialContactPhone(number: String) {
        try {
            val intent = Intent(Intent.ACTION_DIAL).apply {
                data = Uri.parse("tel:\$number")
            }
            startActivity(intent)
        } catch (e: Exception) {
            Toast.makeText(this, "Failed to launch phone dialer: \${e.message}", Toast.LENGTH_SHORT).show()
        }
    }

    private fun openWhatsApp() {
        val launchIntent = packageManager.getLaunchIntentForPackage("com.whatsapp")
        if (launchIntent != null) {
            startActivity(launchIntent)
        } else {
            val webIntent = Intent(Intent.ACTION_VIEW, Uri.parse("https://wa.me/919988776655"))
            startActivity(webIntent)
        }
    }

    // CameraX dynamic initialization inside Android project structure
    private fun initializeCameraXPreview() {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
            checkAndRequestPermissions()
            return
        }

        try {
            cameraProviderFuture = ProcessCameraProvider.getInstance(this)
            cameraProviderFuture.addListener({
                try {
                    val cameraProvider = cameraProviderFuture.get()
                    bindPreview(cameraProvider)
                } catch (e: Exception) {
                    Toast.makeText(this, "Camera load error: \${e.message}", Toast.LENGTH_SHORT).show()
                }
            }, ContextCompat.getMainExecutor(this))
        } catch (e: Exception) {
            Toast.makeText(this, "Camera load error: \${e.message}", Toast.LENGTH_SHORT).show()
        }
    }

    private fun bindPreview(cameraProvider: ProcessCameraProvider) {
        val preview = Preview.Builder().build().also {
            it.setSurfaceProvider(viewFinder.surfaceProvider)
        }
        val cameraSelector = CameraSelector.DEFAULT_BACK_CAMERA
        try {
            cameraProvider.unbindAll()
            cameraProvider.bindToLifecycle(this, cameraSelector, preview)
            Toast.makeText(this, "CameraX system viewport bound successfully.", Toast.LENGTH_SHORT).show()
        } catch (e: Exception) {
            Toast.makeText(this, "Binding error: \${e.message}", Toast.LENGTH_SHORT).show()
        }
    }

    // CameraManager-based direct hardware flashlight toggle
    private fun toggleDeviceTorch(enable: Boolean) {
        try {
            val cameraManager = getSystemService(CAMERA_SERVICE) as CameraManager
            val cameraId = cameraManager.cameraIdList[0]
            cameraManager.setTorchMode(cameraId, enable)
            Toast.makeText(this, "Torch set to: \${if (enable) "ON" else "OFF"}", Toast.LENGTH_SHORT).show()
        } catch (e: Exception) {
            Toast.makeText(this, "Flashlight control error: \${e.message}", Toast.LENGTH_SHORT).show()
        }
    }

    private fun speakReply(text: String) {
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, null)
    }

    override fun onDestroy() {
        if (::tts.isInitialized) {
            tts.stop()
            tts.shutdown()
        }
        speechRecognizer.destroy()
        super.onDestroy()
    }
}`;

  const codeActivityMainXml = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:orientation="vertical"
    android:padding="24dp"
    android:gravity="center_horizontal"
    android:background="#0a0a0a"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <TextView
        android:id="@+id/tvTitle"
        android:text="JSJ AI V108 Ultimate OS"
        android:textColor="#ffd700"
        android:textSize="24sp"
        android:textStyle="bold"
        android:layout_marginBottom="8dp"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"/>

    <TextView
        android:id="@+id/tvStatus"
        android:text="Hey JSJ continuous monitoring standby..."
        android:textColor="#888888"
        android:textSize="14sp"
        android:layout_marginBottom="24dp"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"/>

    <!-- CameraX Viewport Preview integration -->
    <androidx.camera.view.PreviewView
        android:id="@+id/viewFinder"
        android:layout_width="match_parent"
        android:layout_height="180dp"
        android:layout_marginBottom="24dp"
        android:background="#1a1a1a"/>

    <Button
        android:id="@+id/btnVoice"
        android:text="🎙️ Tap to Speak (Hinglish)"
        android:textColor="#000000"
        android:backgroundTint="#ffd700"
        android:textSize="16sp"
        android:padding="16dp"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginBottom="16dp"/>

    <Button
        android:id="@+id/btnCall"
        android:text="📞 Call Imran Direct Intent"
        android:textColor="#ffffff"
        android:backgroundTint="#111111"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginBottom="12dp"/>

    <Button
        android:id="@+id/btnCamera"
        android:text="📷 Open System Camera"
        android:textColor="#ffffff"
        android:backgroundTint="#111111"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginBottom="12dp"/>

    <Button
        android:id="@+id/btnTorch"
        android:text="💡 Toggle Camera Torch"
        android:textColor="#ffffff"
        android:backgroundTint="#111111"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"/>

</LinearLayout>`;

  return (
    <div id="v108-standalone-workspace" className="w-full text-[#eedda5] rounded-3xl p-1 md:p-2 flex flex-col space-y-6 bg-slate-950 selection:bg-amber-500 selection:text-slate-950 text-left">
      
      {/* Dynamic Native Call Simulator Modal */}
      <AnimatePresence>
        {activeCall && activeCall.active && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-slate-900 border-2 border-emerald-500/50 p-6 rounded-[32px] w-full max-w-sm text-center space-y-6 shadow-[0_0_50px_rgba(16,185,129,0.3)]"
            >
              <div className="mx-auto w-20 h-20 bg-emerald-500/10 border-2 border-emerald-500 rounded-full flex items-center justify-center animate-pulse">
                <Phone className="w-10 h-10 text-emerald-400 animate-bounce" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest font-mono text-emerald-400 font-bold block mb-1">JSJ Cellular Call Intent</span>
                <h2 className="text-2xl font-black text-white font-sans">{activeCall.name}</h2>
                <p className="text-sm text-slate-400 font-mono mt-1">{activeCall.phone}</p>
              </div>

              <div className="py-2 px-4 bg-black/40 rounded-xl max-w-[200px] mx-auto text-xs font-mono text-slate-300">
                <span>Duration: </span>
                <strong className="text-white">
                  00:{activeCall.duration < 10 ? `0${activeCall.duration}` : activeCall.duration}
                </strong>
                <span className="block text-[10px] text-emerald-400 mt-0.5">Line Carrier Connected</span>
              </div>

              <div className="flex gap-3 justify-center pt-2">
                <button
                  onClick={() => {
                    setActiveCall(null);
                    showToast("Cellular call hung up.");
                  }}
                  className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-full uppercase tracking-wider cursor-pointer transition active:scale-95"
                >
                  Disconnect Line
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Automation Simulator Drawer */}
      <AnimatePresence>
        {whatsAppDraft && whatsAppDraft.open && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-slate-900 border-2 border-green-500/50 p-6 rounded-[32px] w-full max-w-md text-left space-y-4 shadow-[0_0_50px_rgba(34,197,94,0.25)]"
            >
              <div className="flex justify-between items-center pb-2 border-b border-green-500/20">
                <div className="flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-green-400" />
                  <strong className="text-white text-sm">WhatsApp Native Accessibility Flow</strong>
                </div>
                <button onClick={() => setWhatsAppDraft(null)} className="p-1 text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="text-xs bg-black/40 p-3 rounded-xl space-y-1">
                  <span className="text-slate-500 block">RECIPIENT:</span>
                  <strong className="text-white font-sans text-sm">{whatsAppDraft.recipient}</strong>
                </div>

                <div className="text-xs bg-black/40 p-3 rounded-xl space-y-1">
                  <span className="text-slate-500 block">AUTOMATED MESSAGE BODY:</span>
                  <p className="text-emerald-300 italic text-xs leading-relaxed">
                    {whatsAppDraft.text}
                  </p>
                </div>

                <div className="p-3 bg-green-950/40 rounded-xl border border-green-500/10 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    By binding <strong>Accessibility Service</strong>, JSJ AI V108 auto-pastes this content and triggers the native send trigger to avoid manual touch input.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button 
                  onClick={() => setWhatsAppDraft(null)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white font-bold"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    const defaultText = encodeURIComponent(whatsAppDraft.text);
                    const targetUrl = `https://wa.me/919988776655?text=${defaultText}`;
                    window.open(targetUrl, "_blank", "noopener,noreferrer");
                    setWhatsAppDraft(null);
                    showToast("WhatsApp intent payload dispatched!");
                  }}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-black rounded-xl flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Dispatch Intent
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Runtime Permission Simulator Prompt */}
      <AnimatePresence>
        {activePermissionPrompt && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-slate-900 rounded-[28px] p-6 max-w-sm w-full text-center space-y-5 border border-slate-800 shadow-2xl"
            >
              <div className="mx-auto w-12 h-12 bg-[#ffd700]/10 rounded-full flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 text-[#ffd700]" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono tracking-wider block">ANDROID SYSTEM RUNTIME PROMPT</span>
                <h3 className="text-white font-black text-lg">Allow JSJ AI V108?</h3>
                <p className="text-xs text-slate-300 px-1 leading-relaxed">
                  Allow application to access <strong>{activePermissionPrompt.name}</strong> for direct actions.
                </p>
              </div>

              <div className="p-3 bg-black/40 rounded-xl text-[11px] text-slate-400 text-left italic border border-slate-800">
                "{activePermissionPrompt.description}"
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={() => handleGrantPermissionResponse(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  Deny
                </button>
                <button
                  onClick={() => handleGrantPermissionResponse(true)}
                  className="flex-1 py-2.5 bg-[#ffd700] hover:bg-yellow-400 text-slate-950 text-xs font-black rounded-xl transition cursor-pointer"
                >
                  Allow Permission
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* HEADER BANNER WITH REAL-TIME LINK MATRIX */}
      <div className="p-6 bg-gradient-to-br from-[#0e0d08] via-[#14120a] to-black border-2 border-amber-500/30 rounded-3xl relative overflow-hidden flex flex-col lg:flex-row items-stretch justify-between gap-6 shadow-[0_0_35px_rgba(255,215,0,0.06)]">
        <div className="absolute top-0 right-0 w-80 h-36 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-3 z-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-3 py-0.5 rounded-full border border-amber-500/30 font-black uppercase tracking-wider animate-pulse">
              🏆 JSJ AI V108 ULTIMATE ACTIVE
            </span>
            <span className="text-xs text-amber-300 font-mono font-bold flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-amber-400" />
              Android Studio Companion Bridge Enabled
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wider font-sans bg-clip-text text-transparent bg-gradient-to-r from-white via-[#ffd700] to-yellow-500">
            JSJ AI V108 Ultimate OS
          </h1>
          
          <p className="text-xs text-slate-300 font-sans leading-relaxed">
            Unleashing continuous speech-to-text voice processing, call dialer intents, custom AI generator, automatic companion synchronization logs, and accessibility automation frameworks directly inside your Hybrid workspace!
          </p>

          {/* Copiable Live Links Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3 bg-slate-900/90 border border-amber-500/10 rounded-xl flex flex-col justify-between space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono text-amber-400 font-bold block uppercase">DEVELOPMENT ENDPOINT URL</span>
                  <span className="text-xs text-white font-mono font-black break-all">{devAppUrl}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => copyCode(devAppUrl, "Development URL")}
                  className="px-2.5 py-1 bg-amber-500/15 hover:bg-amber-500/35 text-amber-300 text-[10px] font-bold rounded flex items-center gap-1 cursor-pointer transition"
                >
                  <Copy className="w-3 h-3" /> Copy URL
                </button>
                <a href={devAppUrl} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 bg-slate-950 text-slate-300 text-[10px] font-bold rounded flex items-center gap-1 hover:text-white transition">
                  <ExternalLink className="w-3 h-3" /> Open App
                </a>
              </div>
            </div>

            <div className="p-3 bg-slate-900/90 border border-amber-500/10 rounded-xl flex flex-col justify-between space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono text-amber-400 font-bold block uppercase">PRODUCTION ENDPOINT URL</span>
                  <span className="text-xs text-white font-mono font-black break-all">{preAppUrl}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => copyCode(preAppUrl, "Production URL")}
                  className="px-2.5 py-1 bg-amber-500/15 hover:bg-amber-500/35 text-amber-300 text-[10px] font-bold rounded flex items-center gap-1 cursor-pointer transition"
                >
                  <Copy className="w-3 h-3" /> Copy URL
                </button>
                <a href={preAppUrl} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 bg-slate-950 text-slate-300 text-[10px] font-bold rounded flex items-center gap-1 hover:text-white transition">
                  <ExternalLink className="w-3 h-3" /> Open App
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Telemetry Widgets Sidecard */}
        <div className="p-4 bg-black/80 border border-amber-500/20 rounded-2xl min-w-[240px] shrink-0 z-10 flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-black tracking-widest text-[#ffd700] uppercase block">SYSTEM TELEMETRY</span>
            
            <div className="mt-2.5 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 flex items-center gap-1"><Cpu className="w-3" /> AI Engine Core:</span>
                <strong className="text-[#ffd700]">{cpuUsage}%</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 flex items-center gap-1"><HardDrive className="w-3" /> RAM Stack:</span>
                <strong className="text-amber-300">{ramUsage} GB / 12</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 flex items-center gap-1"><Battery className="w-3" /> Android Batt:</span>
                <strong className="text-emerald-400">{batteryLevel}%</strong>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 justify-between pt-2.5 mt-2.5 border-t border-amber-500/10 text-[9px]">
            <span className="text-slate-500">Stability Limit: <strong className="text-white">99.98%</strong></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        </div>
      </div>

      {/* ROADMAP INTEGRATION TABS */}
      <div className="flex flex-wrap items-center gap-1.5 bg-black/85 p-2 border border-amber-500/15 rounded-2xl overflow-x-auto select-none">
        {[
          { key: "dashboard", label: "📈 Control Matrix", desc: "Interactive Sim" },
          { key: "voice-engine", label: "🎙️ Voice System", desc: "Speech Commands" },
          { key: "image-generator", label: "🎨 Image Generator", desc: "Text-to-Wallpaper" },
          { key: "automation-pc", label: "⚙️ Companion link", desc: "PC Connection Mode" },
          { key: "permissions-manifest", label: "🔐 Manifest Guard", desc: "AndroidManifest" },
          { key: "android-studio-code", label: "💻 Studio Code Hub", desc: "Kotlin MainActivity" }
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key as any);
                showToast(`OS Node triggered module: ${tab.label}`);
              }}
              className={`px-3.5 py-2 rounded-xl text-left transition duration-200 cursor-pointer shrink-0 ${
                isActive 
                  ? 'bg-gradient-to-r from-amber-500 via-[#ffd700] to-yellow-600 text-slate-950 font-black shadow-lg shadow-amber-500/20 scale-102 border border-amber-350'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <span className="text-xs font-black block">{tab.label}</span>
              <span className={`text-[8.5px] block opacity-85 ${isActive ? 'text-slate-950 font-bold' : 'text-slate-500'}`}>{tab.desc}</span>
            </button>
          );
        })}
      </div>

      {/* PRIMARY MODULE DISPLAY PANEL */}
      <div className="bg-[#0b0a04]/95 border border-amber-500/10 rounded-3xl p-5 md:p-6 min-h-[500px]">
        
        {/* ==========================================
            TAB 1: CONTROL MATRIX
            ========================================== */}
        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Quick Status Bar Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              
              <div className="p-4 bg-slate-900/50 border border-amber-500/10 rounded-2xl relative overflow-hidden">
                <Brain className="absolute right-3 top-3 w-8 h-8 opacity-10 text-amber-400" />
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Personal Assistant Mode</span>
                <div className="mt-2 text-xl font-black text-white uppercase tracking-wide">
                  FAST ENGINE
                </div>
                <div className="mt-1 text-xs text-[#ffd700] font-mono">
                  Offline commands mapped
                </div>
              </div>

              <div className="p-4 bg-slate-900/50 border border-amber-500/10 rounded-2xl relative overflow-hidden">
                <Mic className="absolute right-3 top-3 w-8 h-8 opacity-10 text-amber-400 animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">WAKE WORD STATUS</span>
                <div className="mt-2 text-xl font-black text-[#ffd700]">
                  HEY JSJ STANDBY
                </div>
                <div className="mt-1 text-xs text-slate-300 font-mono">
                  Hinglish / English Support
                </div>
              </div>

              <div className="p-4 bg-slate-900/50 border border-amber-500/10 rounded-2xl relative overflow-hidden">
                <Shield className="absolute right-3 top-3 w-8 h-8 opacity-10 text-amber-400" />
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">SECURITY MANIFEST</span>
                <div className="mt-2 text-xl font-black text-white">
                  {permissionsList.filter(p => p.status === "granted").length} / {permissionsList.length} Permissions
                </div>
                <div className="mt-1 text-xs text-emerald-400 font-mono">
                  CALL_PHONE and READ_CONTACTS OK
                </div>
              </div>

              <div className="p-4 bg-slate-900/50 border border-amber-500/10 rounded-2xl relative overflow-hidden">
                <Monitor className="absolute right-3 top-3 w-8 h-8 opacity-10 text-amber-400" />
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Companion Server</span>
                <div className="mt-2 text-xl font-black text-white">
                  {pcSyncStatus === "connected" ? "CONNECTED" : "DISCONNECTED"}
                </div>
                <div className="mt-1 text-xs text-amber-400 font-mono">
                  Ready to link companion app
                </div>
              </div>

            </div>

            {/* Simulated Live Viewport & Control Center */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 pt-2">
              
              {/* Left Side: Custom Animated AI Avatar & Smart Controls (5/12) */}
              <div className="xl:col-span-5 bg-black/60 border-4 border-[#252213] rounded-[44px] p-4 relative flex flex-col items-center justify-between min-h-[480px] shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden">
                
                {/* Mobile Camera Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-[#252213] rounded-b-2xl z-20 flex justify-center items-center">
                  <div className="w-14 h-1.5 bg-slate-950 rounded-full" />
                </div>

                {/* Status bar */}
                <div className="w-full flex justify-between items-center text-[10px] text-slate-400 px-4 pt-1.5 z-10 font-mono">
                  <span>09:41 PM</span>
                  <div className="flex items-center gap-1.5">
                    <Wifi className="w-3 h-3 text-[#ffd700]" />
                    <Battery className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                </div>

                {/* Phone screen workspace */}
                <div className="w-full flex-grow flex flex-col justify-start p-3 pt-6 space-y-4">
                  
                  {/* Custom AI Avatar with active micro-animations & waves */}
                  <div className="relative p-4 bg-slate-900/90 rounded-3xl border border-amber-500/10 flex flex-col items-center text-center space-y-2 overflow-hidden">
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                    
                    <div className="relative flex items-center justify-center">
                      {/* Outer pulse wave */}
                      <div 
                        className="absolute w-24 h-24 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-yellow-600 opacity-20 blur-md animate-ping"
                        style={{ transform: `scale(${avatarPulse})` }}
                      />
                      {/* Avatar sphere */}
                      <div className="w-16 h-16 rounded-full bg-slate-950 border-2 border-amber-500 flex items-center justify-center z-10 overflow-hidden">
                        {avatarMood === "listening" && <Mic className="w-8 h-8 text-amber-400 animate-pulse" />}
                        {avatarMood === "speaking" && <Volume2 className="w-8 h-8 text-emerald-400 animate-bounce" />}
                        {avatarMood === "thinking" && <RefreshCw className="w-8 h-8 text-[#ffd700] animate-spin" />}
                        {avatarMood === "idle" && <Smartphone className="w-8 h-8 text-white" />}
                      </div>
                    </div>

                    <div className="z-10">
                      <span className="text-[10px] bg-amber-500/20 text-[#ffd700] px-2 py-0.5 rounded-full font-mono font-black uppercase">
                        {avatarMood.toUpperCase()} MOOD
                      </span>
                      <strong className="block text-white text-xs mt-1">JSJ AI V108 Assistant</strong>
                    </div>

                    {/* Digital wave visualizer block */}
                    <div className="flex items-center gap-1 h-5 pt-1 z-10 justify-center">
                      {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((val, idx) => (
                        <div 
                          key={idx} 
                          className="w-0.5 bg-[#ffd700] rounded-full transition-all duration-300"
                          style={{ 
                            height: avatarMood === "speaking" ? `${val * 4}px` : avatarMood === "listening" ? `${val * 3}px` : "2px",
                            opacity: avatarMood === "idle" ? 0.3 : 1
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Micro Quick Controls Inside Phone */}
                  <div className="space-y-1.5 text-left">
                    <span className="text-[9px] font-mono tracking-wide text-amber-400 block uppercase font-black">Hinglish Assistant Actions:</span>
                    
                    <button 
                      onClick={() => processIntent("Imran ko call lagao")}
                      className="w-full p-2.5 bg-slate-900 hover:bg-slate-800 rounded-xl border border-amber-500/10 flex items-center justify-between text-xs transition active:scale-95 cursor-pointer"
                    >
                      <span className="flex items-center gap-2 font-mono">
                        <Phone className="w-3.5 h-3.5 text-[#ffd700]" />
                        <span className="text-white font-bold">"Imran ko call lagao"</span>
                      </span>
                      <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-mono font-bold uppercase">Call Intent</span>
                    </button>

                    <button 
                      onClick={() => processIntent("WhatsApp par photo bhejo")}
                      className="w-full p-2.5 bg-slate-900 hover:bg-slate-800 rounded-xl border border-amber-500/10 flex items-center justify-between text-xs transition active:scale-95 cursor-pointer"
                    >
                      <span className="flex items-center gap-2 font-mono">
                        <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-white font-bold">"WhatsApp par photo bhejo"</span>
                      </span>
                      <span className="text-[8px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded font-mono font-bold uppercase">App Ctrl</span>
                    </button>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button 
                        onClick={() => processIntent("Torch on karo")}
                        className={`p-2 rounded-xl border flex items-center gap-1.5 justify-center text-xs transition cursor-pointer ${
                          torchActive ? "bg-amber-500/20 border-amber-500 text-white" : "bg-slate-900 border-amber-500/10 text-slate-400"
                        }`}
                      >
                        <Zap className="w-3.5 h-3.5 text-amber-400" /> Torch {torchActive ? "ON" : "OFF"}
                      </button>

                      <button 
                        onClick={() => processIntent("Camera open karo")}
                        className={`p-2 rounded-xl border flex items-center gap-1.5 justify-center text-xs bg-slate-900 border-amber-500/10 text-slate-400 hover:border-amber-500/30 transition cursor-pointer`}
                      >
                        <Camera className="w-3.5 h-3.5 text-cyan-400" /> Open Camera
                      </button>
                    </div>

                    <button 
                      onClick={() => {
                        setGalleryOpen(true);
                        processIntent("Gallery open karo");
                      }}
                      className="w-full p-2 bg-slate-900/50 hover:bg-slate-900 rounded-xl border border-amber-500/5 text-center text-xs text-slate-300 font-mono block cursor-pointer"
                    >
                      🖼️ Open System Gallery
                    </button>
                  </div>

                </div>

                {/* Virtual bottom navigation bar */}
                <div className="w-24 h-1 bg-slate-600 rounded-full mb-1 z-10 cursor-pointer" />
              </div>

              {/* Right Side: Interactive Smart Features Panel (7/12) */}
              <div className="xl:col-span-7 space-y-4 flex flex-col justify-between">
                
                {/* Weather & Reminders Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Weather Widget */}
                  <div className="p-4 bg-slate-900/50 border border-amber-500/10 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] font-mono text-slate-400 block uppercase">Smart Weather</span>
                        <strong className="text-white text-base block">{weatherCity}</strong>
                        <span className="text-xs text-[#ffd700]">{weatherStatus}</span>
                      </div>
                      <CloudSun className="w-8 h-8 text-amber-400 animate-pulse" />
                    </div>

                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-mono font-black text-white">{weatherTemp}</span>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => {
                            setWeatherCity("Mumbai");
                            setWeatherTemp("31°C");
                            setWeatherStatus("Heavy Rain");
                            showToast("Weather updated to Mumbai");
                          }}
                          className="px-2 py-0.5 bg-slate-950 text-[9px] font-mono rounded hover:text-white"
                        >
                          BOM
                        </button>
                        <button 
                          onClick={() => {
                            setWeatherCity("New Delhi");
                            setWeatherTemp("36°C");
                            setWeatherStatus("Heat Wave");
                            showToast("Weather updated to New Delhi");
                          }}
                          className="px-2 py-0.5 bg-slate-950 text-[9px] font-mono rounded hover:text-white"
                        >
                          DEL
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Task & Reminder Scheduler */}
                  <div className="p-4 bg-slate-900/50 border border-amber-500/10 rounded-2xl flex flex-col justify-between space-y-3 text-left">
                    <div className="flex justify-between items-center pb-1 border-b border-amber-500/10">
                      <span className="text-[9px] font-mono text-slate-400 uppercase">Automation Scheduler</span>
                      <strong className="text-xs text-white">Reminders</strong>
                    </div>

                    <div className="space-y-1.5 max-h-[90px] overflow-y-auto pr-1">
                      {reminders.map(rem => (
                        <div key={rem.id} className="flex items-center justify-between text-xs p-1 bg-black/40 rounded border border-slate-900">
                          <span className={`truncate text-[11px] ${rem.done ? 'line-through text-slate-500':'text-slate-200'}`}>
                            {rem.task}
                          </span>
                          <button 
                            onClick={() => handleToggleReminder(rem.id)}
                            className={`p-1 rounded ${rem.done ? 'text-emerald-400':'text-slate-400 hover:text-[#ffd700]'}`}
                          >
                            <Check className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-1">
                      <input 
                        type="text"
                        placeholder="Add Hinglish task..."
                        value={newReminderInput}
                        onChange={(e) => setNewReminderInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddReminder()}
                        className="flex-1 bg-black text-white text-[11px] rounded px-2 py-1 outline-none border border-slate-800 focus:border-amber-500/50"
                      />
                      <button 
                        onClick={handleAddReminder}
                        className="p-1.5 bg-[#ffd700] hover:bg-yellow-400 text-slate-950 rounded text-xs font-black cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                </div>

                {/* Contacts database lookup panel */}
                <div className="p-5 bg-slate-900/50 border border-amber-500/10 rounded-2xl space-y-3 text-left">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-1 border-b border-amber-500/10">
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 block uppercase">Address Book Lookup</span>
                      <strong className="text-sm text-white">READ_CONTACTS Permission Active</strong>
                    </div>
                    
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5" />
                      <input 
                        type="text"
                        placeholder="Search Imran, Papa..."
                        value={contactSearchQuery}
                        onChange={(e) => setContactSearchQuery(e.target.value)}
                        className="bg-black text-white text-xs pl-7 pr-3 py-1.5 rounded-lg border border-slate-800 outline-none w-full md:w-48 focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pr-1">
                    {filteredContacts.map((contact, index) => (
                      <div 
                        key={index}
                        onClick={() => {
                          processIntent(`Call ${contact.name}`);
                          showToast(`Direct dial trigger for ${contact.name}`);
                        }}
                        className="p-2.5 bg-black/60 rounded-xl border border-slate-800 hover:border-amber-500/40 flex items-center justify-between cursor-pointer transition"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-8 h-8 rounded-full ${contact.avatarColor} text-slate-950 font-black flex items-center justify-center text-xs shrink-0`}>
                            {contact.name[0]}
                          </div>
                          <div className="min-w-0">
                            <span className="block font-black text-xs text-white truncate">{contact.name}</span>
                            <span className="block text-[10px] text-slate-400 font-mono truncate">{contact.phone}</span>
                          </div>
                        </div>
                        <Phone className="w-4 h-4 text-emerald-400 shrink-0 hover:scale-110" />
                      </div>
                    ))}
                    {filteredContacts.length === 0 && (
                      <div className="col-span-2 py-6 text-center text-xs text-slate-500 font-mono">
                        No contacts match your query.
                      </div>
                    )}
                  </div>
                </div>

                {/* Simulated Gallery modal frame */}
                {galleryOpen && (
                  <div className="p-4 bg-slate-950 border border-amber-500/20 rounded-2xl text-left space-y-3">
                    <div className="flex justify-between items-center pb-1 border-b border-amber-500/10">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase flex items-center gap-1">
                        <Grid className="w-3.5 h-3.5" /> SYSTEM GALLERY PORTAL
                      </span>
                      <button onClick={() => setGalleryOpen(false)} className="text-[10px] text-rose-400 hover:text-rose-500 font-mono uppercase">
                        Close
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {galleryImages.map((img, idx) => (
                        <div key={idx} className="relative group rounded-lg overflow-hidden h-14 border border-slate-800">
                          <img src={img} alt="Gallery" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

            </div>
          </div>
        )}

        {/* ==========================================
            TAB 2: VOICE SYSTEM & INTENT WORKFLOW
            ========================================== */}
        {activeTab === "voice-engine" && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-fadeIn text-left">
            
            {/* Left Column: Voice Engine Controls (5/12) */}
            <div className="xl:col-span-5 space-y-4">
              <div className="p-5 bg-black/40 border border-amber-500/10 rounded-2xl space-y-3">
                <span className="text-[10px] bg-amber-500/15 text-[#ffd700] font-mono px-2 py-0.5 rounded uppercase font-black">
                  SPEECH ENGINE
                </span>
                <h3 className="text-base font-black text-white">Continuous Speech & TTS Reply</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  JSJ AI V108 uses the standard browser speech engine combined with custom parser weights. You can speak into your microphone in Hinglish or type your instructions below.
                </p>

                <div className="p-3 bg-slate-950 rounded-xl space-y-2 border border-slate-900">
                  <div className="flex items-center gap-2">
                    <span className={`w-3.5 h-3.5 rounded-full ${speechActive ? "bg-emerald-500 animate-ping" : "bg-rose-500"}`} />
                    <span className="text-xs text-slate-300 font-mono font-bold">
                      {speechActive ? "Continuous Recognition Listening" : "Voice recognition asleep"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#ffd700] font-mono italic">
                    "{speechStatusMsg}"
                  </p>
                </div>

                <div className="flex gap-2">
                  {!speechActive ? (
                    <button
                      onClick={startVoiceEngine}
                      className="flex-1 py-3 bg-[#ffd700] hover:bg-yellow-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
                    >
                      <Mic className="w-4 h-4 text-slate-950" /> Start Listening
                    </button>
                  ) : (
                    <button
                      onClick={stopVoiceEngine}
                      className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
                    >
                      <VolumeX className="w-4 h-4" /> Stop Listening
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Spoken Examples Helper */}
              <div className="p-4 bg-slate-900/40 border border-amber-500/10 rounded-xl space-y-2.5">
                <span className="text-[9px] font-mono text-slate-400 block uppercase">Continuous trigger examples:</span>
                
                <div className="space-y-1.5">
                  <button 
                    onClick={() => { setChatInputText("Imran ko call lagao"); processIntent("Imran ko call lagao"); }}
                    className="w-full text-left p-2 bg-black/40 hover:bg-slate-900 rounded-lg text-xs text-slate-200 font-mono flex justify-between items-center cursor-pointer"
                  >
                    <span>💬 "Imran ko call lagao"</span>
                    <span className="text-[8.5px] text-[#ffd700]">Direct Intent</span>
                  </button>

                  <button 
                    onClick={() => { setChatInputText("WhatsApp par photo bhejo"); processIntent("WhatsApp par photo bhejo"); }}
                    className="w-full text-left p-2 bg-black/40 hover:bg-slate-900 rounded-lg text-xs text-slate-200 font-mono flex justify-between items-center cursor-pointer"
                  >
                    <span>💬 "WhatsApp par photo bhejo"</span>
                    <span className="text-[8.5px] text-[#ffd700]">Accessibility</span>
                  </button>

                  <button 
                    onClick={() => { setChatInputText("Flashlight on karo"); processIntent("Flashlight on karo"); }}
                    className="w-full text-left p-2 bg-black/40 hover:bg-slate-900 rounded-lg text-xs text-slate-200 font-mono flex justify-between items-center cursor-pointer"
                  >
                    <span>💬 "Flashlight on karo"</span>
                    <span className="text-[8.5px] text-[#ffd700]">Hardware API</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Chat Terminal (7/12) */}
            <div className="xl:col-span-7 bg-black/50 border border-amber-500/10 rounded-2xl p-4 flex flex-col justify-between min-h-[460px]">
              
              <div className="flex justify-between items-center pb-2 border-b border-amber-500/15">
                <span className="text-[10px] font-mono text-[#ffd700] font-black uppercase flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-amber-400" /> JSJ AI V108 CHAT STREAM
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono px-2 py-0.5 rounded font-black">
                  ONLINE PARSER
                </span>
              </div>

              {/* Chat Stream Area */}
              <div className="flex-grow my-4 space-y-3 overflow-y-auto max-h-[300px] pr-1 scrollbar-thin">
                {voiceMessages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col max-w-[85%] space-y-1 ${
                      msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <div className="flex items-center gap-1 text-[9px] text-slate-400 font-mono">
                      <span>{msg.sender === "user" ? "USER" : msg.sender === "system" ? "SYSTEM" : "JSJ AI"}</span>
                      <span>•</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === "user" 
                        ? "bg-[#ffd700] text-slate-950 font-black font-sans rounded-tr-none" 
                        : msg.sender === "system" 
                          ? "bg-slate-950/80 border border-amber-500/25 text-slate-200 font-mono" 
                          : "bg-slate-900 text-[#eedda5] rounded-tl-none border border-amber-500/5 font-sans"
                    }`}>
                      {msg.text}

                      {/* Display matched intent badges if any */}
                      {msg.matchedAction && (
                        <div className="mt-2 pt-1.5 border-t border-slate-950/10 flex flex-wrap gap-1">
                          <span className="px-1.5 py-0.5 bg-slate-950 text-white rounded text-[8px] font-mono font-bold uppercase">
                            INTENT: {msg.matchedAction}
                          </span>
                          {msg.matchedContact && (
                            <span className="px-1.5 py-0.5 bg-slate-950 text-amber-400 rounded text-[8px] font-mono font-bold">
                              TARGET: {msg.matchedContact}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {aiIsThinking && (
                  <div className="flex flex-col mr-auto max-w-[80%] items-start space-y-1">
                    <span className="text-[9px] text-slate-500 font-mono">JSJ AI IS THINKING...</span>
                    <div className="bg-slate-900 border border-amber-500/15 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#ffd700] rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-[#ffd700] rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-[#ffd700] rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input Console Form */}
              <div className="flex gap-2 pt-2 border-t border-amber-500/10">
                <input 
                  type="text"
                  placeholder="Type Hindi/English command (e.g. Imran ko phone lagao)..."
                  value={chatInputText}
                  onChange={(e) => setChatInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && chatInputText.trim()) {
                      processIntent(chatInputText);
                      setChatInputText("");
                    }
                  }}
                  className="flex-1 bg-black text-white text-xs rounded-xl px-4 py-3 outline-none border border-slate-800 focus:border-amber-500"
                />
                <button
                  onClick={() => {
                    if (chatInputText.trim()) {
                      processIntent(chatInputText);
                      setChatInputText("");
                    }
                  }}
                  className="p-3 bg-[#ffd700] hover:bg-yellow-400 text-slate-950 font-black rounded-xl transition cursor-pointer active:scale-95"
                >
                  <SendHorizontal className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        )}

        {/* ==========================================
            TAB 3: IMAGE GENERATOR
            ========================================== */}
        {activeTab === "image-generator" && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-fadeIn text-left">
            
            {/* Left side settings (5/12) */}
            <div className="xl:col-span-5 space-y-4">
              <div className="p-5 bg-black/40 border border-amber-500/10 rounded-2xl space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-2 py-0.5 rounded uppercase font-black">
                    AI GRAPHICS MODULE
                  </span>
                  <h3 className="text-base font-black text-white">AI Image Generator</h3>
                  <p className="text-xs text-slate-400">
                    Produce gorgeous conceptual art or custom system avatars directly via the Gemini API proxy.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-slate-400 block font-bold">IMAGE TOPIC PROMPT</label>
                    <textarea 
                      placeholder="e.g. Futuristic Android AI with glowing golden neural connections..."
                      value={imagePrompt}
                      onChange={(e) => setImagePrompt(e.target.value)}
                      className="w-full bg-black text-white text-xs p-3 rounded-xl border border-slate-800 outline-none focus:border-amber-500 h-20 resize-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-slate-400 block font-bold">VISUAL STYLE FILTER</label>
                    <div className="grid grid-cols-3 gap-1">
                      {["cyberpunk", "anime", "watercolor"].map((style) => (
                        <button
                          key={style}
                          onClick={() => {
                            setImageStyle(style);
                            showToast(`Style set to: ${style.toUpperCase()}`);
                          }}
                          className={`py-1.5 text-[10px] font-mono rounded uppercase font-bold transition cursor-pointer ${
                            imageStyle === style 
                              ? "bg-amber-500 text-slate-950 font-black" 
                              : "bg-slate-900 text-slate-400 hover:text-white"
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleSimulateImageGen}
                    disabled={generatingImage}
                    className="w-full py-3 bg-[#ffd700] hover:bg-yellow-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 uppercase transition active:scale-95 cursor-pointer disabled:opacity-50"
                  >
                    {generatingImage ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-slate-950" /> Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-slate-950" /> Create Wallpaper
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right side gallery grid (7/12) */}
            <div className="xl:col-span-7 bg-black/40 border border-amber-500/10 rounded-2xl p-5 space-y-4">
              <div className="flex justify-between items-center pb-1 border-b border-amber-500/10">
                <span className="text-[10px] font-mono text-amber-400 block font-black uppercase">
                  SAVED AI DESIGNS ({galleryImages.length})
                </span>
                <span className="text-[9px] text-slate-500">Auto-saved to device gallery</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="relative group rounded-xl overflow-hidden h-36 border border-slate-800 shadow-md">
                    <img src={img} alt="AI Art" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-200 flex flex-col justify-end p-3">
                      <span className="text-[10px] text-white font-mono font-bold">JSJ AI Generated #{idx + 1}</span>
                      <a 
                        href={img} 
                        download={`jsj_ai_${idx}.jpg`}
                        target="_blank" 
                        rel="noreferrer"
                        className="text-[9px] text-[#ffd700] underline mt-0.5"
                      >
                        Download Asset
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ==========================================
            TAB 4: AUTOMATION & PC CONNECT (Companion Link)
            ========================================== */}
        {activeTab === "automation-pc" && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-fadeIn text-left">
            
            {/* Companion Link Setup Left (5/12) */}
            <div className="xl:col-span-5 space-y-4">
              <div className="p-5 bg-black/40 border border-amber-500/10 rounded-2xl space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] bg-amber-500/20 text-[#ffd700] px-2 py-0.5 rounded font-mono font-black uppercase">
                    COMPANION INTERCONNECT
                  </span>
                  <h3 className="text-base font-black text-white">PC Connection Mode</h3>
                  <p className="text-xs text-slate-400">
                    Pair your Android device with the JSJ Companion Desktop client. Share state logs, copy triggers, and manage call routines.
                  </p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl space-y-3 border border-slate-900 text-center">
                  <div className="mx-auto w-32 h-32 bg-white p-2 rounded-xl flex items-center justify-center border border-amber-500/35">
                    {/* Simulated QR Code using flex boxes */}
                    <div className="grid grid-cols-4 gap-1 w-full h-full">
                      {[1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1].map((val, idx) => (
                        <div key={idx} className={`w-full h-full rounded-sm ${val === 1 ? 'bg-slate-950':'bg-white'}`} />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">SYNC ACCESS PAIRING CODE</span>
                    <strong className="text-base text-white font-mono tracking-wider">{pcSyncCode}</strong>
                  </div>
                </div>

                <div className="flex gap-2">
                  {pcSyncStatus === "disconnected" ? (
                    <button
                      onClick={() => {
                        setPcSyncStatus("pairing");
                        showToast("Pairing search broadcasted. Open desktop client...");
                        setTimeout(() => {
                          setPcSyncStatus("connected");
                          setPcConnected(true);
                          showToast("🏆 Sync Succeeded: Android device successfully linked with PC!");
                        }, 2000);
                      }}
                      className="w-full py-2.5 bg-[#ffd700] hover:bg-yellow-400 text-slate-950 text-xs font-black rounded-xl transition cursor-pointer"
                    >
                      Connect Companion App
                    </button>
                  ) : pcSyncStatus === "pairing" ? (
                    <button disabled className="w-full py-2.5 bg-slate-800 text-slate-400 text-xs font-bold rounded-xl">
                      Searching Pair...
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setPcSyncStatus("disconnected");
                        setPcConnected(false);
                        showToast("PC Companion connection terminated.");
                      }}
                      className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-black rounded-xl transition cursor-pointer"
                    >
                      Disconnect PC
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Automation workflows right (7/12) */}
            <div className="xl:col-span-7 bg-black/40 border border-amber-500/10 rounded-2xl p-5 space-y-4">
              <div className="space-y-1 pb-1 border-b border-amber-500/10">
                <span className="text-[10px] font-mono text-[#ffd700] block uppercase font-black">
                  ADVANCED ASSISTANT WORKFLOWS
                </span>
                <strong className="text-sm text-white">Multi-language Translation Support</strong>
              </div>

              <div className="space-y-3.5 text-xs">
                
                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-900 space-y-2">
                  <div className="flex justify-between items-center">
                    <strong className="text-white font-mono">Hindi - Hinglish Translation Map</strong>
                    <span className="px-1.5 py-0.5 bg-cyan-500/10 text-cyan-400 rounded text-[9px] font-mono font-bold uppercase">
                      Active Module
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Instantly translates Hindi commands to native Kotlin function invokes. Keeps local phone utilities accessible via natural multilingual queries.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
                    <div className="p-2 bg-black/40 rounded border border-slate-900">
                      <span className="text-slate-500 block">SPOKEN HINDI:</span>
                      <span className="text-[#ffd700]">"Imran ko phone lagao"</span>
                    </div>
                    <div className="p-2 bg-black/40 rounded border border-slate-900">
                      <span className="text-slate-500 block">KOTLIN INTENT RESOLVER:</span>
                      <span className="text-emerald-400">makeDirectCall("9988776655")</span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-900 space-y-2">
                  <div className="flex justify-between items-center">
                    <strong className="text-white font-mono">Accessibility Auto-Paste service</strong>
                    <span className="px-1.5 py-0.5 bg-[#ffd700]/15 text-[#ffd700] rounded text-[9px] font-mono font-bold uppercase">
                      Automation driver
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Uses Android Accessibility Node Info parameters to query input fields in WhatsApp, copy generated text, and click the standard send arrow natively without requiring user root access.
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ==========================================
            TAB 5: PERMISSIONS MANIFEST
            ========================================== */}
        {activeTab === "permissions-manifest" && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="p-5 bg-black/40 border border-amber-500/10 rounded-2xl space-y-2">
              <span className="text-[10px] bg-rose-500/20 text-rose-300 font-mono px-2 py-0.5 rounded uppercase font-black">
                ANDROID SECURITY AUDIT
              </span>
              <h3 className="text-base font-black text-white uppercase">AndroidManifest.xml Security Guard</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Configure direct carrier dialing, device microphone triggers, and address book interceptors. Toggling permissions triggers a simulated native Android runtime consent window.
              </p>
            </div>

            <div className="space-y-3">
              {permissionsList.map((perm) => (
                <div 
                  key={perm.key}
                  className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition hover:border-amber-500/20"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-white text-xs font-mono">{perm.name}</strong>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-black uppercase ${
                        perm.status === "granted" ? "bg-emerald-500/20 text-emerald-400":"bg-rose-500/20 text-rose-400"
                      }`}>
                        {perm.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      {perm.description}
                    </p>

                    <code className="block bg-black p-2 rounded text-[10px] text-amber-300 font-mono overflow-x-auto select-all">
                      {perm.manifestLine}
                    </code>
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    <span className="text-[11px] font-mono text-slate-500">TOGGLE FLAG</span>
                    <button
                      onClick={() => handleTogglePermission(perm.key)}
                      className="focus:outline-none cursor-pointer"
                    >
                      {perm.status === "granted" ? (
                        <ToggleRight className="w-12 h-6 text-[#ffd700] hover:opacity-90" />
                      ) : (
                        <ToggleLeft className="w-12 h-6 text-slate-600 hover:opacity-90" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 6: ANDROID STUDIO CODE HUB
            ========================================== */}
        {activeTab === "android-studio-code" && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="p-5 bg-black/40 border border-amber-500/10 rounded-2xl space-y-2">
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 font-mono px-2 py-0.5 rounded uppercase font-black">
                NATIVE KOTLIN REFERENCE
              </span>
              <h3 className="text-base font-black text-white">Android Studio V108 Project Templates</h3>
              <p className="text-xs text-slate-300">
                Directly copy the native structures below into your Android Studio workspace to activate voice triggers, cellular intents, and hardware camera calls.
              </p>
            </div>

            {/* Android Manifest Template Card */}
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex justify-between items-center pb-1 border-b border-slate-800">
                <span className="text-xs text-white font-mono font-black">AndroidManifest.xml</span>
                <button 
                  onClick={() => copyCode(codeAndroidManifest, "AndroidManifest.xml")}
                  className="px-2.5 py-1 bg-amber-500/10 hover:bg-amber-500/30 text-[#ffd700] text-[10px] font-bold rounded flex items-center gap-1 cursor-pointer transition"
                >
                  <Copy className="w-3 h-3" /> Copy XML
                </button>
              </div>
              <pre className="p-3 bg-black rounded-xl text-[10px] font-mono text-amber-100 overflow-x-auto max-h-[220px] select-all leading-relaxed">
                {codeAndroidManifest}
              </pre>
            </div>

            {/* MainActivity Kotlin Card */}
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex justify-between items-center pb-1 border-b border-slate-800">
                <span className="text-xs text-white font-mono font-black">MainActivity.kt (Kotlin Speech & Intents)</span>
                <button 
                  onClick={() => copyCode(codeMainActivity, "MainActivity.kt")}
                  className="px-2.5 py-1 bg-amber-500/10 hover:bg-amber-500/30 text-[#ffd700] text-[10px] font-bold rounded flex items-center gap-1 cursor-pointer transition"
                >
                  <Copy className="w-3 h-3" /> Copy Kotlin
                </button>
              </div>
              <pre className="p-3 bg-black rounded-xl text-[10px] font-mono text-[#eedda5] overflow-x-auto max-h-[300px] select-all leading-relaxed">
                {codeMainActivity}
              </pre>
            </div>

            {/* UI activity_main XML Layout Card */}
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex justify-between items-center pb-1 border-b border-slate-800">
                <span className="text-xs text-white font-mono font-black">activity_main.xml (Material3 UI)</span>
                <button 
                  onClick={() => copyCode(codeActivityMainXml, "activity_main.xml")}
                  className="px-2.5 py-1 bg-amber-500/10 hover:bg-amber-500/30 text-[#ffd700] text-[10px] font-bold rounded flex items-center gap-1 cursor-pointer transition"
                >
                  <Copy className="w-3 h-3" /> Copy Layout
                </button>
              </div>
              <pre className="p-3 bg-black rounded-xl text-[10px] font-mono text-amber-100 overflow-x-auto max-h-[220px] select-all leading-relaxed">
                {codeActivityMainXml}
              </pre>
            </div>

            {/* build.gradle dependencies Card */}
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex justify-between items-center pb-1 border-b border-slate-800">
                <span className="text-xs text-white font-mono font-black">build.gradle (Kotlin DSL & CameraX Dependencies)</span>
                <button 
                  onClick={() => copyCode(codeBuildGradle, "build.gradle")}
                  className="px-2.5 py-1 bg-amber-500/10 hover:bg-amber-500/30 text-[#ffd700] text-[10px] font-bold rounded flex items-center gap-1 cursor-pointer transition"
                >
                  <Copy className="w-3 h-3" /> Copy Gradle
                </button>
              </div>
              <pre className="p-3 bg-black rounded-xl text-[10px] font-mono text-cyan-100 overflow-x-auto max-h-[220px] select-all leading-relaxed">
                {codeBuildGradle}
              </pre>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
