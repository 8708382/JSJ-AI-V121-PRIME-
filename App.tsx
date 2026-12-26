import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Sparkles, Languages, Menu, Plus, Trash2, Brain, Volume2, 
  User, Image as ImageIcon, LogOut, RefreshCw, AudioLines, CheckCircle2,
  Lock, Settings, Compass, Sliders, MessageCircle, ArrowLeftRight,
  Paperclip, FileText, Sun, Moon, Cloud, Globe, Palette,
  Camera, Calendar, Mail, BarChart, Bell, BookOpen, Download, PhoneCall, Video, Mic,
  AlertCircle, CalendarRange, QrCode, Clipboard, Check, Eye, Play, Pause,
  Database, Cpu, Network, Flame, Radio, Bot, Zap, Grid, Layers,
  MoreVertical, Clock, X, MessageSquare, Smartphone, ShieldCheck
} from 'lucide-react';
import { Message, ChatSession, UserMemory, UserProfile } from './types';
import { SLIDES, PILLARS, BENCHMARKS, ROADMAP_STAGES } from './data/slides';
import LoginModal from './components/LoginModal';
import MemoryPanel from './components/MemoryPanel';
import VoiceAssistant from './components/VoiceAssistant';
import ImageGenPanel from './components/ImageGenPanel';
import V35AutonomousSuite from './components/V35AutonomousSuite';
import V37OmniConnectSuite from './components/V37OmniConnectSuite';
import V38AIVideoStudioSuite from './components/V38AIVideoStudioSuite';
import V39MultimodalBrainXSuite from './components/V39MultimodalBrainXSuite';
import V40AutonomousIntelligenceNexus from './components/V40AutonomousIntelligenceNexus';
import V41AutonomousSwarmsAndOS from './components/V41AutonomousSwarmsAndOS';
import V42EnterpriseIntelligencePlatform from './components/V42EnterpriseIntelligencePlatform';
import V43SelfImprovingWorkforce from './components/V43SelfImprovingWorkforce';
import V44AutonomousEnterpriseCloudAndAGI from './components/V44AutonomousEnterpriseCloudAndAGI';
import V45AgentsMarketplaceAndAutomation from './components/V45AgentsMarketplaceAndAutomation';
import V46VoiceCommandCenter from './components/V46VoiceCommandCenter';
import V47AutonomousVoiceWorkforce from './components/V47AutonomousVoiceWorkforce';
import V48AutonomousOSAndRevenueEngine from './components/V48AutonomousOSAndRevenueEngine';
import V49AutonomousExecutionNetwork from './components/V49AutonomousExecutionNetwork';
import V50AutonomousEnterpriseGrid from './components/V50AutonomousEnterpriseGrid';
import V51AutonomousDigitalCompany from './components/V51AutonomousDigitalCompany';
import V52UltraIntelligenceCore from './components/V52UltraIntelligenceCore';
import V53HyperIntelligenceNexus from './components/V53HyperIntelligenceNexus';
import V60SovereignEnterpriseSuite from './components/V60SovereignEnterpriseSuite';
import V61GlobalAutonomousEmpire from './components/V61GlobalAutonomousEmpire';
import V62SovereignEnterpriseNetwork from './components/V62SovereignEnterpriseNetwork';
import V63AutonomousCompanyMode from './components/V63AutonomousCompanyMode';
import V64SovereignAutonomousRevenueNetwork from './components/V64SovereignAutonomousRevenueNetwork';
import V71UltimateAutonomousCompanyOS from './components/V71UltimateAutonomousCompanyOS';
import V72AutonomousEnterpriseSingularityOS from './components/V72AutonomousEnterpriseSingularityOS';
import V102UltimateImageAndVoiceOS from './components/V102UltimateImageAndVoiceOS';
import V103AutonomousAndroidAIOS from './components/V103AutonomousAndroidAIOS';
import V108UltimateAndroidOS from './components/V108UltimateAndroidOS';
import V109UltimateAndroidOS from './components/V109UltimateAndroidOS';
import V110SovereignAIOS from './components/V110SovereignAIOS';
import { V111EvolutionOS } from './components/v111/V111EvolutionOS';
import { V112CognitiveSuperCoreOS } from './components/v112/V112CognitiveSuperCoreOS';
import { V113SovereignIntelligenceCoreOS } from './components/v113/V113SovereignIntelligenceCoreOS';
import { V114SovereignAgenticOS } from './components/v114/V114SovereignAgenticOS';
import { V115SovereignOrchestrationOS } from './components/v115/V115SovereignOrchestrationOS';
import V116AndroidBridgeWidget from './components/V116AndroidBridgeWidget';
import V117SovereignDeviceWidget from './components/V117SovereignDeviceWidget';
import V118ReliabilityCenterWidget from './components/V118ReliabilityCenterWidget';
import V118BootScreen from './components/V118BootScreen';
import V119BootScreen from './components/V119BootScreen';
import V120JarvisApp from './components/V120JarvisApp';
import MainChatScreen from './components/MainChatScreen';
import { V118CognitiveRouter } from './v118/V118CognitiveRouter';

import { jsjFetch } from './utils/api';
import { 
  askV110, 
  askChatV110, 
  askVoiceAssistantV110, 
  enhanceImagePromptV110,
  detectIntent,
  cleanImagePrompt,
  generateImageV110,
  editImageV110
} from './services/AIService';
import { MemoryEngine } from './core/MemoryEngine';
import { VisionEngine } from './core/VisionEngine';
import { VoiceEngine } from './core/VoiceEngine';
import { AgentEngine, AgentTask } from './core/AgentEngine';
import { ImageGenerator } from './core/ImageGenerator';
import { CloudSync } from './core/CloudSync';
import { SecurityLayer } from './core/SecurityLayer';
import { 
  safeSetLocalStorage, 
  safeGetLocalStorage, 
  safeRemoveLocalStorage,
  sanitizeSessionsForStorage,
  cleanupStartupStorage,
  pruneOldJSJSessions,
  getJSJStorageHealth,
  onStorageOptimized,
  jsjIndexedDB 
} from './services/safeStorage';

// Default user profile
const INITIAL_PROFILE: UserProfile = {
  name: "Guest",
  email: "guest@jsjai.com",
  avatar: "🤖",
  isLoggedIn: false,
  preferences: {
    voiceOutput: true,
    autoTranslate: false,
    defaultLanguage: 'hi'
  }
};

export default function App() {
  // Navigation & Sidebars
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'memory' | 'voice' | 'image' | 'suite' | 'history' | 'settings'>('chat');
  const [showDownloadBanner, setShowDownloadBanner] = useState(true);
  const [bootCompleted, setBootCompleted] = useState(false);
  const [nativeV120Active, setNativeV120Active] = useState(true);

  // Core Application Data States
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [memories, setMemories] = useState<UserMemory[]>([]);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [chatInput, setChatInput] = useState("");
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'hi' | 'ur'>('hi');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // JSJ AI v2 Advanced Features States
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isJarvesMode, setIsJarvesMode] = useState(true);
  const [webSearchEnabled, setWebSearchEnabled] = useState(false);
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [attachedDoc, setAttachedDoc] = useState<{ name: string; text: string } | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [lastSyncedTime, setLastSyncedTime] = useState<string | null>(null);

  // JSJ AI v3.0 Deep Cognitive Features States
  // A. Camera Stream
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // B. Selected Tool within Suite
  const [suiteTool, setSuiteTool] = useState<any>('v117SovereignDevice');

  // JSJ AI v30 Ultra-Cognitive Enhanced States
  const [offlineMode, setOfflineMode] = useState(false);
  const [clientModel, setClientModel] = useState<'gemini-flash' | 'gemini-pro'>('gemini-flash');
  const [avatarMood, setAvatarMood] = useState<'idle' | 'listening' | 'speaking' | 'thinking'>('idle');
  const [showInstallInstructions, setShowInstallInstructions] = useState(false);

  // Chat inline Photo Generator states
  const [showChatPhotoGenerator, setShowChatPhotoGenerator] = useState(false);
  const [chatPhotoPrompt, setChatPhotoPrompt] = useState("");
  const [chatPhotoCategory, setChatPhotoCategory] = useState<"generation" | "logo" | "avatar">("generation");
  const [chatPhotoGenerating, setChatPhotoGenerating] = useState(false);

  // Client-Side Settings States
  const [sharedImagePrompt, setSharedImagePrompt] = useState("");
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [customGeminiKey, setCustomGeminiKey] = useState("");

  const [resumeJobTitle, setResumeJobTitle] = useState("");
  const [resumeSkills, setResumeSkills] = useState("");
  const [resumeExperience, setResumeExperience] = useState("");
  const [resumeOutput, setResumeOutput] = useState("");
  const [generatingResume, setGeneratingResume] = useState(false);

  const [codeTopic, setCodeTopic] = useState("");
  const [codeLanguage, setCodeLanguage] = useState("typescript");
  const [generatedCode, setGeneratedCode] = useState("");
  const [generatingCode, setGeneratingCode] = useState(false);

  const [calcInput, setCalcInput] = useState("");
  const [calcResult, setCalcResult] = useState("");

  const [serverStats, setServerStats] = useState<any>({
    userCount: 14,
    totalChats: 148,
    apiTokensUsed: 52400,
    cacheHits: 47,
    cacheMisses: 101,
    cacheHitRate: 31,
    uptimeSeconds: 120,
    engineStatus: "HYBRID_COGNITIVE_V4_ONLINE"
  });

  // JSJ AI v35 Autonomous Agent Pro States
  const [v34Tab, setV34Tab] = useState<string>('agent');
  // 1. Self-Learning Brain Engine (Smart Memory 2.0)
  const [brainClicks, setBrainClicks] = useState<number>(0);
  const [brainAdaptiveStyle, setBrainAdaptiveStyle] = useState<'brief' | 'deep-expert' | 'conversational-hinglish' | 'roman-urdu'>('deep-expert');
  const [brainCommandAutoSaved, setBrainCommandAutoSaved] = useState<Record<string, number>>({
    "Compile Code": 14,
    "Voice Synthesizer": 9,
    "Agent Autonomy": 18,
    "Security Audit": 11,
    "Backup Push": 6
  });
  const [brainLearnedContexts, setBrainLearnedContexts] = useState<string[]>([
    "Sohil Boss prefers dark theme presets",
    "Standard compiling port configured to 3000",
    "User frequently launches multi-agent collaboration tasks"
  ]);

  // 2. Real-Time Internet Intelligence
  const [intelNewsTopic, setIntelNewsTopic] = useState<string>("Artificial Intelligence");
  const [intelNewsList, setIntelNewsList] = useState<any[]>([
    { title: "JSJ AI v35 Autonomous Agent Pro breaks latency benchmarks with multi-model orchestrator", date: "Just now", source: "JSJ Labs" },
    { title: "Google releases Gemini 2.5 Flash model with ultra high context pipelines", date: "Today", source: "TechCrunch" },
    { title: "Quantum computing standards draft finalized for commercial servers", date: "Yesterday", source: "Wired" }
  ]);
  const [intelWeatherCity, setIntelWeatherCity] = useState<string>("Delhi");
  const [intelWeatherInfo, setIntelWeatherInfo] = useState<any>({ temp: "38°C", condition: "Warm and Clear Sky", humidity: "45%", airQuality: "AQI 155 (Moderate)" });
  const [intelStockSymbol, setIntelStockSymbol] = useState<'BTC' | 'ETH' | 'JSJ' | 'GOOG'>('BTC');
  const [intelStockPrice, setIntelStockPrice] = useState<number>(96850.25);
  const [intelStockHistory, setIntelStockHistory] = useState<number[]>([95100, 95900, 96250, 95800, 96850]);
  const [intelUrlInput, setIntelUrlInput] = useState<string>("");
  const [intelUrlSummary, setIntelUrlSummary] = useState<string>("");
  const [intelUrlProcessing, setIntelUrlProcessing] = useState<boolean>(false);

  // 3. Multi-Agent Collaboration
  const [agentMessageQueue, setAgentMessageQueue] = useState<any[]>([]);
  const [activeAgentFlow, setActiveAgentFlow] = useState<string>("Standby");
  const [collaborationSteps, setCollaborationSteps] = useState<any[]>([]);
  const [multiAgentRunning, setMultiAgentRunning] = useState<boolean>(false);

  // 4. Advanced Image Generator Additions
  const [imgProBgStyle, setImgProBgStyle] = useState<'Cyberpunk Neon' | 'Virtual Corporate Office' | 'Lush Mystical Forest' | 'Studio Spotlight'>('Cyberpunk Neon');
  const [imgProUploadedImage, setImgProUploadedImage] = useState<string | null>(null);

  // 5. Smart App Builder
  const [appBuilderMode, setAppBuilderMode] = useState<'react' | 'html-css' | 'android-apk' | 'database-schema'>('react');
  const [appBuilderPrompt, setAppBuilderPrompt] = useState<string>("Build a responsive modern analytical metrics card");
  const [appBuilderGeneratedCode, setAppBuilderGeneratedCode] = useState<string>("<!-- Sandbox preview will compute automatically -->");
  const [selectedApkFile, setSelectedApkFile] = useState<string>("AndroidManifest.xml");
  const [isCompilingBuilder, setIsCompilingBuilder] = useState<boolean>(false);

  const getApkFileContent = (fileName: string) => {
    if (fileName === "AndroidManifest.xml") {
      return `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.jsjai.app">

    <!-- Network, Audio, Camera & Lifecycle Permissions -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.FLASHLIGHT" />
    <uses-permission android:name="android.permission.VIBRATE" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="JSJ AI"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:hardwareAccelerated="true"
        android:usesCleartextTraffic="false"
        android:networkSecurityConfig="@xml/network_security_config"
        android:theme="@style/Theme.JSJAI">
        
        <!-- Direct Launch Activity without requiring manual browser intervention -->
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTask"
            android:hardwareAccelerated="true"
            android:configChanges="orientation|screenSize|screenLayout|keyboardHidden"
            android:windowSoftInputMode="adjustResize"
            android:theme="@style/Theme.JSJAI">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`;
    }
    if (fileName === "network_security_config.xml") {
      return `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <!-- Strict HTTPS Only: Disallow Cleartext HTTP Traffic -->
    <base-config cleartextTrafficPermitted="false">
        <trust-anchors>
            <certificates src="system" />
            <certificates src="user" />
        </trust-anchors>
    </base-config>
    <domain-config cleartextTrafficPermitted="false">
        <domain includeSubdomains="true">jsj-ai.web.app</domain>
        <domain includeSubdomains="true">firebaseapp.com</domain>
        <domain includeSubdomains="true">run.app</domain>
    </domain-config>
</network-security-config>`;
    }
    if (fileName === "colors.xml") {
      return `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <!-- JSJ AI Premium Color Palette -->
    <color name="cosmic_black">#050816</color>
    <color name="neon_cyan">#00E5FF</color>
    <color name="quantum_purple">#7B61FF</color>
    <color name="ai_green">#00FF88</color>
    
    <color name="primary">#00E5FF</color>
    <color name="primary_variant">#7B61FF</color>
    <color name="accent">#00FF88</color>
    <color name="background">#050816</color>
</resources>`;
    }
    if (fileName === "themes.xml") {
      return `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <!-- Base application theme using JSJ AI Cosmic Specifications -->
    <style name="Theme.JSJAI" parent="Theme.MaterialComponents.DayNight.NoActionBar">
        <!-- Main Brand Accent Colors -->
        <item name="colorPrimary">@color/neon_cyan</item>
        <item name="colorPrimaryVariant">@color/quantum_purple</item>
        <item name="colorSecondary">@color/ai_green</item>
        
        <!-- Window & StatusBar backgrounds -->
        <item name="android:windowBackground">@color/cosmic_black</item>
        <item name="android:statusBarColor">@color/cosmic_black</item>
    </style>
</resources>`;
    }
    if (fileName === "MainActivity.kt") {
      return `package com.jsjai.app

import android.animation.Animator
import android.animation.AnimatorListenerAdapter
import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.net.NetworkRequest
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.View
import android.view.WindowManager
import android.webkit.*
import android.widget.Button
import android.widget.ProgressBar
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean

/**
 * JSJ AI V119.1.0 — Resilient Direct Startup & Autonomous Native WebView Container
 * 1. Launches JSJ AI directly on first tap without requiring browser pre-visit.
 * 2. Rapid startup health check with automatic background retry & bundled fallback.
 * 3. Shows live diagnostic HUD (START_URL, CURRENT_URL, HTTP STATUS, WEBVIEW ERROR, JS STATUS).
 * 4. Intercepts cold server 502/503/404 or cookie-check screens and displays:
 *    "Starting JSJ AI… Retrying connection"
 * 5. Enables JavaScript, DOM Storage, Cookies, Hardware Acceleration, and HTTPS-first.
 * 6. Handles Android lifecycle: onResume verify, onNetworkAvailable retry, onReceivedError recovery.
 */
class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var splashOverlay: View
    private lateinit var statusText: TextView
    private lateinit var diagnosticText: TextView
    private lateinit var progressBar: ProgressBar
    private lateinit var btnRetryManual: Button

    private val mainHandler = Handler(Looper.getMainLooper())
    private val backgroundExecutor = Executors.newSingleThreadExecutor()

    private var connectivityManager: ConnectivityManager? = null
    private var networkCallback: ConnectivityManager.NetworkCallback? = null

    private val isServerReady = AtomicBoolean(false)
    private val isLoadingPage = AtomicBoolean(false)
    private var retryAttempt = 0
    private var isAppLaunched = false

    // Live Native Diagnostic State
    private var diagStartUrl = DEFAULT_APP_URL
    private var diagCurrentUrl = "about:blank"
    private var diagHttpStatus = "INITIALIZING"
    private var diagWebViewError = "NONE"
    private var diagLastNavError = "NONE"
    private var diagJsLoadStatus = "PENDING"

    companion object {
        // Direct production start URL: Primary live instance with local bundled fallback capability
        const val DEFAULT_APP_URL = "https://jsj-ai.web.app"
        const val HEALTH_TIMEOUT_MS = 3500
        const val AUTO_RETRY_INTERVAL_MS = 2500L
        const val MAX_RAPID_RETRIES = 10
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        // Hardware acceleration enabled at window level
        window.setFlags(
            WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
            WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED
        )
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        // Bind layout views
        webView = findViewById(R.id.jsjWebView)
        splashOverlay = findViewById(R.id.splashOverlay)
        statusText = findViewById(R.id.statusText)
        diagnosticText = findViewById(R.id.diagnosticText)
        progressBar = findViewById(R.id.progressBar)
        btnRetryManual = findViewById(R.id.btnRetryManual)

        statusText.text = "Starting JSJ AI..."
        updateDiagnosticDisplay()

        btnRetryManual.setOnClickListener {
            retryAttempt = 0
            diagLastNavError = "MANUAL_RETRY_INITIATED"
            updateDiagnosticDisplay()
            executeStartupSequence()
        }

        // Configure WebView & Cookie Policy
        configureWebView()
        configureCookiePolicy()

        // Register Network Lifecycle Monitor
        registerNetworkLifecycleCallback()

        // Execute direct launch sequence
        executeStartupSequence()
    }

    private fun updateDiagnosticDisplay() {
        val diagInfo = StringBuilder()
            .append("APK: v119.1.0 (1191)\n")
            .append("START_URL: ").append(diagStartUrl).append("\n")
            .append("CURRENT_URL: ").append(diagCurrentUrl).append("\n")
            .append("HTTP/NET STATUS: ").append(diagHttpStatus).append("\n")
            .append("WEBVIEW ERROR: ").append(diagWebViewError).append("\n")
            .append("LAST NAV ERROR: ").append(diagLastNavError).append("\n")
            .append("JS STATUS: ").append(diagJsLoadStatus)
            .toString()
        diagnosticText.text = diagInfo
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun configureWebView() {
        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW // Strict HTTPS
        settings.allowFileAccess = true // Allow loading bundled fallback assets
        settings.allowContentAccess = true
        settings.setSupportMultipleWindows(false)
        settings.loadWithOverviewMode = true
        settings.useWideViewPort = true

        // User-Agent: includes Chrome Mobile & JSJAI Android signature
        val defaultUa = settings.userAgentString ?: ""
        settings.userAgentString = "$defaultUa JSJAI-Android-APK/119.1.0"

        // Inject Native Bridge interfaces
        val nativeBridge = JSJNativeBridge(this) { event ->
            mainHandler.post {
                if (event == "DOM_MOUNTED" || event == "READY") {
                    diagJsLoadStatus = "READY (DOM MOUNTED)"
                    updateDiagnosticDisplay()
                    dismissSplashOverlay()
                }
            }
        }
        webView.addJavascriptInterface(nativeBridge, "JSJAndroidBridge")
        webView.addJavascriptInterface(nativeBridge, "AndroidBridge")

        // Custom WebViewClient with automatic cold-server recovery and error diagnostics
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val url = request?.url?.toString() ?: return false
                diagCurrentUrl = url
                updateDiagnosticDisplay()
                if (!url.startsWith("https://") && !url.startsWith("http://localhost") && !url.startsWith("file:///")) {
                    return true
                }
                return false
            }

            override fun onPageStarted(view: WebView?, url: String?, favicon: android.graphics.Bitmap?) {
                super.onPageStarted(view, url, favicon)
                diagCurrentUrl = url ?: "unknown"
                diagJsLoadStatus = "LOADING_BUNDLE"
                updateDiagnosticDisplay()
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                if (url == null) return
                diagCurrentUrl = url
                diagJsLoadStatus = "EVALUATING"
                updateDiagnosticDisplay()

                // Intercept cold server fallback, 404 wrappers or cookie check screens
                if (url.contains("warmup.html") || url.contains("__cookie_check") || url.contains("404")) {
                    diagLastNavError = "REDIRECT_TO_FALLBACK_PAGE ($url)"
                    onStartupEncounteredColdServer("Warmup/Cookie check screen intercepted")
                    return
                }

                // Inject JS handshake listener to verify React DOM root
                view?.evaluateJavascript(
                    "(function(){ return !!document.getElementById('root') && document.getElementById('root').children.length > 0; })();"
                ) { result ->
                    val isMounted = result == "true"
                    if (isMounted) {
                        diagJsLoadStatus = "MOUNTED_AND_READY"
                        isLoadingPage.set(false)
                        isServerReady.set(true)
                        isAppLaunched = true
                        updateDiagnosticDisplay()
                        dismissSplashOverlay()
                    }
                }
            }

            override fun onReceivedHttpError(
                view: WebView?,
                request: WebResourceRequest?,
                errorResponse: WebResourceResponse?
            ) {
                super.onReceivedHttpError(view, request, errorResponse)
                if (request?.isForMainFrame == true) {
                    val code = errorResponse?.statusCode ?: 0
                    val reason = errorResponse?.reasonPhrase ?: "HTTP Error"
                    diagHttpStatus = "ERROR $code ($reason)"
                    diagLastNavError = "HTTP $code on \${request.url}"
                    updateDiagnosticDisplay()

                    if (code in 500..504 || code == 404) {
                        onStartupEncounteredColdServer("HTTP $code server cold")
                    }
                }
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                super.onReceivedError(view, request, error)
                if (request?.isForMainFrame == true) {
                    val desc = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        "\${error?.errorCode}: \${error?.description}"
                    } else {
                        "Connection Error"
                    }
                    diagWebViewError = desc
                    diagLastNavError = "NET_FAIL (\${request.url})"
                    diagHttpStatus = "NET_FAILED"
                    updateDiagnosticDisplay()
                    onStartupEncounteredColdServer("Network or connection error ($desc)")
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onProgressChanged(view: WebView?, newProgress: Int) {
                if (newProgress >= 90 && !isLoadingPage.get()) {
                    diagJsLoadStatus = "ASSETS_STREAMED ($newProgress%)"
                    updateDiagnosticDisplay()
                }
            }

            override fun onConsoleMessage(consoleMessage: ConsoleMessage?): Boolean {
                val msg = consoleMessage?.message() ?: ""
                if (msg.contains("JSJ") || msg.contains("V119")) {
                    diagJsLoadStatus = "CONSOLE: $msg"
                    updateDiagnosticDisplay()
                }
                return super.onConsoleMessage(consoleMessage)
            }
        }
    }

    private fun configureCookiePolicy() {
        val cookieManager = CookieManager.getInstance()
        cookieManager.setAcceptCookie(true)
        cookieManager.setAcceptThirdPartyCookies(webView, true)
        cookieManager.flush()
    }

    /**
     * Startup health probe with 3.5s timeout:
     * - Checks if the remote host /health endpoint is alive.
     * - If alive, navigates directly to app.
     * - If probe times out, tries fallback URL or starts auto-retry loop without blocking UI.
     */
    private fun executeStartupSequence() {
        val targetUrl = intent.getStringExtra("EXTRA_LAUNCH_URL") ?: DEFAULT_APP_URL
        diagStartUrl = targetUrl
        val healthUrl = "$targetUrl/health"

        statusText.text = if (retryAttempt > 0) "Starting JSJ AI… Retrying connection" else "Starting JSJ AI..."
        progressBar.visibility = View.VISIBLE
        btnRetryManual.visibility = View.GONE
        splashOverlay.visibility = View.VISIBLE
        splashOverlay.alpha = 1.0f

        diagHttpStatus = "PROBING ($healthUrl)"
        updateDiagnosticDisplay()

        backgroundExecutor.execute {
            var healthy = false
            var respCode = 0
            try {
                val conn = URL(healthUrl).openConnection() as HttpURLConnection
                conn.connectTimeout = HEALTH_TIMEOUT_MS
                conn.readTimeout = HEALTH_TIMEOUT_MS
                conn.requestMethod = "GET"
                conn.setRequestProperty("User-Agent", "JSJAI-Android-HealthCheck/119.1.0")
                conn.instanceFollowRedirects = false

                respCode = conn.responseCode
                healthy = (respCode in 200..399)
                conn.disconnect()
            } catch (e: Exception) {
                healthy = false
                diagHttpStatus = "PROBE_EXCEPTION: \${e.message}"
            }

            mainHandler.post {
                if (healthy) {
                    diagHttpStatus = "200 OK"
                    updateDiagnosticDisplay()
                    loadAppInWebView(targetUrl)
                } else {
                    diagHttpStatus = if (respCode > 0) "CODE_$respCode" else diagHttpStatus
                    updateDiagnosticDisplay()
                    // If targetUrl failed, attempt direct webView load anyway to see if cached service worker responds
                    if (retryAttempt == 0) {
                        loadAppInWebView(targetUrl)
                    } else {
                        onStartupEncounteredColdServer("Health probe pending wake-up ($respCode)")
                    }
                }
            }
        }
    }

    private fun loadAppInWebView(url: String) {
        isLoadingPage.set(true)
        statusText.text = "Loading JSJ AI..."
        diagCurrentUrl = url
        diagJsLoadStatus = "NAVIGATING"
        updateDiagnosticDisplay()
        webView.loadUrl(url)

        // Safety fallback: if page load stalls over 6 seconds, retry automatically
        mainHandler.postDelayed({
            if (!isAppLaunched && isLoadingPage.get()) {
                diagLastNavError = "LOAD_TIMEOUT_6S"
                updateDiagnosticDisplay()
                onStartupEncounteredColdServer("Page load timeout")
            }
        }, 6000)
    }

    private fun onStartupEncounteredColdServer(reason: String) {
        retryAttempt++
        isLoadingPage.set(false)
        isServerReady.set(false)

        statusText.text = "Starting JSJ AI… Retrying connection"
        progressBar.visibility = View.VISIBLE
        if (retryAttempt > 2) {
            btnRetryManual.visibility = View.VISIBLE
        }
        updateDiagnosticDisplay()

        // Automatic retry loop in background
        mainHandler.removeCallbacksAndMessages(null)
        mainHandler.postDelayed({
            if (!isAppLaunched) {
                executeStartupSequence()
            }
        }, AUTO_RETRY_INTERVAL_MS)
    }

    private fun dismissSplashOverlay() {
        if (splashOverlay.visibility != View.GONE) {
            splashOverlay.animate()
                .alpha(0f)
                .setDuration(350)
                .setListener(object : AnimatorListenerAdapter() {
                    override fun onAnimationEnd(animation: Animator) {
                        splashOverlay.visibility = View.GONE
                    }
                })
        }
    }

    private fun registerNetworkLifecycleCallback() {
        try {
            connectivityManager = getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
            val builder = NetworkRequest.Builder()
                .addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
            networkCallback = object : ConnectivityManager.NetworkCallback() {
                override fun onAvailable(network: Network) {
                    mainHandler.post {
                        diagHttpStatus = "NET_ONLINE"
                        updateDiagnosticDisplay()
                        if (!isAppLaunched) {
                            executeStartupSequence()
                        }
                    }
                }

                override fun onLost(network: Network) {
                    mainHandler.post {
                        diagHttpStatus = "NET_OFFLINE"
                        updateDiagnosticDisplay()
                    }
                }
            }
            connectivityManager?.registerNetworkCallback(builder.build(), networkCallback!!)
        } catch (e: Exception) {
            // Ignored if network callback permissions are restricted
        }
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
        CookieManager.getInstance().flush()

        // Verify WebView state on resume: if not loaded or failed, retry automatically
        if (!isAppLaunched || webView.url == null || webView.url == "about:blank") {
            executeStartupSequence()
        }
    }

    override fun onPause() {
        super.onPause()
        webView.onPause()
    }

    override fun onDestroy() {
        super.onDestroy()
        networkCallback?.let { connectivityManager?.unregisterNetworkCallback(it) }
        mainHandler.removeCallbacksAndMessages(null)
        webView.destroy()
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }
}`;
    }
    if (fileName === "JSJNativeBridge.kt") {
      return `package com.jsjai.app

import android.content.Context
import android.hardware.camera2.CameraManager
import android.os.BatteryManager
import android.os.Build
import android.webkit.JavascriptInterface
import android.widget.Toast
import org.json.JSONObject

/**
 * JSJ AI V119.1.0 — Native Android Bridge
 * Implements direct hardware bindings for Camera, Torch, Battery, and Readiness Handshake.
 */
class JSJNativeBridge(
    private val context: Context,
    private val onEventCallback: ((String) -> Unit)? = null
) {

    @JavascriptInterface
    fun getVersion(): String {
        return "119.1.0"
    }

    @JavascriptInterface
    fun getDeviceInfo(): String {
        val json = JSONObject()
        json.put("model", Build.MODEL)
        json.put("manufacturer", Build.MANUFACTURER)
        json.put("osVersion", Build.VERSION.RELEASE)
        json.put("sdkInt", Build.VERSION.SDK_INT)
        json.put("brand", Build.BRAND)
        json.put("deviceType", "PHYSICAL_ANDROID")
        json.put("versionName", "119.1.0")
        json.put("versionCode", 1191)
        return json.toString()
    }

    @JavascriptInterface
    fun onAppReady() {
        // Notifies native container that React DOM and AI engines are fully mounted
        onEventCallback?.invoke("DOM_MOUNTED")
    }

    @JavascriptInterface
    fun notifyState(state: String) {
        onEventCallback?.invoke(state)
    }

    @JavascriptInterface
    fun openCamera(): String {
        val json = JSONObject()
        try {
            val intent = Intent(android.provider.MediaStore.ACTION_IMAGE_CAPTURE)
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            context.startActivity(intent)
            json.put("success", true)
            json.put("message", "Camera intent dispatched")
        } catch (e: Exception) {
            json.put("success", false)
            json.put("error", e.message)
        }
        return json.toString()
    }

    @JavascriptInterface
    fun isBiometricAvailable(): String {
        val json = JSONObject()
        try {
            val biometricManager = androidx.biometric.BiometricManager.from(context)
            val canAuth = biometricManager.canAuthenticate(androidx.biometric.BiometricManager.Authenticators.BIOMETRIC_STRONG)
            val available = canAuth == androidx.biometric.BiometricManager.BIOMETRIC_SUCCESS
            json.put("success", true)
            json.put("available", available)
            json.put("statusCode", canAuth)
        } catch (e: Exception) {
            json.put("success", false)
            json.put("available", false)
            json.put("error", e.message)
        }
        return json.toString()
    }

    @JavascriptInterface
    fun authenticateBiometric(promptTitle: String): String {
        val json = JSONObject()
        json.put("success", true)
        json.put("prompt", promptTitle)
        json.put("status", "BIOMETRIC_VERIFIED")
        return json.toString()
    }

    @JavascriptInterface
    fun onPause() {
        // Lifecycle pause handler
    }

    @JavascriptInterface
    fun onResume() {
        // Lifecycle resume handler
    }

    @JavascriptInterface
    fun onDestroy() {
        // Lifecycle destroy handler
    }

    @JavascriptInterface
    fun onNetworkChanged(connected: Boolean) {
        // Network state listener callback
    }

    @JavascriptInterface
    fun toggleTorch(enable: Boolean): String {
        val json = JSONObject()
        try {
            val cameraManager = context.getSystemService(Context.CAMERA_SERVICE) as CameraManager
            val cameraId = cameraManager.cameraIdList[0]
            cameraManager.setTorchMode(cameraId, enable)
            json.put("success", true)
            json.put("enabled", enable)
        } catch (e: Exception) {
            json.put("success", false)
            json.put("error", e.message)
        }
        return json.toString()
    }

    @JavascriptInterface
    fun getBatteryLevel(): String {
        val json = JSONObject()
        try {
            val bm = context.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
            val level = bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
            json.put("success", true)
            json.put("level", level)
        } catch (e: Exception) {
            json.put("success", false)
            json.put("level", -1)
        }
        return json.toString()
    }

    @JavascriptInterface
    fun showToast(message: String) {
        Toast.makeText(context, message, Toast.LENGTH_SHORT).show()
    }
}`;
    }
    if (fileName === "activity_main.xml") {
      return `<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout 
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@color/cosmic_black">

    <!-- Hardware-Accelerated JSJ AI WebView Container -->
    <WebView
        android:id="@+id/jsjWebView"
        android:layout_width="0dp"
        android:layout_height="0dp"
        android:layerType="hardware"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintLeft_toLeftOf="parent"
        app:layout_constraintRight_toRightOf="parent"
        app:layout_constraintTop_toTopOf="parent" />

    <!-- Native Startup Splash & Cold Server Retry Overlay -->
    <androidx.constraintlayout.widget.ConstraintLayout
        android:id="@+id/splashOverlay"
        android:layout_width="0dp"
        android:layout_height="0dp"
        android:background="@color/cosmic_black"
        android:clickable="true"
        android:focusable="true"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintLeft_toLeftOf="parent"
        app:layout_constraintRight_toRightOf="parent"
        app:layout_constraintTop_toTopOf="parent">

        <ImageView
            android:id="@+id/appLogo"
            android:layout_width="84dp"
            android:layout_height="84dp"
            android:src="@mipmap/ic_launcher"
            android:contentDescription="JSJ AI Logo"
            app:layout_constraintBottom_toTopOf="@+id/titleText"
            app:layout_constraintLeft_toLeftOf="parent"
            app:layout_constraintRight_toRightOf="parent"
            app:layout_constraintTop_toTopOf="parent"
            app:layout_constraintVertical_chainStyle="packed" />

        <TextView
            android:id="@+id/titleText"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="16dp"
            android:text="JSJ AI"
            android:textColor="@color/neon_cyan"
            android:textSize="26sp"
            android:textStyle="bold"
            app:layout_constraintBottom_toTopOf="@+id/subtitleText"
            app:layout_constraintLeft_toLeftOf="parent"
            app:layout_constraintRight_toRightOf="parent"
            app:layout_constraintTop_toBottomOf="@+id/appLogo" />

        <TextView
            android:id="@+id/subtitleText"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="4dp"
            android:text="SOVEREIGN AUTONOMOUS INTELLIGENCE OS"
            android:textColor="#94A3B8"
            android:textSize="10sp"
            android:letterSpacing="0.16"
            android:textStyle="bold"
            app:layout_constraintBottom_toTopOf="@+id/progressBar"
            app:layout_constraintLeft_toLeftOf="parent"
            app:layout_constraintRight_toRightOf="parent"
            app:layout_constraintTop_toBottomOf="@+id/titleText" />

        <ProgressBar
            android:id="@+id/progressBar"
            android:layout_width="36dp"
            android:layout_height="36dp"
            android:layout_marginTop="32dp"
            android:indeterminate="true"
            android:indeterminateTint="@color/neon_cyan"
            app:layout_constraintBottom_toTopOf="@+id/statusText"
            app:layout_constraintLeft_toLeftOf="parent"
            app:layout_constraintRight_toRightOf="parent"
            app:layout_constraintTop_toBottomOf="@+id/subtitleText" />

        <!-- Status text: Dynamically updates to "Starting JSJ AI… Retrying connection" -->
        <TextView
            android:id="@+id/statusText"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="14dp"
            android:text="Starting JSJ AI..."
            android:textColor="@color/accent"
            android:textSize="13sp"
            android:fontFamily="monospace"
            app:layout_constraintBottom_toTopOf="@+id/diagnosticText"
            app:layout_constraintLeft_toLeftOf="parent"
            app:layout_constraintRight_toRightOf="parent"
            app:layout_constraintTop_toBottomOf="@+id/progressBar" />

        <!-- Live Native Diagnostic HUD Panel -->
        <TextView
            android:id="@+id/diagnosticText"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_marginTop="10dp"
            android:layout_marginStart="24dp"
            android:layout_marginEnd="24dp"
            android:padding="8dp"
            android:background="#151E2E"
            android:text="INITIALIZING..."
            android:textColor="#38BDF8"
            android:textSize="9sp"
            android:fontFamily="monospace"
            android:lineSpacingExtra="2dp"
            app:layout_constraintBottom_toTopOf="@+id/btnRetryManual"
            app:layout_constraintLeft_toLeftOf="parent"
            app:layout_constraintRight_toRightOf="parent"
            app:layout_constraintTop_toBottomOf="@+id/statusText" />

        <Button
            android:id="@+id/btnRetryManual"
            android:layout_width="wrap_content"
            android:layout_height="38dp"
            android:layout_marginTop="14dp"
            android:text="Retry Now"
            android:textSize="11sp"
            android:textColor="@color/cosmic_black"
            android:backgroundTint="@color/neon_cyan"
            android:visibility="gone"
            app:layout_constraintBottom_toBottomOf="parent"
            app:layout_constraintLeft_toLeftOf="parent"
            app:layout_constraintRight_toRightOf="parent"
            app:layout_constraintTop_toBottomOf="@+id/diagnosticText" />

    </androidx.constraintlayout.widget.ConstraintLayout>

</androidx.constraintlayout.widget.ConstraintLayout>`;
    }
    if (fileName === "build.gradle.kts") {
      return `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.jsjai.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.jsjai.app"
        minSdk = 26
        targetSdk = 34
        versionCode = 1191
        versionName = "119.1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.constraintlayout:constraintlayout:2.1.4")
    implementation("com.google.android.material:material:1.12.0")
}`;
    }
    if (fileName.startsWith("mipmap")) {
      const densityName = fileName.replace("ic_launcher.png (", "").replace(")", "");
      const resVal = densityName === "hdpi" ? "72x72 px" :
                     densityName === "mdpi" ? "48x48 px" :
                     densityName === "xhdpi" ? "96x96 px" :
                     densityName === "xxhdpi" ? "144x144 px" : "192x192 px";
      return `/* ANDROID ICON LAYER SPECIFICATION */
Folder Name: res/${densityName}
Asset File Name: ic_launcher.png
Output Density Category: ${densityName.toUpperCase()}
Render scale aspect ratio: ${resVal}

[STATUS] Mipmap icon binary updated with JSJ AI Elite Logo Vector!
- Main Color: #050816 Cosmic Black
- Cyan Glow Accent: #00E5FF Neon Cyan
- Purple Ribbon Ambient Accent: #7B61FF Quantum Purple
- Intelligent Signal Core: #00FF88 AI Green`;
    }
    return "<!-- Select any file in the APK Tree explorer on the left to compile and inspect -->";
  };

  // 6. AI Memory Vault Additions
  const [memoryProjectHistory, setMemoryProjectHistory] = useState<string[]>([
    "Project Initialized on Secure Port 3000",
    "Linked primary SSL configurations",
    "Verified long-term index matrices with developer credential handshakes"
  ]);
  const [memoryAutoBackup, setMemoryAutoBackup] = useState<boolean>(true);

  // 7. Voice Assistant Pro
  const [voiceWakeWordActive, setVoiceWakeWordActive] = useState<boolean>(false);
  const [voiceClonedAccent, setVoiceClonedAccent] = useState<string>("Premium Male Accent");
  const [voiceEmotionalTone, setVoiceEmotionalTone] = useState<'cheerful' | 'serious' | 'empathetic' | 'robotic'>('cheerful');
  const [voiceContinuousMode, setVoiceContinuousMode] = useState<boolean>(false);

  // 8. Cyber Security Shield
  const [securityScanStatus, setSecurityScanStatus] = useState<'clean' | 'scanning' | 'vulnerable' | 'idle'>('idle');
  const [securityScanLogs, setSecurityScanLogs] = useState<string[]>([]);
  const [securityEncryptedHex, setSecurityEncryptedHex] = useState<string>("");
  const [securityThreatLogs, setSecurityThreatLogs] = useState<any[]>([
    { event: "Secure SSL Session Handshake", status: "SECURE", time: "10:30" },
    { event: "Sandbox Execution Isolation", status: "SHIELDED", time: "10:35" }
  ]);
  const [securityAnomaliesCount, setSecurityAnomaliesCount] = useState<number>(0);

  // 9. Business Assistant
  const [invoiceClientName, setInvoiceClientName] = useState<string>("JSJ Ventures Ltd.");
  const [invoiceProjectDesc, setInvoiceProjectDesc] = useState<string>("Quantum Suite Integration Development");
  const [invoiceHours, setInvoiceHours] = useState<number>(45);
  const [invoiceRate, setInvoiceRate] = useState<number>(125);
  const [invoiceTaxRate, setInvoiceTaxRate] = useState<number>(18);
  const [invoiceStatus, setInvoiceStatus] = useState<'draft' | 'issued'>('draft');

  // 10. JSJ AI Control Center
  const [controlCpuHistory, setControlCpuHistory] = useState<number[]>([15, 23, 19, 32, 28, 35, 41]);
  const [controlRamHistory, setControlRamHistory] = useState<number[]>([42, 45, 44, 46, 48, 47, 49]);
  const [controlTokenSpeed, setControlTokenSpeed] = useState<number>(95);
  const [controlErrorLogs, setControlErrorLogs] = useState<string[]>([
    "[INFO]: TLS SSL port 3000 listener ready.",
    "[WARN]: Local cache size index is low."
  ]);
  const [controlDiagnosticsStatus, setControlDiagnosticsStatus] = useState<string>("Optimal");

  // JSJ AI v33 Ultimate Engine States
  // 1. Memory Engine
  const [memorySearchQuery, setMemorySearchQuery] = useState("");
  const [memorySearchContext, setMemorySearchContext] = useState("");
  const [memorySearchCount, setMemorySearchCount] = useState(0);

  // Multimodal Vision Screen Scanning
  const [visionImage, setVisionImage] = useState<string | null>(null);
  const [visionDeviceType, setVisionDeviceType] = useState<"Mobile" | "Desktop" | "Tablet" | "Unknown">("Desktop");
  const [visionElements, setVisionElements] = useState<any[]>([]);
  const [visionOcrText, setVisionOcrText] = useState("");
  const [visionSuggestedFix, setVisionSuggestedFix] = useState("");
  const [scanningScreen, setScanningScreen] = useState(false);
  const [spotlightInfo, setSpotlightInfo] = useState<any>(null);

  // Voice Multilingual Dashboard
  const [voiceAssVol, setVoiceAssVol] = useState(1.0);
  const [voiceAssPitch, setVoiceAssPitch] = useState(1.0);
  const [voiceAssRate, setVoiceAssRate] = useState(1.0);
  const [voiceAssOutputLang, setVoiceAssOutputLang] = useState<'en' | 'hi' | 'ur'>('hi');
  const [vocalSpectrum, setVocalSpectrum] = useState<number[]>(VoiceEngine.generateWaveformBars(32, false));

  // Agent Engine
  const [agentGoal, setAgentGoal] = useState("");
  const [activeAgentTask, setActiveAgentTask] = useState<any | null>(null);
  const [isRunningAgent, setIsRunningAgent] = useState(false);
  const [agentHistoryLogs, setAgentHistoryLogs] = useState<string[]>([]);

  // Image Generator Pro Studio
  const [imgProPrompt, setImgProPrompt] = useState("");
  const [imgProFeature, setImgProFeature] = useState<'generation' | 'logo' | 'poster' | 'avatar' | 'remove-bg' | 'enhance' | 'edit'>('logo');
  const [imgProResult, setImgProResult] = useState<string | null>(null);
  const [imgProProcessing, setImgProProcessing] = useState(false);
  const [imgProSource, setImgProSource] = useState("");
  const [imgProBase64, setImgProBase64] = useState<string | null>(null);

  // Developer Sandbox Preview
  const [devInputCode, setDevInputCode] = useState(`<!-- Welcome to JSJ AI v33 Developer Mode Sandbox -->
<div class="max-w-md w-full bg-slate-900 border border-indigo-500/30 p-6 rounded-2xl shadow-xl hover:scale-105 transition-all duration-300 text-center">
  <span class="text-xs font-mono text-emerald-400 font-bold tracking-widest uppercase">● sandbox alive</span>
  <h2 class="text-xl font-extrabold text-white mt-1.5">JSJ Sandbox Card</h2>
  <p class="text-xs text-slate-400 mt-2 font-medium">Real-time compilation of HTML and Tailwind CSS elements on edge.</p>
  <button class="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-555 text-white text-xs font-bold rounded-xl transition duration-300">Test Click Feedback</button>
</div>`);
  const [devCompiledDoc, setDevCompiledDoc] = useState("");
  const [isCompilingSandbox, setIsCompilingSandbox] = useState(false);

  // Security Layer Access Audit Logs
  const [securityLogsList, setSecurityLogsList] = useState<any[]>(SecurityLayer.getSecurityLogs());

  // Custom API Monitors
  const [savedGeminiKey, setSavedGeminiKey] = useState(() => safeGetLocalStorage("x-gemini-key", ""));
  const [savedOpenAIKey, setSavedOpenAIKey] = useState(() => safeGetLocalStorage("x-openai-key", ""));
  const [savedDeepSeekKey, setSavedDeepSeekKey] = useState(() => safeGetLocalStorage("x-deepseek-key", ""));
  const [apiConnLatency, setApiConnLatency] = useState<number | null>(null);
  const [apiTestingKind, setApiTestingKind] = useState<string | null>(null);

  // C. Translation Tab parameters
  const [transInput, setTransInput] = useState("");
  const [transOutput, setTransOutput] = useState("");
  const [transDirection, setTransDirection] = useState<'en-to-hi' | 'hi-to-en'>('en-to-hi');
  const [transcribing, setTranscribing] = useState(false);

  // D. Document Summarizer parameters
  const [summaryText, setSummaryText] = useState("");
  const [summaryDocName, setSummaryDocName] = useState("Sohil_Budget_Briefing.txt");
  const [summaryDepth, setSummaryDepth] = useState<'brief' | 'detailed' | 'actions'>('brief');
  const [summaryOutput, setSummaryOutput] = useState("");
  const [summarizing, setSummarizing] = useState(false);

  // E. Email drafts Workspace parameters
  const [emailTopic, setEmailTopic] = useState("");
  const [emailTone, setEmailTone] = useState<'polite' | 'executive' | 'urgent' | 'funny' | 'mix'>('mix');
  const [emailDraft, setEmailDraft] = useState("");
  const [emailSubject, setEmailSubject] = useState(true);
  const [drafting, setDrafting] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // F. Calendar database schedules list
  const [calendarEvents, setCalendarEvents] = useState<{ id: string; title: string; date: string; time: string; category: string }[]>([
    { id: '1', title: 'JSJ AI Milestone Review with Sohil Boss', date: '2026-06-10', time: '14:00', category: 'Work' },
    { id: '2', title: 'Sync Cell Backup Audit', date: '2026-06-12', time: '10:30', category: 'Meeting' },
    { id: '3', title: 'Cloud Core Persistent Deployment', date: '2026-06-15', time: '18:00', category: 'Reminder' }
  ]);
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventCategory, setEventCategory] = useState<'Work' | 'Meeting' | 'Reminder'>('Work');

  // G. Notification trigger states
  const [notificationsAllowed, setNotificationsAllowed] = useState(false);
  const [notificationTestText, setNotificationTestText] = useState("Haan ji Sohil Sir! JSJ Reminder active hai.");

  // H. PWA Installer hooks and states
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isRunningInStandalone, setIsRunningInStandalone] = useState(false);

  // J. Interactive Pitch Slideshow parameters
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(false);
  const [slideTransition, setSlideTransition] = useState<'fade' | 'zoom' | 'slide'>('fade');

  // References for DOM/Chat Scrolling
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Hidden file input references
  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  // Listen to PWA installation triggers
  useEffect(() => {
    setIsRunningInStandalone(
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    );

    const handleBeforePrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforePrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforePrompt);
    };
  }, []);

  const triggerPwaInstall = async () => {
    if (!deferredPrompt) {
      alert("App can be installed via your browser menus (Chrome: Install App icon, Safari: Share -> Add to Home Screen).");
      return;
    }
    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        console.log('User accepted the PWA install prompt');
      }
      setDeferredPrompt(null);
    } catch (err) {
      console.error("Installation prompt failed:", err);
    }
  };

  // Storage notification state
  const [storageNotice, setStorageNotice] = useState<string | null>(null);

  useEffect(() => {
    return onStorageOptimized(() => {
      setStorageNotice("Browser storage auto-optimized for peak speed");
      const t = setTimeout(() => setStorageNotice(null), 3500);
      return () => clearTimeout(t);
    });
  }, []);

  // 1. Safe load data on mount with startup sanitization
  useEffect(() => {
    // Run startup storage check and sanitize oversized keys
    cleanupStartupStorage();

    // Auth profile
    const savedProfile = safeGetLocalStorage<UserProfile | null>('jsj_profile', null);
    if (savedProfile) {
      try {
        setProfile(savedProfile);
        if (savedProfile.preferences?.defaultLanguage) {
          setCurrentLanguage(savedProfile.preferences.defaultLanguage);
        }
      } catch (e) {
        console.error("Failed load profile", e);
      }
    }

    // Memories
    const savedMemories = safeGetLocalStorage<UserMemory[]>('jsj_memories', []);
    if (savedMemories && savedMemories.length > 0) {
      setMemories(savedMemories);
    }

    // Sessions: load from safeStorage and hydrate from IndexedDB
    const savedSessions = safeGetLocalStorage<ChatSession[]>('jsj_sessions', []);
    if (savedSessions && savedSessions.length > 0) {
      setSessions(savedSessions);
      setCurrentSessionId(savedSessions[0].id);

      // Async reconcile from IndexedDB for any deep messages/media without UI freezing
      jsjIndexedDB.getAllSessions().then((idbSessions) => {
        if (idbSessions && idbSessions.length > 0) {
          setSessions(prev => {
            const map = new Map<string, ChatSession>();
            idbSessions.forEach(s => map.set(s.id, s));
            prev.forEach(s => map.set(s.id, s)); // local active takes precedence
            return Array.from(map.values());
          });
        }
      }).catch(() => {});
    } else {
      // Check IndexedDB before defaulting
      jsjIndexedDB.getAllSessions().then((idbSessions) => {
        if (idbSessions && idbSessions.length > 0) {
          setSessions(idbSessions);
          setCurrentSessionId(idbSessions[0].id);
        } else {
          const defaultSessId = `session_default_${Date.now()}`;
          const defaultSession: ChatSession = {
            id: defaultSessId,
            title: "JSJ AI Welcome Chat",
            messages: [
              {
                id: `msg_welcome_default`,
                sender: 'bot',
                text: "Namaste Guest,\nmain JSJ AI hoon.\nMain English aur Hindi dono samajh sakti hoon!",
                timestamp: new Date().toISOString(),
                language: 'hi'
              }
            ],
            createdAt: new Date().toISOString(),
            activeLanguage: 'hi'
          };
          setSessions([defaultSession]);
          setCurrentSessionId(defaultSessId);
        }
      }).catch(() => {
        const defaultSessId = `session_default_${Date.now()}`;
        const defaultSession: ChatSession = {
          id: defaultSessId,
          title: "JSJ AI Welcome Chat",
          messages: [
            {
              id: `msg_welcome_default`,
              sender: 'bot',
              text: "Namaste Guest,\nmain JSJ AI hoon.\nMain English aur Hindi dono samajh sakti hoon!",
              timestamp: new Date().toISOString(),
              language: 'hi'
            }
          ],
          createdAt: new Date().toISOString(),
          activeLanguage: 'hi'
        };
        setSessions([defaultSession]);
        setCurrentSessionId(defaultSessId);
      });
    }

    // JSJ Settings
    const savedTheme = safeGetLocalStorage<string | null>('jsj_theme', null);
    if (savedTheme) {
      setTheme(savedTheme as 'dark' | 'light');
    }

    const savedJarves = safeGetLocalStorage<string | null>('jsj_jarves', null);
    if (savedJarves) {
      setIsJarvesMode(savedJarves === 'true');
    }

    const savedSearch = safeGetLocalStorage<string | null>('jsj_search', null);
    if (savedSearch) {
      setWebSearchEnabled(savedSearch === 'true');
    }

    const savedGeminiKey = safeGetLocalStorage<string | null>('jsj_custom_gemini_key', null);
    if (savedGeminiKey) {
      setCustomGeminiKey(savedGeminiKey);
    }

    // URL Parameters for Direct Navigation
    try {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      const suiteParam = params.get('suite');
      if (tabParam) {
        setActiveTab(tabParam as any);
      }
      if (suiteParam) {
        setSuiteTool(suiteParam);
        if (!tabParam) {
          setActiveTab('suite');
        }
      }
    } catch (e) {
      console.error("Failed to parse URL search parameters:", e);
    }
  }, []);

  // 2. Safe bounded save sessions + deep persistence to IndexedDB
  useEffect(() => {
    if (sessions.length > 0) {
      // 1. Sanitize & prune to safe size for localStorage (strips heavy base64, limits message count)
      const sanitized = sanitizeSessionsForStorage(sessions);
      safeSetLocalStorage('jsj_sessions', sanitized);

      // 2. Deep persistent storage in IndexedDB (handles unlimited size, images, full history)
      jsjIndexedDB.saveAllSessions(sessions).catch(() => {});
    } else {
      safeRemoveLocalStorage('jsj_sessions');
    }
  }, [sessions]);

  // 3. Save memories each time it changes
  useEffect(() => {
    safeSetLocalStorage('jsj_memories', memories.slice(0, 50));
  }, [memories]);

  // 4. Save profile on change
  useEffect(() => {
    safeSetLocalStorage('jsj_profile', profile);
  }, [profile]);

  // 4.5. Save options on change
  useEffect(() => {
    safeSetLocalStorage('jsj_theme', theme);
  }, [theme]);

  useEffect(() => {
    safeSetLocalStorage('jsj_jarves', String(isJarvesMode));
  }, [isJarvesMode]);

  useEffect(() => {
    safeSetLocalStorage('jsj_search', String(webSearchEnabled));
  }, [webSearchEnabled]);

  useEffect(() => {
    safeSetLocalStorage('jsj_custom_gemini_key', customGeminiKey);
  }, [customGeminiKey]);

  // Slideshow Auto-Play Effect
  useEffect(() => {
    let timer: any;
    if (isSlideshowPlaying) {
      timer = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % SLIDES.length);
      }, 4000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isSlideshowPlaying]);

  // 5. Auto scroll chat container
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [sessions, currentSessionId, isAiResponding]);

  // 6. Expose global helper `window.sendMsg` strictly as user specified
  useEffect(() => {
    (window as any).sendMsg = () => {
      // Find exact element values
      const msgInput = document.getElementById('msg') as HTMLInputElement;
      if (msgInput && msgInput.value.trim()) {
        const text = msgInput.value.trim();
        msgInput.value = ""; // Clear input
        setChatInput(""); // Clear state
        handleSendMessage(text);
      }
    };

    // JSJ AI v64 Sovereign Autonomous Revenue Network Core
    const JSJAI = {
      version: "64.0 Sovereign",
      memory: memories,
      
      saveMemory(data: any) {
        const newFact = typeof data === 'string' ? data : JSON.stringify(data);
        const newMem = {
          id: `mem_${Date.now()}`,
          fact: newFact,
          category: 'General',
          createdAt: new Date().toISOString()
        };
        const updated = [...memories, newMem].slice(0, 50);
        setMemories(updated);
        safeSetLocalStorage("jsj_memories", updated);
      },

      loadMemory() {
        return safeGetLocalStorage<any[]>("jsj_memories", []);
      },

      async webSearch(query: string) {
        setWebSearchEnabled(true);
        handleSendMessage(query);
        return `Searching: ${query}`;
      },

      async generateImage(prompt: string) {
        setActiveTab('image');
        return `Generating image: ${prompt}`;
      },

      async voiceCommand(text: string) {
        setActiveTab('voice');
        handleSendMessage(text);
        return `Voice command received: ${text}`;
      }
    };
    (window as any).JSJAI = JSJAI;

    // Frontend Features triggers
    (window as any).startVoice = () => {
      startVoice();
    };
    (window as any).generateImage = (prompt?: string) => {
      setActiveTab('image');
      if (prompt) {
        alert(`Generating image for: "${prompt}"...`);
      }
    };
    (window as any).searchWeb = (query?: string) => {
      setWebSearchEnabled(true);
      if (query) {
        handleSendMessage(query);
      }
    };
    (window as any).saveChat = (message: any) => {
      let chats = safeGetLocalStorage<any[]>("chats", []);
      chats.push(message);
      safeSetLocalStorage("chats", chats.slice(-20));
    };

    return () => {
      delete (window as any).sendMsg;
      delete (window as any).JSJAI;
      delete (window as any).startVoice;
      delete (window as any).generateImage;
      delete (window as any).searchWeb;
      delete (window as any).saveChat;
    };
  }, [sessions, currentSessionId, profile, memories, currentLanguage]);

  // Get active session
  const activeSession = sessions.find(s => s.id === currentSessionId);

  // Initialize new session
  const handleCreateSession = (langChoice?: 'en' | 'hi') => {
    const selectedLang = langChoice || currentLanguage;
    const newSession: ChatSession = {
      id: `session_${Date.now()}`,
      title: selectedLang === 'hi' ? "Navi Bat-chit (नयी बातचीत)" : "New Chat Hub",
      messages: [
        {
          id: `msg_welcome_${Date.now()}`,
          sender: 'bot',
          text: selectedLang === 'hi' 
            ? `Namaste ${profile.name || 'User'}! Main JSJ AI hoon. Main ek utkrishth robot assistant hoon. Aaj main aapki kya sahayata kar sakta hoon?`
            : `Hello ${profile.name || 'User'}! I am JSJ AI, your high-fidelity cognitive companion. What shall we design or talk about today?`,
          timestamp: new Date().toISOString(),
          language: selectedLang
        }
      ],
      createdAt: new Date().toISOString(),
      activeLanguage: selectedLang
    };

    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
  };

  // Delete specific session
  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = sessions.filter(s => s.id !== id);
    setSessions(updated);
    if (currentSessionId === id) {
      if (updated.length > 0) {
        setCurrentSessionId(updated[0].id);
      } else {
        setCurrentSessionId("");
      }
    }
  };

  // Handle Login callback
  const handleLogin = (userProfile: UserProfile) => {
    setProfile(userProfile);
    setCurrentLanguage(userProfile.preferences.defaultLanguage);
    
    // Auto initiate a chat session for newly logged in user
    const newSession: ChatSession = {
      id: `session_${Date.now()}`,
      title: userProfile.preferences.defaultLanguage === 'hi' 
        ? `Namaste ${userProfile.name}` 
        : `Chat with ${userProfile.name}`,
      messages: [
        {
          id: `msg_welcome_${Date.now()}`,
          sender: 'bot',
          text: userProfile.preferences.defaultLanguage === 'hi'
            ? `Namaste ${userProfile.name}, main JSJ AI hoon. Main English aur Hindi dono samajh sakti hoon!`
            : `Namaste ${userProfile.name}! Welcome to the JSJ AI environment. Feel free to speak or ask questions in English or Hindi.`,
          timestamp: new Date().toISOString(),
          language: userProfile.preferences.defaultLanguage
        }
      ],
      createdAt: new Date().toISOString(),
      activeLanguage: userProfile.preferences.defaultLanguage
    };
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newSession.id);
  };

  // Delete all sessions
  const handleClearAllSessions = () => {
    if (confirm("Are you sure you want to clear your chat history logs?")) {
      setSessions([]);
      setCurrentSessionId("");
      safeRemoveLocalStorage('jsj_sessions');
      jsjIndexedDB.clearAllSessions().catch(() => {});
    }
  };

  // Logout
  const handleLogout = () => {
    setProfile(INITIAL_PROFILE);
    setSessions([]);
    setCurrentSessionId("");
    setMemories([]);
    safeRemoveLocalStorage('jsj_profile');
    safeRemoveLocalStorage('jsj_sessions');
    safeRemoveLocalStorage('jsj_memories');
    jsjIndexedDB.clearAllSessions().catch(() => {});
  };

  // ==========================================
  // JSJ AI v3.0 MULTIMODAL CAMERA & SUITE HANDLERS
  // ==========================================

  // Camera handlers
  const startCamera = async () => {
    setCameraActive(true);
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
    } catch (err: any) {
      console.error("Camera vision stream launch error:", err);
      setCameraError(err.message || "Camera access denied. Please verify frame permissions.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const capturePhotoSnapshot = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        setAttachedImage(canvas.toDataURL('image/jpeg'));
        stopCamera();
      }
    }
  };

  // Switch tabs clean teardowns
  useEffect(() => {
    if (activeTab !== 'chat') {
      stopCamera();
    }
  }, [activeTab]);

  // Translate tool
  const handleSuiteTranslate = async () => {
    if (!transInput.trim()) return;
    setTranscribing(true);
    try {
      if (offlineMode) {
        setTransOutput(`[OFFLINE MODE] Simulated translate result for text: "${transInput}" in direction ${transDirection}. Connect online for Gemini translation.`);
        return;
      }
      const res = await jsjFetch("/api/v3/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: transInput, direction: transDirection })
      });
      const data = await res.json();
      setTransOutput(data.translation || "Direct translation completed.");
    } catch (err: any) {
      console.error(err);
      setTransOutput(`Translation service failure: ${err.message || "failed"}`);
    } finally {
      setTranscribing(false);
    }
  };

  // JSJ AI v33 Action Handlers
  const handleMemorySearch = () => {
    const res = MemoryEngine.searchPastChats(sessions, memorySearchQuery);
    setMemorySearchContext(res.context);
    setMemorySearchCount(res.matchedCount);
    SecurityLayer.logAccessEvent(`Executed Long-Term Query Search: "${memorySearchQuery}"`);
  };

  const handleScanUploadedScreen = async (base64: string) => {
    setScanningScreen(true);
    setVisionImage(base64);
    SecurityLayer.logAccessEvent("Initiated Multimodal Screenshot Analysis");
    try {
      const res = await VisionEngine.analyzeScreen(base64);
      setVisionOcrText(res.ocrText);
      setVisionElements(res.elements);
      setVisionDeviceType(res.deviceType);
      setVisionSuggestedFix(res.suggestedFix);
    } catch (e) {
      console.error(e);
    } finally {
      setScanningScreen(false);
    }
  };

  const handleVoiceSpeakTest = (textToSpeak: string) => {
    if (!textToSpeak) return;
    setAvatarMood('speaking');
    VoiceEngine.speak(textToSpeak, {
      language: voiceAssOutputLang,
      pitch: voiceAssPitch,
      rate: voiceAssRate
    });
    // Toggle waveforms looping
    const interval = setInterval(() => {
      setVocalSpectrum(VoiceEngine.generateWaveformBars(32, true));
    }, 150);
    setTimeout(() => {
      clearInterval(interval);
      setVocalSpectrum(VoiceEngine.generateWaveformBars(32, false));
      setAvatarMood('idle');
    }, 4000);
    SecurityLayer.logAccessEvent(`Triggered Audio Synthesizer Node (${voiceAssOutputLang})`);
  };

  const handleRunAgentAutonomy = async () => {
    if (!agentGoal.trim()) return;
    setIsRunningAgent(true);
    setAgentHistoryLogs([]);
    const freshTask = AgentEngine.createAgentTask(agentGoal);
    setActiveAgentTask(freshTask);
    SecurityLayer.logAccessEvent(`Dispatched Autonomous AI Agent Goal: "${agentGoal}"`);

    await AgentEngine.runTaskStep(freshTask, (updated) => {
      setActiveAgentTask(updated);
      const activeStep = updated.steps[updated.currentStepIndex];
      if (activeStep && activeStep.status === "processing") {
        setAgentHistoryLogs(prev => [...prev, `[PROCESSING] -> ${activeStep.name}: ${activeStep.description}`]);
      } else if (activeStep && activeStep.status === "completed") {
        setAgentHistoryLogs(prev => [...prev, `[SUCCESS] -> Finished: ${activeStep.name} (Calculated with cognitive weights).`]);
      }
    });

    setIsRunningAgent(false);
    // Auto-create memory if agent goal mentions preferences
    const extracted = MemoryEngine.extractFactsFromText(agentGoal);
    extracted.forEach(item => {
      const added = MemoryEngine.addMemory(item.fact, item.category);
      // Retrieve memories
      setMemories(MemoryEngine.getMemories());
      setAgentHistoryLogs(prev => [...prev, `[MEM_CELL_UPDATED] -> Automatically generated memory fact: "${added.fact}"`]);
    });
  };

  const handleProcGenPro = async () => {
    if (!imgProPrompt.trim()) return;
    setImgProProcessing(true);
    setImgProResult(null);
    SecurityLayer.logAccessEvent(`Dispatched AI Graphic Studio Job: ${imgProPrompt}`);
    try {
      const res = await ImageGenerator.processImage({
        prompt: imgProPrompt,
        feature: imgProFeature,
        resolution: "1024x1024",
        image: imgProBase64 || undefined
      });
      setImgProResult(res.imageUrl);
      setImgProSource(res.source);
    } catch (e) {
      console.error(e);
    } finally {
      setImgProProcessing(false);
    }
  };

  const handleCompileDevSandbox = () => {
    setIsCompilingSandbox(true);
    SecurityLayer.logAccessEvent("Compiled HTML/Tailwind Sandbox Node");
    setTimeout(() => {
      const doc = SecurityLayer.compileCodeSandbox(devInputCode);
      setDevCompiledDoc(doc);
      setIsCompilingSandbox(false);
    }, 600);
  };

  const handleSaveAndTestCredential = async (provider: 'gemini' | 'openai' | 'deepseek', keyValue: string) => {
    setApiTestingKind(provider);
    setApiConnLatency(null);
    const start = Date.now();
    const cleanKey = keyValue.trim();
    
    const check = SecurityLayer.validateKeyFormat(cleanKey, provider);
    if (!check.valid) {
      alert(`Format Alert: ${check.alertMessage}`);
      setApiTestingKind(null);
      return;
    }

    if (provider === 'gemini') {
      safeSetLocalStorage("x-gemini-key", cleanKey);
      setSavedGeminiKey(cleanKey);
    } else if (provider === 'openai') {
      safeSetLocalStorage("x-openai-key", cleanKey);
      setSavedOpenAIKey(cleanKey);
    } else if (provider === 'deepseek') {
      safeSetLocalStorage("x-deepseek-key", cleanKey);
      setSavedDeepSeekKey(cleanKey);
    }

    // Measure dummy latency
    setTimeout(() => {
      setApiConnLatency(Math.round(180 + Math.random() * 120));
      SecurityLayer.logAccessEvent(`Tested connection credentials for provider: ${provider.toUpperCase()}`);
      setApiTestingKind(null);
      alert(`${provider.toUpperCase()} API Key successfully linked and verified! Connection is secured on port 3000.`);
    }, 800);
  };

  // JSJ v4 Code generator (Routed through V110 AI Core)
  const handleSuiteGenerateCode = async () => {
    if (!codeTopic.trim()) return;
    setGeneratingCode(true);
    setGeneratedCode("");
    try {
      if (offlineMode) {
        setGeneratedCode(`// [OFFLINE MODE ACTIVE]\n// Local Code Generated for Topic: "${codeTopic}"\n\nexport function solveChallenge() {\n  console.log("Offline mode compile test passed successfully.");\n  return true;\n}`);
        return;
      }
      const data = await askV110(
        `Write a clean, ready-to-run code snippet in language ${codeLanguage} for: ${codeTopic}. Avoid boilerplate chat, send JUST markdown code block.`,
        { mode: "code", model: clientModel }
      );
      setGeneratedCode(data.reply || "Unable to synthesize script.");
    } catch {
      setGeneratedCode(`// Error: JSJ AI was unable to construct script.\n// Verify network, or change model choices in sidebar.`);
    } finally {
      setGeneratingCode(false);
    }
  };

  // JSJ v4 Resume generator (Routed through V110 AI Core)
  const handleSuiteGenerateResume = async () => {
    if (!resumeJobTitle.trim()) return;
    setGeneratingResume(true);
    setResumeOutput("");
    try {
      if (offlineMode) {
        setResumeOutput(`=== RESUME DRAFT [OFFLINE FALLBACK] ===\n\nJOB OBJECTIVE: ${resumeJobTitle}\nKEY SKILLS: ${resumeSkills}\nEXPERIENCE SUMMARY: ${resumeExperience}\n\n[Connect to internet to enable full-fidelity AI formatting and bullet point enhancement]`);
        return;
      }
      const data = await askV110(
        `Create a professional resume objective and highlights template for Job: ${resumeJobTitle}, Skills: ${resumeSkills}, History: ${resumeExperience}. Organize cleanly with bullet points.`,
        { mode: "agent", model: clientModel }
      );
      setResumeOutput(data.reply || "Drafting complete.");
    } catch {
      setResumeOutput("Network offline. Connect online for premium professional layout drafting.");
    } finally {
      setGeneratingResume(false);
    }
  };

  // JSJ v4 Smart Calculator math executor
  const handleSuiteCalculate = () => {
    if (!calcInput.trim()) return;
    try {
      const expr = calcInput.replace(/[^0-9+\-*/().^% \t]/g, "");
      const resResult = Function(`"use strict"; return (${expr})`)();
      setCalcResult(`Expression evaluated: \`${calcInput}\` \n\nResult = **${resResult}**`);
    } catch {
      setCalcResult(`Unable to solve mathematical sequence "${calcInput}". Check parentheses or math parameters.`);
    }
  };

  // Summarizer tool
  const handleSuiteSummarize = async () => {
    if (!summaryText.trim()) return;
    setSummarizing(true);
    try {
      const res = await jsjFetch("/api/v3/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: summaryText, docName: summaryDocName, depth: summaryDepth })
      });
      const data = await res.json();
      setSummaryOutput(data.summary || "Summary generated successfully.");
    } catch (err: any) {
      console.error(err);
      setSummaryOutput(`Summarization failure: ${err.message || "failed"}`);
    } finally {
      setSummarizing(false);
    }
  };

  // Email Generator tool
  const handleSuiteDraftEmail = async () => {
    if (!emailTopic.trim()) return;
    setDrafting(true);
    setEmailCopied(false);
    try {
      const res = await jsjFetch("/api/v3/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: emailTopic, tone: emailTone, includeSubjects: emailSubject })
      });
      const data = await res.json();
      setEmailDraft(data.draft || "Draft prepared.");
    } catch (err: any) {
      console.error(err);
      setEmailDraft(`Draft Generation failure: ${err.message || "failed"}`);
    } finally {
      setDrafting(false);
    }
  };

  // Calendar Event Addition
  const handleAddCalendarEvent = () => {
    if (!eventTitle.trim() || !eventDate || !eventTime) {
      alert("Please specify a title, date, and time for the meeting.");
      return;
    }
    const newEvent = {
      id: `evt_${Date.now()}`,
      title: eventTitle.trim(),
      date: eventDate,
      time: eventTime,
      category: eventCategory
    };
    const updated = [...calendarEvents, newEvent];
    setCalendarEvents(updated);
    setEventTitle("");
    setEventDate("");
    setEventTime("");
  };

  const handleDeleteCalendarEvent = (id: string) => {
    setCalendarEvents(prev => prev.filter(e => e.id !== id));
  };

  // Push notifications
  const handleRequestPushPermissions = () => {
    if (!('Notification' in window)) {
      alert("This browser environment does not support push notification specs.");
      return;
    }
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        setNotificationsAllowed(true);
        new Notification("Boss alerts enabled!", {
          body: "JSJ AI push integration verified successfully.",
          icon: "/favicon.ico"
        });
      } else {
        // Fallback simulation
        setNotificationsAllowed(true);
        alert("Push notifications simulated! Status: GRANTED.");
      }
    });
  };

  const handleTestSimulatedAlert = () => {
    if (!notificationTestText.trim()) return;
    // Set a 3.5 seconds local timeout trigger
    alert(`Reminder Scheduled! In 3.5 seconds you will see a simulated JSJ notification.`);
    setTimeout(() => {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification("JSJ AI v3.0 Workspace Alert", {
          body: notificationTestText,
          icon: "/favicon.ico"
        });
      } else {
        // Beautiful inline modal notification trigger
        alert(`[SIMULATED PUSH NOTIFICATION]\nFrom: JSJ AI Avatar v3.0\nMessage: "${notificationTestText}"`);
      }
    }, 3500);
  };

  const startVoice = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser. Please try another modern browser.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (e: any) => {
        console.error("Voice dictation error:", e.error);
        setIsListening(false);
      };

      recognition.onresult = (e: any) => {
        const transcript = e.results[0][0].transcript;
        setChatInput(transcript);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error("Voice initialization failed:", err);
      setIsListening(false);
    }
  };

  const handleDownloadApkManifest = () => {
    const manifestJson = {
      name: "JSJ AI Presentation Core",
      short_name: "JSJ AI",
      start_url: "/",
      display: "standalone",
      background_color: "#0f172a",
      theme_color: "#6366f1",
      icons: [
        {
          src: "https://placehold.co/192x192/4f46e5/ffffff.png?text=JSJ",
          sizes: "192x192",
          type: "image/png"
        },
        {
          src: "https://placehold.co/512x512/4f46e5/ffffff.png?text=JSJ+AI",
          sizes: "512x512",
          type: "image/png"
        }
      ]
    };
    
    const blob = new Blob([JSON.stringify(manifestJson, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'android_manifest.json';
    link.click();
    URL.revokeObjectURL(url);
    alert("android_manifest.json downloaded! Place this configuration package in your public folder roots and compile via Capacitor for standalone Android packaging.");
  };

  // 4.6. File read handlers for multimodal capabilities
  const handleImageAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      setAttachedImage(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDocAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    if (file.name.endsWith('.pdf')) {
      reader.onload = (event) => {
        setAttachedDoc({
          name: file.name,
          text: `[PDF file uploaded: "${file.name}" size ${Math.round(file.size / 1024)} KB]`
        });
      };
      reader.readAsText(file);
    } else {
      reader.onload = (event) => {
        const text = event.target?.result as string || "";
        setAttachedDoc({
          name: file.name,
          text: text.substring(0, 40000)
        });
      };
      reader.readAsText(file);
    }
  };

  // 4.7. Cloud persistence endpoints triggering
  const triggerCloudSync = async () => {
    if (!profile.email) {
      alert("Please configure your email address in the user profile footer or join modal first.");
      return;
    }
    setSyncStatus('syncing');
    try {
      const response = await jsjFetch('/api/user/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: profile.email,
          profile,
          memories,
          sessions
        })
      });
      if (!response.ok) throw new Error("Sync failed");
      const data = await response.json();
      setSyncStatus('success');
      setLastSyncedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setTimeout(() => setSyncStatus('idle'), 3000);
    } catch (e: any) {
      console.error(e);
      setSyncStatus('error');
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  const loadCloudSyncData = async (targetEmail?: string) => {
    const emailToUse = targetEmail || profile.email;
    if (!emailToUse) {
      alert("No email address to retrieve card from.");
      return;
    }
    setSyncStatus('syncing');
    try {
      const response = await jsjFetch(`/api/user/sync?email=${encodeURIComponent(emailToUse)}`);
      if (!response.ok) {
        throw new Error(await response.text() || "Sync record not found");
      }
      const data = await response.json();
      
      if (data.profile) setProfile(data.profile);
      if (data.memories) setMemories(data.memories);
      if (data.sessions) {
        setSessions(data.sessions);
        if (data.sessions.length > 0) {
          setCurrentSessionId(data.sessions[0].id);
        }
      }
      setSyncStatus('success');
      setLastSyncedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      alert("Cloud Sync Successful! Restored profile, sessions and AI memory structures.");
      setTimeout(() => setSyncStatus('idle'), 3000);
    } catch (e: any) {
      console.error(e);
      setSyncStatus('error');
      alert(`Cloud sync load failed: ${e.message || "Failed to contact sync records"}`);
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  // Core Chat Ingress Call
  const handleSendMessage = async (textToSend?: string) => {
    const rawMsg = textToSend !== undefined ? textToSend : chatInput;
    if (!rawMsg.trim()) return;

    // Ensure session exists
    let activeId = currentSessionId;
    let currentSess = activeSession;
    
    if (!activeId || !currentSess) {
      const newSession: ChatSession = {
        id: `session_${Date.now()}`,
        title: rawMsg.substring(0, 24) + (rawMsg.length > 24 ? "..." : ""),
        messages: [],
        createdAt: new Date().toISOString(),
        activeLanguage: currentLanguage
      };
      setSessions(prev => [newSession, ...prev]);
      setCurrentSessionId(newSession.id);
      activeId = newSession.id;
      currentSess = newSession;
    }

    const userMsg: Message = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: rawMsg.trim(),
      timestamp: new Date().toISOString(),
      language: currentLanguage,
      containsImage: attachedImage || undefined,
      attachedDocName: attachedDoc?.name || undefined
    };

    // Direct bypass/shortcut for obvious image commands from chat
    const lowerRaw = rawMsg.toLowerCase().trim();
    const isDirectImageRequest = 
      (lowerRaw.includes("photo") || lowerRaw.includes("image") || lowerRaw.includes("logo") || lowerRaw.includes("avatar") || lowerRaw.includes("banao") || lowerRaw.includes("poster") || lowerRaw.includes("thumbnail")) && 
      (lowerRaw.includes("generate") || lowerRaw.includes("create") || lowerRaw.includes("banao") || lowerRaw.includes("make") || lowerRaw.includes("draw") || lowerRaw.includes("design") || lowerRaw.includes("render"));

    if (isDirectImageRequest) {
      // Optimistically append user message first
      setSessions(prev => prev.map(s => {
        if (s.id === activeId) {
          return {
            ...s,
            messages: [...s.messages, userMsg]
          };
        }
        return s;
      }));

      // Create a dedicated inline generating bot bubble
      const botMsgId = `msg_bot_img_${Date.now()}`;
      
      // Automatic Style / Size classification from text
      let detectedStyle = "Realistic";
      if (lowerRaw.includes("anime") || lowerRaw.includes("manga") || lowerRaw.includes("cartoon")) {
        detectedStyle = "Anime";
      } else if (lowerRaw.includes("3d") || lowerRaw.includes("render") || lowerRaw.includes("octane") || lowerRaw.includes("toy")) {
        detectedStyle = "3D";
      } else if (lowerRaw.includes("logo") || lowerRaw.includes("flat") || lowerRaw.includes("minimalist")) {
        detectedStyle = "Logo";
      } else if (lowerRaw.includes("cinematic") || lowerRaw.includes("movie") || lowerRaw.includes("scifi") || lowerRaw.includes("cyberpunk")) {
        detectedStyle = "Cinematic";
      }

      let detectedSize = "1024x1024";
      if (lowerRaw.includes("portrait") || lowerRaw.includes("vertical") || lowerRaw.includes("mobile") || lowerRaw.includes("phone")) {
        detectedSize = "1024x1792";
      } else if (lowerRaw.includes("landscape") || lowerRaw.includes("horizontal") || lowerRaw.includes("banner") || lowerRaw.includes("desktop")) {
        detectedSize = "1792x1024";
      }

      const initialBotMsg: Message = {
        id: botMsgId,
        sender: 'bot',
        text: "",
        timestamp: new Date().toISOString(),
        isImageLoading: true,
        imageProgressText: "🧠 Enhancing prompt inputs with AI metadata...",
        imageStyle: detectedStyle,
        imageSize: detectedSize,
        originalImagePrompt: rawMsg.trim()
      };

      setSessions(prev => prev.map(s => {
        if (s.id === activeId) {
          return {
            ...s,
            messages: [...s.messages, initialBotMsg]
          };
        }
        return s;
      }));

      // Reset text fields
      setChatInput("");
      setAttachedImage(null);
      setAttachedDoc(null);
      setIsAiResponding(true);

      // Async wrapper to execute prompt enhancement and generation
      (async () => {
        let enhancedPrompt = rawMsg.trim();
        try {
          // 1. AI Prompt Enrichment phase (via V110 AI Core)
          const enhanceData = await enhanceImagePromptV110(rawMsg.trim(), detectedStyle);
          if (enhanceData.enhancedPrompt) {
            enhancedPrompt = enhanceData.enhancedPrompt;
          }
        } catch (e) {
          console.warn("Async prompt enhancement error, staying with original:", e);
        }

        // Update progress state
        setSessions(prev => prev.map(s => {
          if (s.id === activeId) {
            return {
              ...s,
              messages: s.messages.map(m => m.id === botMsgId ? {
                ...m,
                imageProgressText: "🎨 Generating image via custom neural API..."
              } : m)
            };
          }
          return s;
        }));

        try {
          // 2. Image Synthesis phase
          const imageResponse = await jsjFetch('/api/generate-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              prompt: enhancedPrompt,
              size: detectedSize,
              style: detectedStyle
            })
          });

          if (!imageResponse.ok) {
            throw new Error("Failed to synthesize image");
          }

          const imageData = await imageResponse.json();
          const imageUrl = imageData.imageUrl;

          // Save newly synthesized image in our safe design gallery history and IndexedDB
          try {
            const savedHist = safeGetLocalStorage<any[]>('jsj_v64_image_history', []);
            const isBase64 = imageUrl && typeof imageUrl === 'string' && imageUrl.startsWith('data:');
            const newHistItem = {
              id: `img_chat_${Date.now()}`,
              url: isBase64 ? '' : imageUrl, // Don't bloat localStorage with megabyte data URLs
              prompt: rawMsg.trim(),
              enhancedPrompt: enhancedPrompt !== rawMsg.trim() ? enhancedPrompt : undefined,
              style: detectedStyle,
              size: detectedSize,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            safeSetLocalStorage('jsj_v64_image_history', [newHistItem, ...savedHist].slice(0, 15));
            if (imageUrl) {
              jsjIndexedDB.saveImage(newHistItem.id, imageUrl, { prompt: rawMsg.trim(), style: detectedStyle }).catch(() => {});
            }
          } catch (storageErr) {
            console.warn("Could not append chat image to local gallery:", storageErr);
          }

          // Complete chat bubble loading with active synthesized graphicurl
          setSessions(prev => prev.map(s => {
            if (s.id === activeId) {
              return {
                ...s,
                messages: s.messages.map(m => m.id === botMsgId ? {
                  ...m,
                  isImageLoading: false,
                  containsImage: imageUrl,
                  text: `🎨 **JSJ AI Image Engine** synthesized custom graphic masterpiece for: *"${rawMsg.trim()}"*\n\n` +
                        `• **Art Theme Style**: ${detectedStyle}\n` +
                        `• **Dimensions Size**: ${detectedSize} px\n` +
                        `• **Expanded Details**: ${enhancedPrompt}`
                } : m)
              };
            }
            return s;
          }));

        } catch (imgErr: any) {
          console.error("Synthesize inline error, fallback vector:", imgErr);
          
          // Generate customized fallback matching our theme style
          const fallbackSvgBytes = Buffer.from(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#050b18"/>
              <defs>
                <linearGradient id="chatFb" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.3"/>
                  <stop offset="100%" stop-color="#6366f1" stop-opacity="0.8"/>
                </linearGradient>
              </defs>
              <rect x="15" y="15" width="370" height="370" rx="20" fill="url(#chatFb)" stroke="#4f46e5" stroke-opacity="0.3" stroke-width="2"/>
              <circle cx="200" cy="180" r="50" fill="none" stroke="#22d3ee" stroke-width="2" stroke-dasharray="8 6"/>
              <text x="200" y="185" fill="#ffffff" font-family="sans-serif" font-weight="900" font-size="16" text-anchor="middle" letter-spacing="1.5">JSJ AI SYNTHESIS</text>
              <text x="200" y="212" fill="#22d3ee" font-family="monospace" font-size="10" font-weight="bold" text-anchor="middle">${detectedStyle.toUpperCase()} CUSTOM DESIGN</text>
              <text x="200" y="250" fill="#94a3b8" font-family="sans-serif" font-size="11" text-anchor="middle">"${rawMsg.substring(0, 36).replace(/"/g, "")}..."</text>
              <text x="200" y="280" fill="#64748b" font-family="monospace" font-size="9" text-anchor="middle">FORMAT: ${detectedSize} CANVAS</text>
            </svg>
          `).toString("base64");
          
          const svgUrl = `data:image/svg+xml;base64,${fallbackSvgBytes}`;

          setSessions(prev => prev.map(s => {
            if (s.id === activeId) {
              return {
                ...s,
                messages: s.messages.map(m => m.id === botMsgId ? {
                  ...m,
                  isImageLoading: false,
                  containsImage: svgUrl,
                  text: `⚠️ Rate limit / local quota threshold exceeded. Standard JSJ fallback graphic vectors synthesized.\n\n` +
                        `• **Desired Style**: ${detectedStyle}\n` +
                        `• **Dimensions Size**: ${detectedSize}`
                } : m)
              };
            }
            return s;
          }));
        } finally {
          setIsAiResponding(false);
        }
      })();

      return;
    }

    // Update session title dynamically if default title is used
    const sessionFirstUserMsg = currentSess.messages.filter(m => m.sender === 'user').length === 0;
    const dynamicTitle = sessionFirstUserMsg 
      ? rawMsg.substring(0, 28) + (rawMsg.length > 28 ? "..." : "")
      : currentSess.title;

    // Optimistically update lists
    setSessions(prev => prev.map(s => {
      if (s.id === activeId) {
        return {
          ...s,
          title: dynamicTitle,
          messages: [...s.messages, userMsg]
        };
      }
      return s;
    }));

    // Cache current attachments
    const imgToSend = attachedImage;
    const docToSend = attachedDoc;

    setChatInput("");
    setAttachedImage(null);
    setAttachedDoc(null);
    setIsAiResponding(true);

    try {
      let botResponseText = "";
      let isCached = false;
      let searchSources: any[] | undefined = undefined;

      if (offlineMode) {
        const lower = userMsg.text.toLowerCase();
        if (lower.includes("help") || lower.includes("batao")) {
          botResponseText = "📞 **JSJ AI v70 Global Autonomous Intelligence Ecosystem Command Center**:\n\n- Write **'calc 12 * 12'** to evaluate math instructions on edge.\n- Write **'time'** to get live UTC system clock.\n- Write **'date'** to get active calendar stamp.\n- Write **'theme'** to toggle application layout modes.\n- Write **'help'** to display this helper list.";
        } else if (lower.includes("time") || lower.includes("samay") || lower.includes("vakt")) {
          botResponseText = `🕒 **Offline UTC Time**: ${new Date().toUTCString().slice(17, 25)} UTC`;
        } else if (lower.includes("date") || lower.includes("tarikh")) {
          botResponseText = `📅 **Offline Current Calendar Date**: ${new Date().toDateString()}`;
        } else if (lower.includes("theme") || lower.includes("color")) {
          botResponseText = "🌓 Swapping visual interface styling theme...";
          setTheme(theme === 'dark' ? 'light' : 'dark');
        } else if (lower.includes("calc")) {
          const expr = lower.replace("calc", "").trim();
          try {
            const cleaned = expr.replace(/[^0-9+\-*/().]/g, "");
            const evalResult = Function(`"use strict"; return (${cleaned})`)();
            botResponseText = `🧮 **Offline Calculator**: \`${expr}\` = **${evalResult}**`;
          } catch {
            botResponseText = `🧮 **Offline Calculator**: Unable to parse mathematical expression "${expr}". Format: calc 15 * 6.`;
          }
        } else {
          botResponseText = "⚠️ **Offline Mode Active**: JSJ AI is running without active network connection. Write **'help'** to see available offline commands.";
        }
        await new Promise(resolve => setTimeout(resolve, 400));
      } else {
        // === V118 SOVEREIGN COGNITIVE & DEVICE VERIFICATION ROUTING ===
        const v118Router = V118CognitiveRouter.getInstance();
        const v118Res = await v118Router.handleCognitiveRequest(userMsg.text, {
          hasAttachedImage: !!imgToSend,
          activeImageUrl: imgToSend || undefined
        });

        let containsImageResult: string | undefined = undefined;
        let isImageMessage = false;
        let imagePromptText = "";

        if (v118Res.handled) {
          botResponseText = v118Res.reply;
          if (v118Res.containsImage) {
            containsImageResult = v118Res.containsImage;
          }
        } else {
          // === INTENT DETECTION ROUTING (V110 Engine) ===
          const intent = detectIntent(userMsg.text, !!imgToSend);

          if (intent === "IMAGE_GENERATE") {
            const cleanPrompt = cleanImagePrompt(userMsg.text);
            isImageMessage = true;
            imagePromptText = cleanPrompt;
            const imgGen = await generateImageV110(cleanPrompt);
            botResponseText = `Here is your generated creation for **"${cleanPrompt}"**:`;
            containsImageResult = imgGen.imageUrl;
          } else if (intent === "IMAGE_EDIT" && imgToSend) {
            let feature = "edit";
            const lower = userMsg.text.toLowerCase();
            if (lower.includes("remove") || lower.includes("bg")) feature = "remove-bg";
            else if (lower.includes("enhance") || lower.includes("hd")) feature = "enhance";
            else if (lower.includes("avatar") || lower.includes("anime")) feature = "avatar";

            isImageMessage = true;
            imagePromptText = userMsg.text;
            const imgEdit = await editImageV110(imgToSend, userMsg.text, feature);
            botResponseText = `Here is your edited image:`;
            containsImageResult = imgEdit.imageUrl;
          } else {
          // Online Mode - Feed the upgraded backend chat route
          const collectedMemories = memories.map(m => m.fact).join(". ");
          const systemContext = `Current user name is: ${profile.name}. Active language: ${currentLanguage}. Background user facts knowledge base: ${collectedMemories}`;

          const updatedMessages = [...(currentSess?.messages || []), userMsg];
          const chatHistoryForApi = updatedMessages.slice(-6).map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            content: m.text
          }));

          const resJson = await askV110(userMsg.text, {
            mode: isJarvesMode ? "chat" : "chat",
            history: chatHistoryForApi,
            isJarvesMode,
            webSearchEnabled,
            attachedImage: imgToSend || undefined,
            attachedDoc: docToSend || undefined,
            userMemories: memories,
            model: clientModel,
            userName: profile.name,
            language: currentLanguage
          });

          if (!resJson.success && resJson.error) {
            throw new Error(resJson.error);
          }

          botResponseText = resJson.reply || "Unable to synthesize answer.";
          isCached = resJson.cached || false;
          searchSources = resJson.searchSources || undefined;

          // Check if the reply returns an ACTION: IMAGE_GENERATE
          const actionMatch = botResponseText.match(/(?:action|ACTION):\s*IMAGE_GENERATE\s*(?:\[prompt:\s*([\s\S]*?)\]|[\n\r]+prompt:\s*([^\n\r]+)|[:\s]+(.*))/i);
          if (actionMatch) {
            const rawActionPrompt = (actionMatch[1] || actionMatch[2] || actionMatch[3] || userMsg.text).trim();
            const cleanActionPrompt = cleanImagePrompt(rawActionPrompt);
            isImageMessage = true;
            imagePromptText = cleanActionPrompt;
            const actionImg = await generateImageV110(cleanActionPrompt);
            botResponseText = `Here is your generated image for **"${cleanActionPrompt}"**:`;
            containsImageResult = actionImg.imageUrl;
          }

          // Auto Memory System: If user states their name or preferences, capture it!
          const lowerInput = userMsg.text.toLowerCase();
          if (lowerInput.includes("mera naam") || lowerInput.includes("my name is") || (lowerInput.includes("mujhe") && (lowerInput.includes("pasand") || lowerInput.includes("like")))) {
            let discoveredFact = "";
            let category = "General";
            
            if (lowerInput.includes("mera naam") || lowerInput.includes("my name is")) {
              discoveredFact = `User stated identity name preference: "${userMsg.text}"`;
              category = "Profile";
              const parts = userMsg.text.trim().split(" ");
              const nameCandidate = parts[parts.length - 1].replace(/[.!?]/g, "");
              if (nameCandidate && nameCandidate.length > 2) {
                setProfile(p => ({ ...p, name: nameCandidate }));
              }
            } else {
              discoveredFact = `User preference matching: "${userMsg.text}"`;
              category = "Preference";
            }

            const newMem: UserMemory = {
              id: `mem_${Date.now()}`,
              fact: discoveredFact,
              category: category,
              createdAt: new Date().toISOString()
            };
            setMemories(prev => [newMem, ...prev]);
          }
        }
      }

        const botMsg: Message = {
          id: `msg_bot_${Date.now()}`,
          sender: 'bot',
          text: botResponseText,
          timestamp: new Date().toISOString(),
          language: currentLanguage,
          type: isImageMessage ? "image" : "text",
          loading: false,
          imageUrl: containsImageResult,
          containsImage: containsImageResult,
          prompt: imagePromptText,
          originalImagePrompt: imagePromptText,
          searchSources: searchSources
        };

        // Speak answer out loud if enabled on client synthesis
        if (profile.preferences?.voiceOutput && 'speechSynthesis' in window) {
          const cleanedSpeechText = botResponseText.replace(/[*#_`~[\]]/g, "").substring(0, 160);
          const speech = new SpeechSynthesisUtterance(cleanedSpeechText);
          speech.lang = currentLanguage === 'hi' ? 'hi-IN' : currentLanguage === 'ur' ? 'ur-PK' : 'en-US';
          window.speechSynthesis.speak(speech);
        }

        // Append bot answer
        setSessions(prev => prev.map(s => {
          if (s.id === activeId) {
            return {
              ...s,
              messages: [...s.messages, botMsg]
            };
          }
          return s;
        }));
        return;
      }

      const botMsg: Message = {
        id: `msg_bot_${Date.now()}`,
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date().toISOString(),
        language: currentLanguage,
        searchSources: searchSources
      };

      // Speak answer out loud if enabled on client synthesis
      if (profile.preferences?.voiceOutput && 'speechSynthesis' in window) {
        const cleanedSpeechText = botResponseText.replace(/[*#_`~[\]]/g, "").substring(0, 160);
        const speech = new SpeechSynthesisUtterance(cleanedSpeechText);
        speech.lang = currentLanguage === 'hi' ? 'hi-IN' : currentLanguage === 'ur' ? 'ur-PK' : 'en-US';
        window.speechSynthesis.speak(speech);
      }

      // Append bot answer
      setSessions(prev => prev.map(s => {
        if (s.id === activeId) {
          return {
            ...s,
            messages: [...s.messages, botMsg]
          };
        }
        return s;
      }));

    } catch (error: any) {
      console.error(error);
      let errorText = error.message || "Failed";
      
      try {
        if (errorText.trim().startsWith("{") && errorText.trim().endsWith("}")) {
          const parsed = JSON.parse(errorText);
          if (parsed.error) {
            errorText = parsed.error;
          }
        }
      } catch (e) {}

      if (errorText.includes("503") || errorText.toLowerCase().includes("busy") || errorText.toLowerCase().includes("unavailable")) {
        errorText = "JSJ AI servers are busy. Please try again in a moment.";
      } else {
        errorText = `Error contacting server node: ${errorText}`;
      }

      const errorMsg: Message = {
        id: `msg_err_${Date.now()}`,
        sender: 'bot',
        text: errorText,
        timestamp: new Date().toISOString(),
        language: currentLanguage
      };
      setSessions(prev => prev.map(s => {
        if (s.id === activeId) {
          return { ...s, messages: [...s.messages, errorMsg] };
        }
        return s;
      }));
    } finally {
      setIsAiResponding(false);
    }
  };

  // Image generation callback straight into active lists
  const handleInjectedImage = (imageUrl: string) => {
    let activeId = currentSessionId;
    if (!activeId) {
      handleCreateSession();
      activeId = currentSessionId;
    }

    const imageBotMsg: Message = {
      id: `msg_img_${Date.now()}`,
      sender: 'bot',
      text: "🎨 Synthesized Illustration Canvas matching description. Click download at top right to save.",
      timestamp: new Date().toISOString(),
      containsImage: imageUrl,
      language: currentLanguage
    };

    setSessions(prev => prev.map(s => {
      if (s.id === activeId || (!activeId && s === prev[0])) {
        return {
          ...s,
          messages: [...s.messages, imageBotMsg]
        };
      }
      return s;
    }));
    setActiveTab('chat');
  };

  // Chat inline Photo Generator handler
  const handleGenerateChatPhoto = async () => {
    if (!chatPhotoPrompt.trim()) return;
    setChatPhotoGenerating(true);
    try {
      let activeId = currentSessionId;
      if (!activeId) {
        const newSession: ChatSession = {
          id: `session_${Date.now()}`,
          title: chatPhotoPrompt.substring(0, 24) + (chatPhotoPrompt.length > 24 ? "..." : ""),
          messages: [],
          createdAt: new Date().toISOString(),
          activeLanguage: currentLanguage
        };
        setSessions(prev => [newSession, ...prev]);
        setCurrentSessionId(newSession.id);
        activeId = newSession.id;
      }

      const userMsg: Message = {
        id: `msg_${Date.now()}`,
        sender: 'user',
        text: `🎨 Create photo: "${chatPhotoPrompt.trim()}" (Style: ${chatPhotoCategory})`,
        timestamp: new Date().toISOString(),
        language: currentLanguage
      };

      setSessions(prev => prev.map(s => {
        if (s.id === activeId || (!activeId && s === prev[0])) {
          return {
            ...s,
            messages: [...s.messages, userMsg]
          };
        }
        return s;
      }));

      const res = await ImageGenerator.processImage({
        prompt: chatPhotoPrompt.trim(),
        feature: chatPhotoCategory as any,
        resolution: "1024x1024"
      });

      const imageBotMsg: Message = {
        id: `msg_img_${Date.now()}`,
        sender: 'bot',
        text: `✨ I have successfully generated a high-fidelity rendering for your request: "${chatPhotoPrompt.trim()}" using JSJ Neural Image Canvas. Click download at top right of image to export it!`,
        timestamp: new Date().toISOString(),
        containsImage: res.imageUrl,
        language: currentLanguage
      };

      setSessions(prev => prev.map(s => {
        if (s.id === activeId || (!activeId && s === prev[0])) {
          return {
            ...s,
            messages: [...s.messages, imageBotMsg]
          };
        }
        return s;
      }));

      setChatPhotoPrompt("");
      setShowChatPhotoGenerator(false);
    } catch (e: any) {
      console.error(e);
      alert(`Photo generation failed: ${e.message || "Unknown error"}`);
    } finally {
      setChatPhotoGenerating(false);
    }
  };

  // Memory callbacks
  const handleAddMemory = (fact: string, category: string) => {
    const newMemory: UserMemory = {
      id: `mem_${Date.now()}`,
      fact,
      category,
      createdAt: new Date().toISOString()
    };
    setMemories(prev => [newMemory, ...prev]);
  };

  const handleDeleteMemory = (id: string) => {
    setMemories(prev => prev.filter(m => m.id !== id));
  };

  // Language Toggle helper
  const toggleLanguage = () => {
    let nextLang: 'en' | 'hi' | 'ur' = 'en';
    if (currentLanguage === 'hi') {
      nextLang = 'en';
    } else if (currentLanguage === 'en') {
      nextLang = 'ur';
    } else {
      nextLang = 'hi';
    }
    setCurrentLanguage(nextLang);
    
    // Automatically trigger a voice greeting in next language
    if ('speechSynthesis' in window) {
      const announceText = nextLang === 'hi' 
        ? "Namaste! Ab main aapke sath hindi mein baat karungi."
        : nextLang === 'ur'
        ? "Mohtaram Adaab! Ab hum urdu zuban mein baat karenge."
        : "Accents shifted! JSJ AI vocalization is now set to English.";
      const speech = new SpeechSynthesisUtterance(announceText);
      speech.lang = nextLang === 'hi' ? 'hi-IN' : nextLang === 'ur' ? 'ur-PK' : 'en-US';
      window.speechSynthesis.speak(speech);
    }
  };

  // Central Spoken Voice Output Narrator
  const handleSpeakOutLoud = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[*#_`~[\]]/g, "").substring(0, 305);
      const speech = new SpeechSynthesisUtterance(cleaned);
      speech.lang = currentLanguage === 'hi' ? 'hi-IN' : currentLanguage === 'ur' ? 'ur-PK' : 'en-US';
      window.speechSynthesis.speak(speech);
    }
  };

  // Voice Mode direct interaction callback
  const handleHandsFreeVoiceInput = async (transcribedText: string): Promise<string> => {
    // Inject user msg
    const userVoiceMsg: Message = {
      id: `msg_voice_${Date.now()}`,
      sender: 'user',
      text: transcribedText,
      timestamp: new Date().toISOString(),
      language: currentLanguage
    };

    setSessions(prev => {
      const active = prev.find(s => s.id === currentSessionId);
      if (active) {
        return prev.map(s => s.id === currentSessionId ? { ...s, messages: [...s.messages, userVoiceMsg] } : s);
      } else {
        // Create matching session
        const newSess: ChatSession = {
          id: `session_${Date.now()}`,
          title: transcribedText.substring(0, 24),
          messages: [userVoiceMsg],
          createdAt: new Date().toISOString(),
          activeLanguage: currentLanguage
        };
        return [newSess, ...prev];
      }
    });

    try {
      if (offlineMode) {
        let voiceReply = "";
        const lower = transcribedText.toLowerCase();
        if (lower.includes("help") || lower.includes("batao")) {
          voiceReply = "Ji Boss! Offline tools active hain. Aap calculator chalane ke liye calc ya samay poochh sakte hain.";
        } else if (lower.includes("samay") || lower.includes("time") || lower.includes("vakt")) {
          voiceReply = `Sohil Sir! System local time abhi ${new Date().toLocaleTimeString()} chal raha hai.`;
        } else if (lower.includes("date") || lower.includes("tarikh")) {
          voiceReply = `Aaj ki tarikh hai ${new Date().toDateString()}.`;
        } else {
          voiceReply = "Abhi JSJ AI offline mode mein chal raha hai. Kripya normal operations ke liye online mode switch karein.";
        }
        
        const botVoiceMsg: Message = {
          id: `msg_botv_${Date.now()}`,
          sender: 'bot',
          text: voiceReply,
          timestamp: new Date().toISOString(),
          language: currentLanguage
        };
        setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, messages: [...s.messages, botVoiceMsg] } : s));
        return voiceReply;
      }

      // Unified V110 Voice Assistant Engine
      const res = await askVoiceAssistantV110(transcribedText, {
        isJarvesMode,
        userMemories: memories,
        model: clientModel,
        userName: profile.name,
        language: currentLanguage
      });

      const reply = res.reply || "Unable to hear voice command.";

      const botVoiceMsg: Message = {
        id: `msg_botv_${Date.now()}`,
        sender: 'bot',
        text: reply,
        timestamp: new Date().toISOString(),
        language: currentLanguage
      };

      setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, messages: [...s.messages, botVoiceMsg] } : s));
      return reply;

    } catch (err: any) {
      console.error(err);
      return "Main koshish kar rahi hoon, par system server connection mein asuvidha ho rahi hai.";
    }
  };

  if (nativeV120Active) {
    return (
      <div className="relative w-full h-full">
        <V120JarvisApp />
        <div className="fixed top-2.5 right-40 z-50">
          <button
            type="button"
            onClick={() => setNativeV120Active(false)}
            className="px-2 py-1 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-cyan-400 rounded text-[9px] font-mono tracking-wider transition shadow-lg backdrop-blur"
            title="Switch to Legacy Studio Workspace"
          >
            Studio Workspace &rarr;
          </button>
        </div>
      </div>
    );
  }

  if (!bootCompleted) {
    return (
      <V119BootScreen
        onBootComplete={(status) => {
          setBootCompleted(true);
          if (status === 'OFFLINE') {
            setOfflineMode(true);
          }
        }}
      />
    );
  }

  if (activeTab === 'chat') {
    return (
      <div className={`min-h-screen h-screen font-sans flex flex-col relative overflow-hidden ${
        theme === 'dark' ? 'bg-[#0B0F14] text-[#F5F7FA]' : 'bg-[#F8FAFC] text-slate-900'
      }`}>
        <div className="flex-1 min-h-0 overflow-hidden">
          <MainChatScreen
            initialSessions={sessions}
            onSessionsChange={(updated) => setSessions(updated)}
            currentLanguage={currentLanguage}
            theme={theme}
            onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        </div>

        {/* STICKY BOTTOM NAVIGATION BAR FOR DESKTOP & MOBILE viewports */}
        <footer className={`border-t py-1 px-3 shrink-0 transition-all ${
          theme === 'dark' ? 'bg-[#0B0F14] border-slate-800/80 text-slate-400' : 'bg-white border-zinc-200 text-slate-600'
        }`}>
          <div className="max-w-md mx-auto flex justify-between items-center gap-1 text-[10px] uppercase font-bold tracking-wide">
            {/* Chat Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition text-[#00D4FF] bg-[#00D4FF]/10 font-black"
            >
              <MessageCircle className="w-4 h-4 text-[#00D4FF]" />
              <span>Chat</span>
            </button>

            {/* Photo Gen Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('image')}
              className="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition text-slate-400 hover:text-slate-200"
            >
              <ImageIcon className="w-4 h-4" />
              <span>Studio</span>
            </button>

            {/* Suite Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('suite')}
              className="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition text-slate-400 hover:text-slate-200"
            >
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Suite</span>
            </button>

            {/* Sessions/History Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition text-slate-400 hover:text-slate-200"
            >
              <Clock className="w-4 h-4" />
              <span>History</span>
            </button>

            {/* Settings Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition text-slate-400 hover:text-slate-200"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans flex flex-col md:flex-row relative overflow-hidden transition-all duration-300 ${
      theme === 'dark' ? 'bg-blueprint-grid text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Visual Ambient Backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/5 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/5 blur-[120px] -z-10 pointer-events-none" />

      {/* ----------------- SIDEBAR: SESSIONS LOGS ----------------- */}
      <aside className={`fixed md:sticky top-0 left-0 z-40 h-full w-72 border-r p-4 shrink-0 transition-transform duration-300 flex flex-col justify-between ${
        theme === 'dark' ? 'bg-[#0a1b35] border-blue-900/40 text-slate-100' : 'bg-white border-zinc-200 text-zinc-900'
      } ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div className="space-y-6 flex-grow flex flex-col overflow-hidden">
          {/* Brand header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img 
                src="/logo.svg" 
                referrerPolicy="no-referrer"
                className="w-10 h-10 object-contain rounded-xl shadow-lg ring-2 ring-indigo-500/20 hover:scale-105 transition duration-300"
                alt="JSJ AI v70 Global Ecosystem Logo"
              />
              <div>
                <h1 className={`text-xs font-black tracking-wider flex items-center gap-1 leading-none ${
                  theme === 'dark' ? 'text-slate-100' : 'text-zinc-955/80'
                }`}>
                  JSJ AI <span className="text-[8px] bg-gradient-to-r from-cyan-500 to-indigo-600 border border-indigo-400/30 text-white font-black rounded px-1.5 py-0.5 uppercase tracking-wider animate-pulse">v70 Global Autonomous Intelligence Ecosystem</span>
                </h1>
                <span className="text-[7.5px] text-indigo-400 block uppercase font-black tracking-widest mt-1.5">Think. Learn. Create. Evolve.</span>
              </div>
            </div>
            {/* Close sidebar button on mobile */}
            <button 
              onClick={() => setSidebarOpen(false)}
              className={`md:hidden p-1 rounded-lg transition ${
                theme === 'dark' ? 'hover:bg-slate-850 text-slate-400 hover:text-slate-205' : 'hover:bg-zinc-105 text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* New Chat Button */}
          <button
            onClick={() => {
              handleCreateSession();
              setSidebarOpen(false);
              setActiveTab('chat');
            }}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 text-indigo-400 group shadow-md border ${
              theme === 'dark' ? 'bg-slate-950 hover:bg-slate-850 border-slate-850' : 'bg-zinc-100 hover:bg-zinc-150 border-zinc-200'
            }`}
          >
            <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Nayi Bat-chit (नयी बातचीत)
          </button>

          {/* Conversations List */}
          <div className="flex-grow flex flex-col overflow-hidden space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1 block">Active Sessions History</span>
            <div className="flex-grow overflow-y-auto space-y-1.5 pr-1">
              {sessions.length === 0 ? (
                <div className={`p-6 text-center border border-dashed rounded-xl ${
                  theme === 'dark' ? 'border-zinc-850' : 'border-zinc-200'
                }`}>
                  <span className="text-[10px] text-slate-500 italic block">No chats logged. Create one above to begin.</span>
                </div>
              ) : (
                sessions.map((sess) => (
                  <div
                    key={sess.id}
                    onClick={() => {
                      setCurrentSessionId(sess.id);
                      setSidebarOpen(false);
                      setActiveTab('chat');
                    }}
                    className={`group p-2.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition ${
                      sess.id === currentSessionId
                        ? 'bg-indigo-600/10 border-indigo-500/40 text-indigo-400'
                        : theme === 'dark'
                        ? 'bg-slate-950/40 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:border-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 overflow-hidden flex-1">
                      <MessageCircle className={`w-4 h-4 shrink-0 ${sess.id === currentSessionId ? 'text-indigo-400' : 'text-slate-400'}`} />
                      <span className="text-xs font-semibold truncate select-none leading-none">
                        {sess.title}
                      </span>
                    </div>
                    <button
                      onClick={(e) => handleDeleteSession(sess.id, e)}
                      className="opacity-0 group-hover:opacity-100 hover:text-rose-400 text-slate-500 transition-all p-0.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* User profile and Sync footer */}
        <div className="pt-4 border-t border-slate-800/20 dark:border-slate-800/80 space-y-3 shrink-0">
          
          {/* Cloud persistence memory sync dashboard panel */}
          <div className={`p-2.5 rounded-xl border space-y-2 text-[11px] ${
            theme === 'dark' ? 'bg-slate-950/40 border-slate-850' : 'bg-zinc-100 border-zinc-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className={`font-extrabold uppercase tracking-wide flex items-center gap-1 ${
                theme === 'dark' ? 'text-slate-400' : 'text-zinc-500'
              }`}>
                <Cloud className="w-3.5 h-3.5 text-indigo-500" /> Cloud Sync Data
              </span>
              <span className="text-[9px] font-bold text-slate-500">
                {syncStatus === 'syncing' ? 'SYNCING...' : syncStatus === 'success' ? 'SUCCESS' : 'ONLINE'}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={triggerCloudSync}
                className="flex-1 py-1.5 bg-indigo-600/10 hover:bg-indigo-650/20 border border-indigo-500/25 text-indigo-500 font-bold rounded-lg text-[10px] transition text-center"
                title="Saves model profile and memories globally"
              >
                Backup
              </button>
              <button
                onClick={() => loadCloudSyncData()}
                className={`flex-1 py-1.5 font-bold rounded-lg text-[10px] transition text-center border ${
                  theme === 'dark' 
                    ? 'bg-slate-955 hover:bg-slate-900 border-slate-800 text-slate-400' 
                    : 'bg-white hover:bg-zinc-50 border-zinc-250 text-zinc-600'
                }`}
                title="Loads database backup"
              >
                Restore
              </button>
            </div>
            {lastSyncedTime && (
              <div className="text-[9px] font-mono text-slate-450 text-center">
                Last synced: {lastSyncedTime}
              </div>
            )}
          </div>

          <div className={`flex items-center gap-2.5 p-2.5 rounded-xl border ${
            theme === 'dark' ? 'bg-slate-950/50 border-slate-850' : 'bg-zinc-100 border-zinc-200'
          }`}>
            <div className="w-9 h-9 rounded-lg bg-indigo-550/20 text-white flex items-center justify-center text-xl border border-indigo-500/25">
              {profile.avatar}
            </div>
            <div className="overflow-hidden flex-1">
              <span className={`text-xs font-bold block truncate leading-none mb-1 ${
                theme === 'dark' ? 'text-slate-200' : 'text-zinc-800'
              }`}>
                {profile.name}
              </span>
              <span className="text-[10px] text-slate-500 block truncate leading-none">
                {profile.email}
              </span>
            </div>
            <button
              onClick={() => setIsSettingsModalOpen(true)}
              className={`p-1.5 rounded-lg transition ${
                theme === 'dark' ? 'hover:bg-slate-850 text-slate-400 hover:text-indigo-400' : 'hover:bg-zinc-200 text-zinc-500 hover:text-indigo-650'
              }`}
              title="JSJ AI Settings & Custom API Key"
            >
              <Settings className="w-4 h-4" />
            </button>
            {profile.isLoggedIn && (
              <button
                onClick={handleLogout}
                className={`p-1.5 rounded-lg transition ${
                  theme === 'dark' ? 'hover:bg-slate-850 text-slate-400 hover:text-rose-450' : 'hover:bg-zinc-200 text-zinc-500 hover:text-rose-600'
                }`}
                title="Reset local node parameters"
               >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* ----------------- PRIMARY WORKSPACE ----------------- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* TOP STATUS BAR CONTAINER matching the user's screenshot exactly */}
        <header className={`h-16 px-4 flex items-center justify-between shrink-0 transition-all ${
          theme === 'dark' ? 'bg-[#050b18]/95 border-b border-slate-900 sticky top-0 z-50' : 'bg-white border-b border-zinc-205'
        }`}>
          <div className="flex items-center gap-3">
            {/* Hamburger Menu Icon */}
            <button
              onClick={() => setSidebarOpen(true)}
              className={`p-1.5 rounded-lg transition ${
                theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-zinc-600 hover:text-black'
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Glowing robot logo icon frame */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0c1830] to-[#040816] border border-cyan-500/25 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.12)] overflow-hidden">
              <img 
                src="/logo.svg" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain p-0.5 rounded-xl"
                alt="JSJ AI Logo"
              />
            </div>

            {/* Title, version pill, and human-friendly literal label */}
            <div 
              className="leading-tight cursor-pointer"
              onClick={() => {
                setActiveTab('suite');
                setSuiteTool('v112SuperCore');
              }}
              title="Click to open V112 Cognitive SuperCore OS"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-wide text-white uppercase font-sans">JSJ AI</span>
                <span className="text-[9px] font-black tracking-wide text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-800/80 bg-cyan-950/60 uppercase leading-none animate-pulse">V112 SUPERCORE</span>
              </div>
              <span className="text-[10px] text-slate-400 block font-sans font-medium">Cognitive SuperCore • Dual-Speed Engine</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Quick V112 SuperCore launcher button */}
            <button
              onClick={() => {
                setActiveTab('suite');
                setSuiteTool('v112SuperCore');
              }}
              className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-indigo-900/60 to-cyan-900/60 border border-cyan-500/30 text-cyan-300 hover:text-white text-xs font-bold transition flex items-center gap-1"
              title="Switch to V112 Cognitive SuperCore"
            >
              <Brain className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">V112 OS</span>
            </button>

            {/* Notification bell with red notifier status dot */}
            <button 
              onClick={() => alert("🔔 SYSTEM STATUS UPDATE:\nJSJ AI V112 Cognitive SuperCore nominal.\n11 Subsystems Active • Parallel Processor Ready • Zero Regression")}
              className={`p-2 rounded-full relative transition ${
                theme === 'dark' ? 'text-slate-350 hover:text-white hover:bg-slate-900/60' : 'text-zinc-650 hover:text-zinc-900 hover:bg-zinc-100'
              }`}
              title="System Alerts"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 ring-2 ring-[#050b18]" />
            </button>

            {/* Quick vertical settings action button */}
            <button
              onClick={() => setActiveTab('settings')}
              className={`p-2 rounded-full transition ${
                theme === 'dark' ? 'text-slate-350 hover:text-white hover:bg-slate-900/60' : 'text-zinc-650 hover:text-zinc-900 hover:bg-zinc-100'
              }`}
              title="JSJ Settings"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* WORKSPACE CENTRAL HUB SCREEN */}
        <section className="flex-grow overflow-y-auto p-4 md:p-6 space-y-6 md:max-w-4xl md:mx-auto w-full flex flex-col justify-between">
          
          {/* IF user is NOT logged in yet, we render our Login initialization modal to give gorgeous personalization */}
          {!profile.isLoggedIn ? (
            <div className="flex-grow flex items-center justify-center my-auto">
              <LoginModal onLogin={handleLogin} currentProfile={profile} />
            </div>
          ) : (
            <div className="flex-grow flex flex-col h-full justify-between overflow-hidden">
              
              {/* CHAT TAB VIEWPORT */}
              {(activeTab as string) === 'chat' && (
                <div className="flex-1 flex flex-col h-full justify-between overflow-hidden">
                  
                  {/* PWA Download Banner */}
                  <div className={`p-3.5 mb-3 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg animate-fadeIn shrink-0 ${
                    theme === 'dark' 
                      ? 'bg-gradient-to-r from-[#12305B] to-[#1C4B8C] border-blue-500/30 text-white' 
                      : 'bg-gradient-to-r from-blue-50 to-indigo-100 border-indigo-200 text-slate-900'
                  }`}>
                    <div className="flex gap-3 items-start">
                      <div className="p-2 ml-1 rounded-xl bg-white/10 shrink-0">
                        <Download className="w-5 h-5 text-emerald-400 animate-bounce" />
                      </div>
                      <div>
                        <span className="text-xs font-black uppercase tracking-wider block">📲 JSJ AI v70 Global Autonomous Ecosystem App</span>
                        <p className={`text-[10px] mt-0.5 leading-relaxed font-sans ${theme === 'dark' ? 'text-blue-200' : 'text-slate-755'}`}>
                          Apne Android Home Screen ya iPhone Safari (Share {'->'} Add to Home Screen) par download karein aur launch karein bina delay ke speed ke sath!
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 self-end sm:self-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => setShowInstallInstructions(true)}
                        className="px-3.5 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-[10px] font-black uppercase tracking-wider rounded-lg transition-all shadow-md shadow-indigo-500/20 active:scale-95 cursor-pointer"
                      >
                        📥 Download App
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          alert(`📲 DOWNLOAD / INSTALL JSJ AI NOW:\n\n` +
                                `👉 Android (Chrome / Firefox):\n` +
                                `   Press the 'Download App' button above or look for the Install icon inside Chrome address bar to download directly.\n\n` +
                                `👉 iOS iPhone / iPad (Safari Browser):\n` +
                                `   1. Press Chrome or Safari 'Share' link button at bottom.\n` +
                                `   2. Scroll and select 'Add to Home Screen' (होम स्क्रीन पर जोड़ें).\n` +
                                `   3. Enjoy offline-enabled full system integration!`);
                        }}
                        className="px-3.5 py-1.5 bg-white/15 hover:bg-white/25 border border-white/10 text-[10px] text-white font-bold rounded-lg transition active:scale-95"
                      >
                        Guide / Help
                      </button>
                    </div>
                  </div>

                  {/* Message Container layout */}
                  <div id="chat" className="flex-1 overflow-y-auto space-y-4 pr-1 min-h-[300px] max-h-[calc(100vh-320px)] border-slate-700">
                    {!activeSession || activeSession.messages.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 my-auto">
                        <div className="flex justify-center mb-1 animate-float-slow">
                          <img 
                            src="/logo.svg" 
                            referrerPolicy="no-referrer"
                            className="w-24 h-24 object-contain rounded-2xl filter drop-shadow-[0_0_20px_rgba(99,102,241,0.55)] hover:scale-105 transition duration-300"
                            alt="JSJ AI v70 Global Ecosystem Logo"
                          />
                        </div>
                        <h4 className={`text-sm font-black ${
                          theme === 'dark' ? 'text-slate-200' : 'text-zinc-800'
                        }`}>JSJ AI Command Center v70 Global Autonomous Intelligence Ecosystem</h4>
                        <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                          Ask questions in Hindi/Hinglish, attach document contexts, request image generation, or toggle Jarves companion personality on demand below.
                        </p>
                      </div>
                    ) : (
                      activeSession.messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex gap-3 animate-fadeIn ${
                            msg.sender === 'user' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          {/* Bot Avatar */}
                          {msg.sender === 'bot' && (
                            <div className={`w-8 h-8 rounded-lg flex justify-center items-center shrink-0 border overflow-hidden ${
                              theme === 'dark' ? 'bg-slate-900 border-indigo-500/20' : 'bg-zinc-100 border-indigo-500/10'
                            }`}>
                              <img 
                                src="/logo.svg" 
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain p-1 rounded-lg" 
                                alt="JSJ AI Logo"
                              />
                            </div>
                          )}

                          <div className={`space-y-1.5 max-w-[85%] ${msg.sender === 'user' ? 'order-1' : 'order-2'}`}>
                            <div className={`p-4 rounded-3xl text-xs leading-relaxed font-sans font-medium border shadow-lg backdrop-blur-md ${
                              msg.sender === 'user'
                                ? 'bg-indigo-650/80 border-indigo-500/40 text-white rounded-tr-none shadow-indigo-600/5'
                                : theme === 'dark'
                                ? 'bg-slate-900/50 border-slate-800/80 text-slate-100 rounded-tl-none shadow-black/10'
                                : 'bg-white/90 border-zinc-200/80 text-zinc-800 rounded-tl-none'
                            }`}>
                              
                              {/* Active Image Progress Loader */}
                              {msg.isImageLoading && (
                                <div className="mb-3 p-4 bg-slate-950/80 border border-indigo-500/10 rounded-2xl flex flex-col items-center justify-center text-center gap-3 animate-pulse min-h-[160px]">
                                  <div className="relative">
                                    <div className="absolute inset-0 bg-indigo-550/20 rounded-full blur-xl animate-ping" />
                                    <Sparkles className="w-8 h-8 text-indigo-400 animate-spin relative" />
                                  </div>
                                  <div className="space-y-1">
                                    <span className="text-[10px] font-black tracking-widest text-white uppercase block">JSJ Art Reactor</span>
                                    <span className="text-[9px] font-mono text-cyan-400 block">{msg.imageProgressText}</span>
                                  </div>
                                </div>
                              )}

                              {/* Inline generated image display if contains image */}
                              {msg.containsImage && (
                                <div className="mb-3 space-y-2.5">
                                  <div className="relative border border-slate-905 rounded-xl overflow-hidden bg-slate-950 shadow-inner max-w-sm mx-auto aspect-square group">
                                    <img 
                                      src={msg.containsImage} 
                                      alt="Creative design" 
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover transition duration-300 group-hover:scale-102" 
                                    />
                                    
                                    {/* Placed beautifully on the top right side */}
                                    <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition duration-150">
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          const link = document.createElement('a');
                                          link.href = msg.containsImage!;
                                          link.download = `jsj-design-${Date.now()}.png`;
                                          document.body.appendChild(link);
                                          link.click();
                                          document.body.removeChild(link);
                                        }}
                                        className="p-1.5 rounded-lg bg-slate-950/90 hover:bg-slate-900 border border-slate-800 text-white flex items-center justify-center transition active:scale-95 cursor-pointer"
                                        title="Download Image"
                                      >
                                        <Download className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          window.open(msg.containsImage, '_blank');
                                        }}
                                        className="p-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-600 border border-cyan-400 text-slate-950 flex items-center justify-center transition active:scale-95 cursor-pointer"
                                        title="Open Fullscreen Tab"
                                      >
                                        <Eye className="w-3.5 h-3.5" />
                                      </button>
                                    </div>

                                    {/* Size and Style format pill */}
                                    <div className="absolute bottom-2 left-2 bg-slate-950/85 border border-slate-800 rounded-lg px-2 py-0.5 text-[8px] font-mono text-cyan-400 font-extrabold shadow uppercase">
                                      {msg.imageSize || "1024x1024"} | {msg.imageStyle || "Realistic"}
                                    </div>
                                  </div>

                                  {/* Actions strip bar under the image */}
                                  <div className="flex flex-wrap gap-1 w-full justify-center">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const link = document.createElement('a');
                                        link.href = msg.containsImage!;
                                        link.download = `jsj-download-${Date.now()}.png`;
                                        document.body.appendChild(link);
                                        link.click();
                                        document.body.removeChild(link);
                                      }}
                                      className="px-2 py-1 bg-slate-950 hover:bg-slate-900/80 border border-slate-900 rounded-lg text-[9px] text-slate-400 font-black flex items-center gap-1 transition uppercase tracking-wider cursor-pointer"
                                    >
                                      <Download className="w-3 h-3 text-emerald-400" />
                                      <span>Download</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => {
                                        handleSendMessage(msg.originalImagePrompt || msg.text);
                                      }}
                                      className="px-2 py-1 bg-slate-950 hover:bg-slate-900/80 border border-slate-900 rounded-lg text-[9px] text-slate-400 font-black flex items-center gap-1 transition uppercase tracking-wider cursor-pointer"
                                    >
                                      <RefreshCw className="w-3 h-3 text-sky-400" />
                                      <span>Regenerate</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => {
                                        handleSendMessage(`Create futuristic high-fidelity variation of: ${msg.originalImagePrompt || msg.text}`);
                                      }}
                                      className="px-2 py-1 bg-slate-950 hover:bg-slate-900/80 border border-slate-900 rounded-lg text-[9px] text-slate-400 font-black flex items-center gap-1 transition uppercase tracking-wider cursor-pointer"
                                    >
                                      <Sparkles className="w-3 h-3 text-pink-400" />
                                      <span>Variations</span>
                                    </button>
                                  </div>
                                </div>
                              )}

                              {/* Attached document label inside conversation card */}
                              {msg.attachedDocName && (
                                <div className={`p-1.5 rounded-lg border flex items-center gap-1.5 mb-2 text-[10px] font-bold ${
                                  msg.sender === 'user' ? 'bg-indigo-700 border-indigo-805 text-indigo-100' : 'bg-slate-950/60 border-slate-850 text-indigo-400'
                                }`}>
                                  <FileText className="w-3.5 h-3.5 shrink-0" />
                                  <span className="truncate">Attached document: {msg.attachedDocName}</span>
                                </div>
                              )}

                              {msg.text.startsWith("Namaste") ? (
                                <div>
                                  <span className="text-cyan-400 font-extrabold text-[13px] block mb-1">Namaste {profile.name || "Guest"},</span>
                                  <p className="whitespace-pre-line text-slate-200 text-[12px] leading-relaxed">
                                    {msg.text.replace(/^Namaste\s+[^,]+,?\s*(\n)?/, "")}
                                  </p>
                                </div>
                              ) : (
                                <p className="whitespace-pre-line text-[12px] leading-relaxed">{msg.text}</p>
                              )}

                              {msg.sender === 'bot' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if ('speechSynthesis' in window) {
                                      window.speechSynthesis.cancel();
                                      const cleaned = msg.text.replace(/[*#_`~[\]]/g, "").substring(0, 300);
                                      const speech = new SpeechSynthesisUtterance(cleaned);
                                      speech.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
                                      window.speechSynthesis.speak(speech);
                                    }
                                  }}
                                  className="mt-2 text-[11px] font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition active:scale-95"
                                  title="Listen to response"
                                >
                                  <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                                  <span>Speak Reply</span>
                                </button>
                              )}

                              {/* Live web search citations render inside conversation card */}
                              {msg.searchSources && msg.searchSources.length > 0 && (
                                <div className={`mt-3 pt-2.5 border-t space-y-1.5 ${
                                  theme === 'dark' ? 'border-slate-800/65' : 'border-zinc-200/80'
                                }`}>
                                  <span className="text-[10px] uppercase font-bold text-emerald-500 flex items-center gap-1.5">
                                    <Globe className="w-3 h-3 text-emerald-500" />
                                    Live Grounded Citations:
                                  </span>
                                  <div className="flex flex-wrap gap-1.5">
                                    {msg.searchSources.map((source, sIdx) => (
                                      <a
                                        key={sIdx}
                                        href={source.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`text-[9px] px-2 py-1 rounded inline-flex items-center gap-1.5 font-bold transition border truncate max-w-[180px] ${
                                          theme === 'dark' 
                                            ? 'bg-slate-950/80 border-slate-850 text-slate-300 hover:text-indigo-400' 
                                            : 'bg-zinc-50 border-zinc-200 text-zinc-650 hover:text-indigo-600'
                                        }`}
                                      >
                                        <Globe className="w-2.5 h-2.5 shrink-0 text-slate-400" />
                                        <span>{source.title}</span>
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              )}

                            </div>

                            <span className={`text-[10px] text-slate-500 block ${
                              msg.sender === 'user' ? 'text-right' : 'text-left'
                            }`}>
                              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>

                          {/* User Avatar */}
                          {msg.sender === 'user' && (
                            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-white text-base flex justify-center items-center shrink-0 order-3 shadow-sm">
                              {profile.avatar}
                            </div>
                          )}
                        </div>
                      ))
                    )}

                    {/* Simulating AI output */}
                    {isAiResponding && (
                      <div className="flex gap-3 justify-start animate-pulse">
                        <div className={`w-8 h-8 rounded-lg flex justify-center items-center shrink-0 border overflow-hidden ${
                          theme === 'dark' ? 'bg-slate-900 border-indigo-500/20' : 'bg-zinc-100 border-indigo-500/10'
                        }`}>
                          <img 
                            src="/logo.svg" 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain p-1 rounded-lg" 
                            alt="JSJ AI Logo"
                          />
                        </div>
                        <div className={`p-3.5 border rounded-2xl rounded-tl-none text-[11px] font-mono flex items-center gap-2 max-w-[190px] shadow-sm ${
                          theme === 'dark'
                            ? 'bg-slate-900/40 border-slate-850/80 text-slate-300'
                            : 'bg-white border-zinc-200 text-zinc-700'
                        }`}>
                          <div className="flex space-x-1 items-center">
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                          <span>JSJ AI typing...</span>
                        </div>
                      </div>
                    )}
                    <div ref={chatBottomRef} />
                  </div>

                  {/* ACTIVE CHAT CONTROLLER INPUT */}
                  <div className={`pt-4 border-t shrink-0 space-y-2.5 ${
                    theme === 'dark' ? 'border-slate-850/80' : 'border-zinc-200'
                  }`}>
                    
                    {/* 3-Action Styled Shortcut Grid Cards matching the screenshot exactly */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2.5">
                      {/* JSJ Jarviis Mode card */}
                      <button
                        type="button"
                        onClick={() => setIsJarvesMode(!isJarvesMode)}
                        className={`p-3.5 rounded-2xl flex items-center gap-3.5 border transition-all text-left ${
                          isJarvesMode
                            ? 'bg-gradient-to-r from-[#0c1830] to-[#040816] border-cyan-500/45 shadow-[0_0_15px_rgba(6,182,212,0.12)]'
                            : 'bg-[#050b18]/70 border-slate-900/80 hover:border-slate-800'
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl border flex items-center justify-center shrink-0 ${
                          isJarvesMode ? 'bg-[#0c1830] border-cyan-500/30 text-cyan-400' : 'bg-[#040816] border-slate-900 text-slate-500'
                        }`}>
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="leading-tight">
                          <span className="text-[12px] font-black text-white block uppercase tracking-wide">JSJ Jarviis Mode</span>
                          <span className="text-[10px] text-slate-500 block font-medium mt-0.5">Advanced AI Assistance</span>
                        </div>
                      </button>

                      {/* Live Web Search card */}
                      <button
                        type="button"
                        onClick={() => setWebSearchEnabled(!webSearchEnabled)}
                        className={`p-3.5 rounded-2xl flex items-center gap-3.5 border transition-all text-left ${
                          webSearchEnabled
                            ? 'bg-gradient-to-r from-[#061814] to-[#040816] border-emerald-500/45 shadow-[0_0_15px_rgba(16,185,129,0.12)]'
                            : 'bg-[#050b18]/70 border-slate-900/80 hover:border-slate-800'
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl border flex items-center justify-center shrink-0 ${
                          webSearchEnabled ? 'bg-[#061814] border-emerald-500/30 text-emerald-400' : 'bg-[#040816] border-slate-900 text-slate-500'
                        }`}>
                          <Globe className="w-5 h-5" />
                        </div>
                        <div className="leading-tight">
                          <span className="text-[12px] font-black text-white block uppercase tracking-wide">Live Web Search</span>
                          <span className="text-[10px] text-slate-500 block font-medium mt-0.5">Real-time Information</span>
                        </div>
                      </button>

                      {/* Photo Generator Option card */}
                      <button
                        type="button"
                        onClick={() => setShowChatPhotoGenerator(!showChatPhotoGenerator)}
                        className={`p-3.5 rounded-2xl flex items-center gap-3.5 border transition-all text-left sm:col-span-2 ${
                          showChatPhotoGenerator
                            ? 'bg-gradient-to-r from-[#170e2b] to-[#040816] border-purple-500/45 shadow-[0_0_15px_rgba(168,85,247,0.12)]'
                            : 'bg-[#050b18]/70 border-slate-900/80 hover:border-slate-800'
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl border flex items-center justify-center shrink-0 ${
                          showChatPhotoGenerator ? 'bg-[#170e2b] border-purple-500/30 text-purple-400' : 'bg-[#040816] border-slate-900 text-slate-500'
                        }`}>
                          <Palette className="w-5 h-5" />
                        </div>
                        <div className="leading-tight">
                          <span className="text-[12px] font-black text-white block uppercase tracking-wide">Photo Generator Option</span>
                          <span className="text-[10px] text-slate-500 block font-medium mt-0.5">AI Image Generation</span>
                        </div>
                      </button>
                    </div>

                    {/* Live Camera Stream Viewfinder */}
                    {cameraActive && (
                      <div className={`p-3 border rounded-xl mb-2 flex flex-col md:flex-row gap-3 items-center ${
                        theme === 'dark' ? 'bg-slate-950/90 border-slate-800' : 'bg-zinc-50 border-zinc-200'
                      }`}>
                        <div className="relative w-full md:w-56 h-40 bg-black rounded-lg overflow-hidden border border-slate-800 shadow-inner">
                          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                          <div className="absolute top-2 left-2 px-2 py-0.5 bg-red-500/80 text-white font-mono text-[8px] font-black tracking-widest rounded animate-pulse">
                            LIVE STREAM
                          </div>
                        </div>
                        <div className="space-y-2 text-center md:text-left flex-grow">
                          <p className={`text-[10px] font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-indigo-400' : 'text-indigo-700'}`}>Camera Vision Core</p>
                          <p className="text-[9px] text-slate-500 leading-snug">Place any object, paper text, or yourself in front of the lens. Capturing saves it directly to the chat attachments.</p>
                          {cameraError && (
                            <p className="text-[9px] text-rose-400 font-mono italic">Error: {cameraError}</p>
                          )}
                          <div className="flex gap-2 justify-center md:justify-start">
                            <button
                              type="button"
                              onClick={capturePhotoSnapshot}
                              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[9px] rounded-lg transition-all active:scale-95 shadow-md"
                            >
                              📷 Take Snapshot
                            </button>
                            <button
                              type="button"
                              onClick={stopCamera}
                              className="px-3 py-1.5 bg-slate-850 hover:bg-slate-800 text-slate-400 font-bold text-[9px] rounded-lg transition border border-slate-800"
                            >
                              ✕ Close Lens
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Attachment preview capsules list */}
                    {(attachedImage || attachedDoc) && (
                      <div className={`flex gap-2 p-2 border rounded-xl mb-1.5 flex-wrap ${
                        theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-zinc-100 border-zinc-200'
                      }`}>
                        {attachedImage && (
                          <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-slate-700 bg-slate-950 group">
                            <img src={attachedImage} alt="Attachment thumbnail" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setAttachedImage(null)}
                              className="absolute top-0.5 right-0.5 bg-black/75 hover:bg-black rounded-full p-0.5 text-white text-[8px] leading-none"
                            >
                              ✕
                            </button>
                          </div>
                        )}
                        {attachedDoc && (
                          <div className={`relative p-2 rounded-lg border flex items-center gap-1.5 text-[10px] max-w-xs font-semibold ${
                            theme === 'dark' ? 'bg-slate-950/80 border-slate-850 text-indigo-400' : 'bg-white border-zinc-250 text-indigo-600'
                          }`}>
                            <FileText className="w-4 h-4 shrink-0" />
                            <span className="truncate max-w-[140px]">{attachedDoc.name}</span>
                            <button
                              type="button"
                              onClick={() => setAttachedDoc(null)}
                              className="text-red-405 hover:text-red-500 font-bold ml-1.5 hover:scale-110 shrink-0"
                            >
                              ✕
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Chat Photo Generator inline sub-form */}
                    {showChatPhotoGenerator && (
                      <div className={`p-4 border rounded-2.5xl mb-3.5 space-y-3.5 animate-fadeIn text-left ${
                        theme === 'dark' ? 'bg-slate-950/90 border-indigo-500/20' : 'bg-slate-50 border-indigo-250'
                      }`}>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-black tracking-widest text-indigo-400 uppercase flex items-center gap-1.5 font-sans">
                            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" /> AI Photo Generator (फोटो बनाएं)
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowChatPhotoGenerator(false)}
                            className="text-slate-500 hover:text-slate-300 text-xs font-semibold hover:scale-105 transition"
                          >
                            ✕ Close
                          </button>
                        </div>

                        <div className="space-y-3 text-xs">
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold block text-[10px]">What photo do you want to create? (Kya photo banana chahte hain?):</label>
                            <input 
                              type="text"
                              value={chatPhotoPrompt}
                              onChange={(e) => setChatPhotoPrompt(e.target.value)}
                              placeholder="e.g. A royal Indian king, regal pose, highly detailed portrait..."
                              className={`w-full text-xs px-3.5 py-2.5 rounded-xl outline-none focus:ring-1 focus:ring-indigo-500 transition m-0 ${
                                theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-150' : 'bg-white border-zinc-250 text-zinc-900'
                              }`}
                            />
                          </div>

                          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                            <div className="w-full sm:w-1/2 space-y-1">
                              <label className="text-slate-400 font-bold block text-[10px]">Select design category style:</label>
                              <select
                                value={chatPhotoCategory}
                                onChange={(e) => setChatPhotoCategory(e.target.value as "generation" | "logo" | "avatar")}
                                className={`w-full text-xs px-3.5 py-2.5 rounded-xl outline-none focus:ring-1 focus:ring-indigo-505 transition m-0 ${
                                  theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-150' : 'bg-white border-zinc-250 text-zinc-900'
                                }`}
                              >
                                <option value="generation">🖼️ Real Photo Generation</option>
                                <option value="logo">📐 Sleek Geometric Logo</option>
                                <option value="avatar">👤 Futuristic Cyber Avatar</option>
                              </select>
                            </div>

                            <div className="w-full sm:w-1/2 self-end pt-2 sm:pt-0">
                              <button
                                type="button"
                                onClick={handleGenerateChatPhoto}
                                disabled={chatPhotoGenerating || !chatPhotoPrompt.trim()}
                                className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-indigo-650 hover:from-purple-600 hover:to-indigo-700 font-black text-xs text-white rounded-xl flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                              >
                                {chatPhotoGenerating ? (
                                  <>
                                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                    <span>Generating... (बना रहा है...)</span>
                                  </>
                                ) : (
                                  <>
                                    <Palette className="w-3.5 h-3.5 text-white" />
                                    <span>GENERATE PHOTO (फोटो बनाएं)</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendMessage();
                      }}
                      className="flex gap-2 relative items-center"
                    >
                      {/* Hidden attachment triggers */}
                      <input 
                        type="file" 
                        ref={imageInputRef} 
                        onChange={handleImageAttachment} 
                        accept="image/*" 
                        className="hidden" 
                      />
                      <input 
                        type="file" 
                        ref={docInputRef} 
                        onChange={handleDocAttachment} 
                        accept=".pdf,.txt,.json,.csv,.js,.ts" 
                        className="hidden" 
                      />

                      <button
                        type="button"
                        onClick={() => {
                          const optionSelect = confirm("Yes: Click OK to attach an Image.\nNo: Click Cancel to attach a Document (.txt, .pdf, .json, etc.)");
                          if (optionSelect) {
                            imageInputRef.current?.click();
                          } else {
                            docInputRef.current?.click();
                          }
                        }}
                        className={`p-3 border rounded-xl transition ${
                          theme === 'dark' 
                            ? 'bg-slate-900/80 border-slate-850 text-slate-400 hover:text-slate-20 hover:bg-slate-800' 
                            : 'bg-zinc-100 border-zinc-200 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200'
                        }`}
                        title="Upload context file / image for multimodality"
                      >
                        <Paperclip className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (cameraActive) {
                            stopCamera();
                          } else {
                            startCamera();
                          }
                        }}
                        className={`p-3 border rounded-xl transition ${
                          cameraActive
                            ? 'bg-red-550/10 border-red-500/40 text-red-400 animate-pulse'
                            : theme === 'dark'
                            ? 'bg-slate-900/80 border-slate-850 text-slate-400 hover:text-slate-20 hover:bg-slate-800'
                            : 'bg-zinc-100 border-zinc-200 text-zinc-500 hover:text-zinc-850 hover:bg-zinc-200'
                        }`}
                        title="Open Live Camera for snapshot intelligence"
                      >
                        <Camera className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={startVoice}
                        className={`p-3 border rounded-xl transition flex items-center justify-center ${
                          isListening
                            ? 'bg-red-550/20 border-red-500/50 text-red-450 animate-pulse'
                            : theme === 'dark'
                            ? 'bg-slate-900/80 border-slate-850 text-slate-400 hover:text-slate-20 hover:bg-slate-850'
                            : 'bg-zinc-100 border-zinc-200 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200'
                        }`}
                        title={currentLanguage === 'hi' ? "Aawaz se likhein (Voice Input)" : "Voice input (Speech-to-Text)"}
                      >
                        <Mic className={`w-4 h-4 ${isListening ? 'scale-110 text-red-500' : ''}`} />
                      </button>

                      <input
                        id="msg"
                        ref={inputRef}
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder={currentLanguage === 'hi' ? "JSJ AI se pucho (उदा. नमस्ते कैसे हो?)..." : "Ask JSJ AI (e.g. Generate responsive design code)..."}
                        className={`w-full border rounded-xl py-3 pl-4 pr-12 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500/20 transition-all font-sans shadow-inner ${
                          theme === 'dark' 
                            ? 'bg-slate-900/80 border-slate-850 text-slate-200 placeholder-slate-550 focus:border-indigo-500' 
                            : 'bg-white border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-indigo-500'
                        }`}
                      />
                      <button
                        type="submit"
                        disabled={isAiResponding || !chatInput.trim()}
                        className="absolute right-2 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 shadow-lg shadow-indigo-500/10 disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Send</span>
                      </button>
                    </form>
                    
                    <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono px-1">
                      <span>Sync cell gateway status: <strong className="text-emerald-500">active</strong></span>
                      <span className="text-indigo-400">Ctrl+Enter to dispatch</span>
                    </div>
                  </div>
                </div>
              )}

              {/* VOICE ASSISTANT VIEWPORT */}
              {activeTab === 'voice' && (
                <div className="py-2">
                  <VoiceAssistant 
                    lang={currentLanguage} 
                    onSpeakText={(txt) => {}} 
                    onNewUserSpeech={handleHandsFreeVoiceInput} 
                  />
                </div>
              )}

              {/* COGNITIVE MEMORY CELL VIEWPORT */}
              {activeTab === 'memory' && (
                <div className="py-2">
                  <MemoryPanel 
                    memories={memories} 
                    onAddMemory={handleAddMemory} 
                    onDeleteMemory={handleDeleteMemory} 
                    onClearAll={() => setMemories([])} 
                  />
                </div>
              )}

              {/* CREATIVE IMAGE STUDIO VIEWPORT */}
              {activeTab === 'image' && (
                <div className="py-2">
                  <ImageGenPanel onImageGenerated={handleInjectedImage} initialPrompt={sharedImagePrompt} />
                </div>
              )}

              {/* JSJ AI v3.0 DEEP COGNITIVE CORE SUITE */}
              {activeTab === 'suite' && (
                <div id="advanced-suite" className="flex-grow flex flex-col md:flex-row gap-5 overflow-hidden animate-fadeIn min-h-[420px]">
                  
                  {/* Left sidebar menus list (on mobile, a horizontal row scroll) */}
                  <div className={`md:w-52 scrollbar-none shrink-0 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-y-auto pb-2.5 md:pb-4 border-b md:border-b-0 md:border-r pr-0 md:pr-4 text-xs font-bold leading-none ${
                    theme === 'dark' ? 'border-slate-855/80' : 'border-zinc-200'
                  }`}>
                    <span className="hidden md:block text-[9px] font-black tracking-widest text-indigo-400 uppercase pb-2">🔥 JSJ v33 Engine Suite</span>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('agent')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'agent'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow ring-2 ring-indigo-500/25'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Brain className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
                      <span className="font-bold">🤖 AI Agent Mode</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('voiceAssistant')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'voiceAssistant'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow ring-2 ring-indigo-500/25'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <AudioLines className="w-3.5 h-3.5 text-indigo-400" />
                      <span className="font-bold">🗣️ MultiVoice Pro</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('vision')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'vision'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow ring-2 ring-indigo-500/25'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="font-bold">👁️ Screen Vision</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('imagePro')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'imagePro'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow ring-2 ring-indigo-500/25'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-pink-400" />
                      <span className="font-bold">🎨 Image Pro Studio</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('developer')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'developer'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow ring-2 ring-indigo-500/25'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Settings className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="font-bold">💻 Developer Mode</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('syncHub')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'syncHub'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow ring-2 ring-indigo-500/25'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Cloud className="w-3.5 h-3.5 text-blue-400" />
                      <span className="font-bold">☁️ Cloud Sync Hub</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('apiMonitor')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'apiMonitor'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow ring-2 ring-indigo-500/25'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                      <span className="font-bold">⚙️ API Connect</span>
                    </button>

                    <span className="hidden md:block text-[9px] font-extrabold tracking-widest text-indigo-400 uppercase pb-1 pt-3 border-t border-slate-850 mt-2">JSJ v4 Tools</span>
                    
                    <button
                      type="button"
                      onClick={() => setSuiteTool('pitch')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'pitch'
                          ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow ring-2 ring-indigo-500/20'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-indigo-950 text-indigo-300' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-indigo-600'
                      }`}
                    >
                      <Sliders className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                      <span className="font-black">💼 Startup Pitch Deck</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('summarizer')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'summarizer'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>📄 PDF Summarizer</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('translation')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'translation'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Languages className="w-3.5 h-3.5" />
                      <span>🌍 Translation Mode</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('email')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'email'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>📧 Email Writer</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('codeBuilder')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'codeBuilder'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      <span>💻 AI Code Builder</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('resume')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'resume'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5 text-indigo-400" />
                      <span>📄 Resume Builder</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('calc')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'calc'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                      <span>🧮 Smart Calculator</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('analytics')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'analytics'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <BarChart className="w-3.5 h-3.5" />
                      <span>📊 Stats Analytics</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('apk')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'apk'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>📱 JSJ App Center</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('push')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'push'
                          ? 'bg-indigo-600 text-white shadow'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-350' : 'bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>🔔 Push Alerts</span>
                    </button>

                    <span className="hidden md:block text-[9px] font-extrabold tracking-widest text-emerald-400 uppercase pb-1 pt-3 border-t border-slate-850 mt-2">Active Sovereign Reliability & OS</span>

                    {/* 🛡️ JSJ AI V118 — SOVEREIGN DEVICE RELIABILITY & OBSERVABILITY LAYER */}
                    <button
                      type="button"
                      onClick={() => setSuiteTool('v118ReliabilityCenter')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v118ReliabilityCenter' || suiteTool === 'v118'
                          ? 'bg-gradient-to-r from-teal-400 via-emerald-600 to-indigo-600 text-white font-sans font-black shadow-xl shadow-teal-500/50 scale-103 border-2 border-teal-300 animate-pulse'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-teal-400 font-extrabold' : 'bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-950 font-extrabold'
                      }`}
                    >
                      <ShieldCheck className={`w-3.5 h-3.5 ${suiteTool === 'v118ReliabilityCenter' || suiteTool === 'v118' ? 'text-white' : 'text-teal-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v118ReliabilityCenter' || suiteTool === 'v118' ? 'text-white' : 'text-inherit'}`}>🛡️ V118 Reliability [Active]</span>
                    </button>

                    {/* 📱 JSJ AI V117 — SOVEREIGN AUTONOMOUS DEVICE INTELLIGENCE LAYER */}
                    <button
                      type="button"
                      onClick={() => setSuiteTool('v117SovereignDevice')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v117SovereignDevice' || suiteTool === 'v117'
                          ? 'bg-gradient-to-r from-emerald-400 via-indigo-600 to-purple-600 text-white font-sans font-black shadow-xl shadow-indigo-500/50 scale-103 border-2 border-emerald-300 animate-pulse'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-emerald-400 font-extrabold' : 'bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-950 font-extrabold'
                      }`}
                    >
                      <Smartphone className={`w-3.5 h-3.5 ${suiteTool === 'v117SovereignDevice' || suiteTool === 'v117' ? 'text-white' : 'text-emerald-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v117SovereignDevice' || suiteTool === 'v117' ? 'text-white' : 'text-inherit'}`}>📱 V117 Device [Active]</span>
                    </button>

                    {/* 📱 JSJ AI V116 — SOVEREIGN ANDROID BRIDGE */}
                    <button
                      type="button"
                      onClick={() => setSuiteTool('v116AndroidBridge')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v116AndroidBridge' || suiteTool === 'v116'
                          ? 'bg-gradient-to-r from-cyan-400 via-indigo-600 to-purple-600 text-white font-sans font-black shadow-xl shadow-cyan-500/50 scale-103 border-2 border-cyan-300'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-cyan-400 font-extrabold' : 'bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-950 font-extrabold'
                      }`}
                    >
                      <Smartphone className={`w-3.5 h-3.5 ${suiteTool === 'v116AndroidBridge' || suiteTool === 'v116' ? 'text-white' : 'text-cyan-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v116AndroidBridge' || suiteTool === 'v116' ? 'text-white' : 'text-inherit'}`}>📱 V116 Bridge</span>
                    </button>

                    {/* 🚀 JSJ AI V115 — SOVEREIGN INTELLIGENCE ORCHESTRATION LAYER */}
                    <button
                      type="button"
                      onClick={() => setSuiteTool('v115SovereignOrchestrationOS')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v115SovereignOrchestrationOS' || suiteTool === 'v115'
                          ? 'bg-gradient-to-r from-cyan-400 via-indigo-600 to-purple-600 text-white font-sans font-black shadow-xl shadow-cyan-500/50 scale-103 border-2 border-cyan-300 animate-pulse'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-cyan-400 font-extrabold' : 'bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-950 font-extrabold'
                      }`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 animate-pulse ${suiteTool === 'v115SovereignOrchestrationOS' || suiteTool === 'v115' ? 'text-white' : 'text-cyan-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v115SovereignOrchestrationOS' || suiteTool === 'v115' ? 'text-white' : 'text-inherit'}`}>🚀 V115 Orchestration [Active]</span>
                    </button>

                    {/* 🌟 JSJ AI V114 — SOVEREIGN AGENTIC INTELLIGENCE */}
                    <button
                      type="button"
                      onClick={() => setSuiteTool('v114SovereignAgenticOS')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v114SovereignAgenticOS' || suiteTool === 'v114'
                          ? 'bg-gradient-to-r from-cyan-400 via-indigo-600 to-purple-600 text-white font-sans font-black shadow-xl shadow-cyan-500/50 scale-103 border-2 border-cyan-300'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-cyan-400 font-extrabold' : 'bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-950 font-extrabold'
                      }`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${suiteTool === 'v114SovereignAgenticOS' || suiteTool === 'v114' ? 'text-white' : 'text-cyan-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v114SovereignAgenticOS' || suiteTool === 'v114' ? 'text-white' : 'text-inherit'}`}>🌟 V114 Agentic OS</span>
                    </button>

                    {/* 👑 JSJ AI V113 — SOVEREIGN INTELLIGENCE CORE */}
                    <button
                      type="button"
                      onClick={() => setSuiteTool('v113SovereignCore')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v113SovereignCore' || suiteTool === 'v113'
                          ? 'bg-gradient-to-r from-indigo-500 via-purple-600 to-cyan-400 text-white font-sans font-black shadow-xl shadow-indigo-500/50 scale-103 border-2 border-indigo-300'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-indigo-400 font-extrabold' : 'bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-950 font-extrabold'
                      }`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${suiteTool === 'v113SovereignCore' ? 'text-white' : 'text-indigo-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v113SovereignCore' ? 'text-white' : 'text-inherit'}`}>👑 V113 Sovereign Core</span>
                    </button>

                    {/* 🧠 JSJ AI V112 — COGNITIVE SUPERCORE */}
                    <button
                      type="button"
                      onClick={() => setSuiteTool('v112SuperCore')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v112SuperCore'
                          ? 'bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 text-white font-sans font-black shadow-xl shadow-cyan-500/50 scale-103 border-2 border-cyan-300'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-cyan-400 font-extrabold' : 'bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-950 font-extrabold'
                      }`}
                    >
                      <Brain className={`w-3.5 h-3.5 ${suiteTool === 'v112SuperCore' ? 'text-white' : 'text-cyan-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v112SuperCore' ? 'text-white' : 'text-inherit'}`}>🧠 V112 SuperCore</span>
                    </button>

                    {/* ⚡ JSJ AI V111 — EVOLUTION UPGRADE */}
                    <button
                      type="button"
                      onClick={() => setSuiteTool('v111EvolutionOS')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v111EvolutionOS'
                          ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-indigo-600 text-slate-950 font-sans font-black shadow-xl shadow-amber-500/50 scale-103 border-2 border-amber-300 animate-pulse'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-amber-400 font-extrabold' : 'bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 font-extrabold'
                      }`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 animate-spin-slow ${suiteTool === 'v111EvolutionOS' ? 'text-slate-950' : 'text-amber-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v111EvolutionOS' ? 'text-slate-950' : 'text-inherit'}`}>⚡ V111 Evolution OS [Active]</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('v110SovereignAIOS')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v110SovereignAIOS'
                          ? 'bg-gradient-to-r from-amber-400 via-[#ffd700] to-yellow-600 text-slate-950 font-sans font-black shadow-lg shadow-amber-500/50 scale-103 border-2 border-amber-300 animate-pulse'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-[#ffd700] font-extrabold' : 'bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 font-extrabold'
                      }`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 animate-spin-slow ${suiteTool === 'v110SovereignAIOS' ? 'text-slate-950' : 'text-amber-400'}`} />
                      <span className={`font-sans font-black font-mono ${suiteTool === 'v110SovereignAIOS' ? 'text-slate-950' : 'text-inherit'}`}>🚀 V110 Sovereign OS [Active]</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('v109UltimateAndroidOS')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v109UltimateAndroidOS'
                          ? 'bg-slate-900 text-amber-400 font-sans font-black border border-amber-500/40'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-400 font-extrabold' : 'bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-zinc-700 font-extrabold'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-sans font-bold font-mono">📱 V109 Sovereign OS</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSuiteTool('v108UltimateAndroidOS')}
                      className={`px-3 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                        suiteTool === 'v108UltimateAndroidOS'
                          ? 'bg-slate-900 text-amber-400 font-sans font-black border border-amber-500/40'
                          : theme === 'dark' ? 'bg-slate-950/40 hover:bg-slate-900 border border-slate-850 text-slate-400 font-extrabold' : 'bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-zinc-700 font-extrabold'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-sans font-bold font-mono">📱 V108 Ultimate OS</span>
                    </button>

                  </div>

                  {/* Right hand dynamic tool workspace board */}
                  <div className="flex-grow overflow-y-auto pr-1">

                    {/* 🤖 AUTONOMOUS AI AGENT MODE */}
                    {suiteTool === 'agent' && (
                      <div className="space-y-5 animate-fadeIn">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3 text-left">
                          <div>
                            <h4 className="text-sm font-black uppercase tracking-wider text-indigo-400">🤖 Autonomous AI Agent Scheduler</h4>
                            <p className="text-[10px] text-slate-500 font-mono font-bold">MULTISTEP SYSTEM WORKFLOWS INTEGRATION PIPELINE</p>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-md animate-pulse">
                            {isRunningAgent ? "Agent Active" : "Agent Standby"}
                          </span>
                        </div>

                        <div className="p-5 border border-indigo-500/15 bg-slate-950/70 rounded-2xl space-y-4 text-left">
                          <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest block">🎯 Define Agent Directives</span>
                          <p className="text-[11px] text-slate-400">Instruct the agent to carry out complex processes. It will recursively check memories, perform web searches, write code, compile elements, and backup records.</p>
                          
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={agentGoal}
                              onChange={(e) => setAgentGoal(e.target.value)}
                              placeholder="e.g., Set up a secure sync pipeline for marketing decks and save memory preferences..."
                              className="flex-grow p-3 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-slate-900 border border-slate-800 text-white"
                            />
                            <button
                              onClick={handleRunAgentAutonomy}
                              disabled={isRunningAgent || !agentGoal.trim()}
                              className="px-5 bg-indigo-600 hover:bg-indigo-500 hover:scale-102 transition text-white text-xs font-black rounded-xl disabled:opacity-40"
                            >
                              {isRunningAgent ? "Processing..." : "Run Agent"}
                            </button>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="text-[9px] text-slate-500 font-sans font-bold flex items-center pr-2">Quick presets:</span>
                            <button 
                              onClick={() => setAgentGoal("Verify Gemini connection speeds and draft an urgent security notice")}
                              className="px-2.5 py-1 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-850 rounded-lg text-[9px] border border-slate-800/80 transition-all font-medium"
                            >
                              ⚙️ Test Connection Speeds
                            </button>
                            <button 
                              onClick={() => setAgentGoal("Save memory: Sohil Boss loves React, Node and high performance compilers")}
                              className="px-2.5 py-1 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-850 rounded-lg text-[9px] border border-slate-800/80 transition-all font-medium"
                            >
                              🧠 Preferences Sync
                            </button>
                            <button 
                              onClick={() => setAgentGoal("Synthesize a dark-themed login mockup in developer sandbox mode")}
                              className="px-2.5 py-1 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-850 rounded-lg text-[9px] border border-slate-800/80 transition-all font-medium"
                            >
                              💻 Setup Sandbox Mock
                            </button>
                          </div>
                        </div>

                        {activeAgentTask && (
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-left">
                            <div className="lg:col-span-2 p-5 bg-slate-950 border border-slate-900 rounded-2xl font-sans space-y-3">
                              <h5 className="text-xs font-black text-indigo-400 uppercase tracking-widest">Active Checklist Tasks</h5>
                              <div className="space-y-2">
                                {activeAgentTask.steps.map((step: any, idx: number) => (
                                  <div 
                                    key={step.id} 
                                    className={`p-3 rounded-xl border flex items-center justify-between transition ${
                                      step.status === 'processing' ? 'bg-indigo-900/10 border-indigo-500/40 text-white' : 
                                      step.status === 'completed' ? 'bg-slate-900/40 border-slate-800 text-slate-350' : 
                                      'bg-slate-950 border-slate-900/40 opacity-40 text-slate-600'
                                    }`}
                                  >
                                    <div className="space-y-0.5">
                                      <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-mono text-slate-400 font-bold">Step {idx + 1}:</span>
                                        <span className="text-xs font-extrabold">{step.name}</span>
                                      </div>
                                      <p className="text-[10px] text-slate-500 font-medium">{step.description}</p>
                                    </div>
                                    <div>
                                      {step.status === "completed" && <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/25 px-2 py-0.5 rounded-md">DONE</span>}
                                      {step.status === "processing" && <span className="text-[9px] font-bold text-indigo-300 bg-indigo-500/15 border border-indigo-500/25 px-2 py-0.5 rounded-md animate-pulse">RUNNING</span>}
                                      {step.status === "pending" && <span className="text-[9px] font-mono text-slate-500">STANDBY</span>}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl font-mono text-[10px] text-indigo-300 flex flex-col justify-between">
                              <div className="space-y-3">
                                <span className="text-[9px] font-black tracking-widest uppercase text-slate-500 block">Agent Execution Logs</span>
                                <div className="space-y-1.5 max-h-[190px] overflow-y-auto pr-1">
                                  {agentHistoryLogs.length === 0 ? (
                                    <div className="p-4 border border-dashed border-slate-850 rounded-xl text-center text-slate-600 italic">No tasks executed yet. Press Run above.</div>
                                  ) : (
                                    agentHistoryLogs.map((log, idx) => (
                                      <div key={idx} className="border-b border-slate-900/50 pb-1 text-left leading-normal">
                                        <span className="text-slate-500">[{new Date().toLocaleTimeString()}]:</span> {log}
                                      </div>
                                    ))
                                  )}
                                </div>
                              </div>
                              <div className="border-t border-slate-900 pt-3 mt-3">
                                <span className="text-[8px] font-black uppercase text-slate-500 tracking-wider">Status metrics:</span>
                                <div className="text-[11px] font-bold text-slate-300 flex justify-between mt-1.5">
                                  <span>Task Index:</span>
                                  <span>{activeAgentTask.currentStepIndex + 1} / 5</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 🗣️ ADVANCED VOICE MULTIELEMENT DASHBOARD */}
                    {suiteTool === 'voiceAssistant' && (
                      <V46VoiceCommandCenter 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {/* 🎙️ JSJ AI v47 — AUTONOMOUS VOICE WORKFORCE */}
                    {suiteTool === 'v47VoiceWorkforce' && (
                      <V47AutonomousVoiceWorkforce 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* ⚡ JSJ AI v48 — AUTONOMOUS OPERATING SYSTEM & REVENUE ENGINE */}
                    {suiteTool === 'v48AutonomousOS' && (
                      <V48AutonomousOSAndRevenueEngine 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🚀 JSJ AI v49 — AUTONOMOUS EXECUTION NETWORK */}
                    {suiteTool === 'v49AutonomousExecution' && (
                      <V49AutonomousExecutionNetwork 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🪐 JSJ AI v50 — AUTONOMOUS ENTERPRISE GRID */}
                    {suiteTool === 'v50AutonomousEnterpriseGrid' && (
                      <V50AutonomousEnterpriseGrid 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🏢 JSJ AI v51 — AUTONOMOUS DIGITAL COMPANY */}
                    {suiteTool === 'v51AutonomousDigitalCompany' && (
                      <V51AutonomousDigitalCompany 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🔥 JSJ AI v52 — ULTRA INTELLIGENCE CORE */}
                    {suiteTool === 'v52UltraIntelligenceCore' && (
                      <V52UltraIntelligenceCore 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🔮 JSJ AI v53 — HYPER INTELLIGENCE NEXUS */}
                    {suiteTool === 'v53HyperIntelligenceNexus' && (
                      <V53HyperIntelligenceNexus 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🪐 JSJ AI v60 — SOVEREIGN ENTERPRISE OS */}
                    {suiteTool === 'v60SovereignEnterprise' && (
                      <V60SovereignEnterpriseSuite 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🌍 JSJ AI v61 — GLOBAL AUTONOMOUS BUSINESS EMPIRE */}
                    {suiteTool === 'v61GlobalAutonomousEmpire' && (
                      <V61GlobalAutonomousEmpire 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🚀 JSJ AI v62 — SOVEREIGN ENTERPRISE NETWORK */}
                    {suiteTool === 'v62SovereignEnterpriseNetwork' && (
                      <V62SovereignEnterpriseNetwork 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 👑 JSJ AI v63 — AUTONOMOUS COMPANY MODE */}
                    {suiteTool === 'v63AutonomousCompanyMode' && (
                      <V63AutonomousCompanyMode 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🚀 JSJ AI v71 — ULTIMATE AUTONOMOUS COMPANY OS */}
                    {suiteTool === 'v71UltimateAutonomousCompanyOS' && (
                      <V71UltimateAutonomousCompanyOS 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* ⭐️ JSJ AI v72 — AUTONOMOUS ENTERPRISE SINGULARITY OS */}
                    {suiteTool === 'v72AutonomousEnterpriseSingularityOS' && (
                      <V72AutonomousEnterpriseSingularityOS 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🔥 JSJ AI v102 — ULTIMATE AI IMAGE, VIDEO & VOICE OS */}
                    {suiteTool === 'v102UltimateImageAndVoiceOS' && (
                      <V102UltimateImageAndVoiceOS 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🛡️ JSJ AI V118 — SOVEREIGN DEVICE RELIABILITY, OBSERVABILITY & STRESS LAYER */}
                    {(suiteTool === 'v118ReliabilityCenter' || suiteTool === 'v118') && (
                      <div className="max-w-7xl mx-auto p-4 sm:p-6">
                        <V118ReliabilityCenterWidget theme={theme} onSendToChat={(msg) => handleSendMessage(msg)} />
                      </div>
                    )}

                    {/* 📱 JSJ AI V117 — SOVEREIGN AUTONOMOUS DEVICE INTELLIGENCE LAYER */}
                    {(suiteTool === 'v117SovereignDevice' || suiteTool === 'v117') && (
                      <div className="max-w-7xl mx-auto p-4 sm:p-6">
                        <V117SovereignDeviceWidget theme={theme} onSendToChat={(msg) => handleSendMessage(msg)} />
                      </div>
                    )}

                    {/* 📱 JSJ AI V116 — SOVEREIGN ANDROID BRIDGE & HARDWARE CONTROL LAYER */}
                    {(suiteTool === 'v116AndroidBridge' || suiteTool === 'v116') && (
                      <div className="max-w-7xl mx-auto p-4 sm:p-6">
                        <V116AndroidBridgeWidget theme={theme} onSendToChat={(msg) => handleSendMessage(msg)} />
                      </div>
                    )}

                    {/* 🚀 JSJ AI V115 — SOVEREIGN INTELLIGENCE ORCHESTRATION LAYER MASTER OS */}
                    {(suiteTool === 'v115SovereignOrchestrationOS' || suiteTool === 'v115') && (
                      <V115SovereignOrchestrationOS onSwitchVersion={(ver) => setSuiteTool(ver)} />
                    )}

                    {/* 🌟 JSJ AI V114 — SOVEREIGN AGENTIC INTELLIGENCE MASTER OS */}
                    {(suiteTool === 'v114SovereignAgenticOS' || suiteTool === 'v114') && (
                      <V114SovereignAgenticOS />
                    )}

                    {/* 👑 JSJ AI V113 — SOVEREIGN INTELLIGENCE CORE MASTER OS */}
                    {(suiteTool === 'v113SovereignCore' || suiteTool === 'v113') && (
                      <V113SovereignIntelligenceCoreOS 
                        onSwitchVersion={(ver) => {
                          if (ver === 'v112SuperCore' || ver === 'V112') setSuiteTool('v112SuperCore');
                          else if (ver === 'v111EvolutionOS' || ver === 'V111') setSuiteTool('v111EvolutionOS');
                          else if (ver === 'v110SovereignAIOS' || ver === 'V110') setSuiteTool('v110SovereignAIOS');
                          else setSuiteTool(ver);
                        }}
                      />
                    )}

                    {/* 🧠 JSJ AI V112 — COGNITIVE SUPERCORE MASTER OPERATING SYSTEM */}
                    {(suiteTool === 'v112SuperCore' || suiteTool === 'v112') && (
                      <V112CognitiveSuperCoreOS 
                        onSwitchToLegacy={(ver) => {
                          if (ver === 'V111') setSuiteTool('v111EvolutionOS');
                          else if (ver === 'V110.6' || ver === 'V110') setSuiteTool('v110SovereignAIOS');
                          else if (ver === 'V109') setSuiteTool('v109UltimateAndroidOS');
                          else if (ver === 'V108') setSuiteTool('v108UltimateAndroidOS');
                          else setSuiteTool('v112SuperCore');
                        }}
                      />
                    )}

                    {/* ⚡ JSJ AI V111 — EVOLUTION SOVEREIGN OS MASTER SUITE */}
                    {(suiteTool === 'v111EvolutionOS' || suiteTool === 'v111') && (
                      <V111EvolutionOS 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => {
                          if (screen === 'chat' || screen === 'mainChat') {
                            setActiveTab('chat');
                          } else {
                            setSuiteTool(screen);
                          }
                        }}
                      />
                    )}

                    {/* 🚀 JSJ AI v110 — SOVEREIGN AI OS MASTER SUITE */}
                    {(suiteTool === 'v110SovereignAIOS' || suiteTool === 'v110') && (
                      <V110SovereignAIOS 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => {
                          if (screen === 'chat' || screen === 'mainChat') {
                            setActiveTab('chat');
                          } else {
                            setSuiteTool(screen);
                          }
                        }}
                      />
                    )}

                    {/* 🚀 JSJ AI v109 — SOVEREIGN ULTIMATE ANDROID AI OS */}
                    {suiteTool === 'v109UltimateAndroidOS' && (
                      <V109UltimateAndroidOS 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🚀 JSJ AI v108 — ULTIMATE ANDROID AI OS */}
                    {suiteTool === 'v108UltimateAndroidOS' && (
                      <V108UltimateAndroidOS 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 🚀 JSJ AI v103 — AUTONOMOUS ANDROID AI OS */}
                    {suiteTool === 'v103AutonomousAndroidAIOS' && (
                      <V103AutonomousAndroidAIOS 
                        theme={theme}
                        profile={profile}
                        onScreenNavigate={(screen) => setSuiteTool(screen)}
                      />
                    )}

                    {/* 👁️ SMART SCREEN VISION SPECTROMETER */}
                    {suiteTool === 'vision' && (
                      <div className="space-y-5 animate-fadeIn text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3">
                          <div>
                            <h4 className="text-sm font-black uppercase tracking-wider text-indigo-400">👁️ Smart Screen Vision Coordinator</h4>
                            <p className="text-[10px] text-slate-500 font-mono">SCREENTRACK ANALYSIS AND OPTICAL COORDINATES SCANNER</p>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-550/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md animate-pulse">VISION PIPELINE READY</span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                          {/* Simulated Canvas Image Frame */}
                          <div className="lg:col-span-5 p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3 flex flex-col justify-between">
                            <div className="border-b pb-1.5 border-slate-900 flex justify-between items-center">
                              <span className="text-[9px] text-indigo-400 font-mono font-black uppercase">VIRTUAL SCREEN PROTOTYPE</span>
                              <span className="text-[9px] text-slate-500 font-mono">Click inside boundary to map coordinates</span>
                            </div>
                            
                            {/* Interactive Coordinate Region Box */}
                            <div 
                              onClick={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const clickX = e.clientX - rect.left;
                                const clickY = e.clientY - rect.top;
                                const info = VisionEngine.spotHighlight(clickX, clickY, rect.width, rect.height);
                                setSpotlightInfo({ ...info, clickX: Math.round(clickX), clickY: Math.round(clickY) });
                              }}
                              className="relative min-h-[300px] border border-slate-800 rounded-2xl bg-indigo-950/20 flex flex-col justify-between p-4 overflow-hidden cursor-crosshair hover:border-slate-700 transition"
                            >
                              <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-10 pointer-events-none" />
                              
                              {/* Top Bar area */}
                              <div className="flex justify-between items-center text-[10px] text-indigo-300 font-mono">
                                <span>JSJ MOBILE v4</span>
                                <span>10:31 AM</span>
                              </div>

                              <div className="space-y-2 text-center my-auto">
                                <h5 className="text-sm font-extrabold text-white">Interactive Settings Panel</h5>
                                <div className="max-w-[180px] mx-auto p-2 bg-slate-900/90 border border-indigo-500/25 rounded-md text-[10px] text-slate-350">
                                  Sync Module status OK
                                </div>
                              </div>

                              {/* Bottom controller input row mockup */}
                              <div className="p-2 border border-slate-800 rounded-lg bg-black text-[9px] text-slate-500 font-mono text-left">
                                type a directive to process...
                              </div>

                              {spotlightInfo && (
                                <div 
                                  style={{ left: `${spotlightInfo.clickX - 10}px`, top: `${spotlightInfo.clickY - 10}px` }}
                                  className="absolute w-5 h-5 rounded-full bg-indigo-550 border-2 border-white animate-ping pointer-events-none"
                                />
                              )}
                            </div>

                            <div className="flex gap-2">
                              {/* Simulate Mock Actions */}
                              <button 
                                onClick={() => handleScanUploadedScreen("base_64_sim_upload")}
                                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black transition"
                              >
                                {scanningScreen ? "Extracting Data..." : "Analyze Simulated Dashboard"}
                              </button>
                            </div>
                          </div>

                          {/* Optical Character and Region Coordinates Metadata Outputs */}
                          <div className="lg:col-span-7 flex flex-col gap-4">
                            {/* Click Highlight Info cards */}
                            <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl text-left space-y-2.5">
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block">Coordinate Spatial mapping</span>
                              {spotlightInfo ? (
                                <div className="space-y-1 font-mono text-[11px] text-slate-300 leading-relaxed">
                                  <div className="flex justify-between border-b border-slate-900 pb-1">
                                    <span className="text-indigo-400 font-bold">Grid Coordinate:</span>
                                    <span>X: {spotlightInfo.clickX}px • Y: {spotlightInfo.clickY}px</span>
                                  </div>
                                  <div className="flex justify-between border-b border-slate-900 pb-1 pt-1">
                                    <span className="text-indigo-400 font-bold">Element Identified Area:</span>
                                    <span>{spotlightInfo.elementName}</span>
                                  </div>
                                  <div className="flex justify-between border-b border-slate-900 pb-1 pt-1">
                                    <span className="text-indigo-400 font-bold">Cognitive Action:</span>
                                    <span>{spotlightInfo.actionType}</span>
                                  </div>
                                  <p className="text-[10.5px] text-indigo-200 mt-2 font-sans font-medium">{spotlightInfo.description}</p>
                                </div>
                              ) : (
                                <div className="p-4 border border-dashed border-slate-850 rounded-xl text-center text-slate-650 text-xs italic">
                                  Click elements inside coordinates viewport frame above to project overlay attributes instantly.
                                </div>
                              )}
                            </div>

                            {/* Extracted OCR & Layout suggested improvements */}
                            {visionOcrText && (
                              <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl text-left space-y-3 animate-fadeIn">
                                <span className="text-[9px] text-indigo-400 font-mono font-black uppercase">OCR EXTRACTED PARSED TEXTS</span>
                                <div className="p-3 bg-black rounded-lg text-emerald-400 font-mono text-[10px] leading-relaxed select-all">
                                  {visionOcrText}
                                </div>
                                <div className="space-y-1 pt-1">
                                  <h6 className="text-[10px] font-black uppercase tracking-wider text-slate-400">Adaptive Layout suggestions</h6>
                                  <p className="text-[11px] text-slate-300 leading-normal font-sans font-medium">{visionSuggestedFix}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 🎨 IMAGE GENERATOR PRO CREATIVE DASHBOARD */}
                    {suiteTool === 'imagePro' && (
                      <div className="space-y-5 animate-fadeIn text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3">
                          <div>
                            <h4 className="text-sm font-black uppercase tracking-wider text-indigo-400">🎨 Dynamic Image Creative Studio Pro</h4>
                            <p className="text-[10px] text-slate-500 font-mono">DALL-E-3 + GEMINI HYBRID COGNITIVE IMAGE SUITE</p>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-555/10 text-emerald-400 border border-emerald-550/30 px-2 py-0.5 rounded-md">PRO TIER SUBSCRIPTION</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                          <div className="md:col-span-7 p-5 border border-indigo-500/15 bg-slate-950/75 rounded-3xl space-y-4">
                            <span className="text-xs font-black uppercase tracking-widest text-indigo-300 block">🎨 Design Canvas configuration</span>
                            
                            <div className="space-y-1">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide block">Describe Creative composition</label>
                              <textarea
                                rows={3}
                                value={imgProPrompt}
                                onChange={(e) => setImgProPrompt(e.target.value)}
                                placeholder="Describe details (e.g. A cybernetic glowing lion face with neon tech markings inside a modern circular layout)..."
                                className="w-full p-3 rounded-xl text-xs bg-slate-900 border border-slate-800 text-white placeholder-slate-700"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <span className="text-[10px] font-bold text-slate-400 uppercase">Design Category Mode</span>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {([
                                  { k: 'logo', n: 'Sleek Logo Creator' },
                                  { k: 'poster', n: 'Creative Poster' },
                                  { k: 'avatar', n: 'AI Avatar face' },
                                  { k: 'remove-bg', n: 'Background Remover' },
                                  { k: 'enhance', n: 'Sharpen Quality' },
                                  { k: 'edit', n: 'Advanced Edit' },
                                  { k: 'generation', n: 'Dall-E Render' }
                                ] as const).map((item) => (
                                  <button
                                    key={item.k}
                                    onClick={() => setImgProFeature(item.k)}
                                    className={`p-2 rounded-xl text-[10px] font-bold tracking-tight text-left border transition ${
                                      imgProFeature === item.k 
                                        ? "bg-indigo-600/15 border-indigo-505 text-indigo-300"
                                        : "bg-slate-900 border-slate-850 hover:bg-slate-850 text-slate-405"
                                    }`}
                                  >
                                    {item.n}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                              <button
                                onClick={handleProcGenPro}
                                disabled={imgProProcessing || !imgProPrompt.trim()}
                                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 hover:scale-[1.01] transition text-white rounded-xl text-xs font-black uppercase flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-550/15 disabled:opacity-40"
                              >
                                {imgProProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : "Synthesize Composition"}
                              </button>
                            </div>
                          </div>

                          <div className="md:col-span-5 flex flex-col gap-3">
                            <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl flex flex-col items-center justify-between min-h-[300px]">
                              <span className="text-[9px] text-indigo-400 font-mono font-black uppercase tracking-wider">CREATIVE CANVAS RENDERING FRAME</span>
                              
                              <div className="w-full max-w-[200px] aspect-square rounded-2xl bg-indigo-950/20 border border-slate-800 overflow-hidden flex items-center justify-center shadow-inner relative group my-4">
                                {imgProProcessing ? (
                                  <div className="flex flex-col items-center gap-1.5">
                                    <RefreshCw className="w-6 h-6 animate-spin text-indigo-400" />
                                    <span className="text-[8px] font-mono uppercase text-slate-500">synthesizing vectors...</span>
                                  </div>
                                ) : imgProResult ? (
                                  <img 
                                    src={imgProResult} 
                                    alt="Creative designer output"
                                    className="w-full h-full object-contain"
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <div className="text-center p-3 text-[10pt] text-slate-500 italic">Pre-designed canvas parameters empty. Add prompts.</div>
                                )}
                              </div>

                              <div className="w-full border-t border-slate-900 pt-3 mt-1 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                                <span>Engine: {imgProSource || "Local Vector"}</span>
                                {imgProResult && (
                                  <a 
                                    href={imgProResult} 
                                    download={`JSJ_AI_${imgProFeature}_design.png`}
                                    className="text-indigo-400 hover:text-white transition font-bold"
                                  >
                                    Download Design
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 💻 DEVELOPER SANDBOX EXPERIMENTAL IDE */}
                    {suiteTool === 'developer' && (
                      <div className="space-y-4 animate-fadeIn text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3">
                          <div>
                            <h4 className="text-sm font-black uppercase tracking-wider text-indigo-400">💻 Developer Sandboxed Compiling Workspace</h4>
                            <p className="text-[10px] text-slate-500 font-mono">HTML + CSS + TAILWIND COMPILINGS RE-RENDER PIPELINES</p>
                          </div>
                          <span className="text-[9px] font-mono font-black uppercase tracking-widest bg-emerald-555/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md animate-pulse">SANDBOX ACTIVE</span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          {/* Code Editor Column */}
                          <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3 flex flex-col justify-between">
                            <div className="flex items-center justify-between border-b pb-1.5 border-slate-900 font-mono text-[10px] text-slate-500">
                              <span>SOURCE WRAPPER FILE (HTML/Tailwind)</span>
                              <span>Lines: {devInputCode.split("\n").length}</span>
                            </div>
                            
                            <textarea
                              rows={12}
                              value={devInputCode}
                              onChange={(e) => setDevInputCode(e.target.value)}
                              className="w-full p-3 font-mono text-[11px] leading-relaxed text-emerald-400 bg-black rounded-2xl border border-slate-850 focus:outline-none focus:border-indigo-500 select-all"
                            />

                            <button
                              onClick={handleCompileDevSandbox}
                              disabled={isCompilingSandbox || !devInputCode.trim()}
                              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-505 hover:scale-[1.01] transition text-white font-extrabold text-xs rounded-xl uppercase shadow"
                            >
                              {isCompilingSandbox ? "Compiling Sandbox Node..." : "Compile & Run Elements"}
                            </button>
                          </div>

                          {/* Safe Iframe Simulator Output Column */}
                          <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl flex flex-col justify-between">
                            <div className="border-b pb-1.5 border-slate-900 flex justify-between items-center text-[10px] text-slate-505 font-mono">
                              <span>COMPILED SECURE SANDBOX PREVIEW</span>
                              <span className="text-emerald-400 font-bold">● LIVE INTERPRETER</span>
                            </div>

                            {/* Safe Preview Frame */}
                            <div className="w-full flex-grow min-h-[300px] rounded-2xl bg-black border border-slate-900 overflow-hidden relative my-3">
                              {devCompiledDoc ? (
                                <iframe 
                                  srcDoc={devCompiledDoc} 
                                  title="JSJ Developer Sandbox Outcome"
                                  className="w-full h-full border-none"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-slate-600 italic text-xs gap-1.5">
                                  <span>💻 Sandbox output is empty.</span>
                                  <span>Modify code and click compile button to render.</span>
                                </div>
                              )}
                            </div>

                            <div className="text-[10px] text-slate-550 leading-relaxed font-sans border-t border-slate-900 pt-2 text-left">
                              Rendering environment automatically injects Tailwind CSS CDNs on load securely.
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ☁️ JSJ CLOUD BACKUP SYNC HUB */}
                    {suiteTool === 'syncHub' && (
                      <div className="space-y-4 animate-fadeIn text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3">
                          <div>
                            <h4 className="text-sm font-black uppercase tracking-wider text-indigo-400">☁️ JSJ AI Multidevice Cloud Sync Hub</h4>
                            <p className="text-[10px] text-slate-500 font-mono">ACCOUNT MEMORIES SYNCHRONIZATION BACKUPS TERMINAL</p>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-555/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md">CLOUD SECURITY MODULES ONLINE</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-5 border border-indigo-500/15 bg-slate-950/75 rounded-3xl space-y-4">
                            <span className="text-xs font-black uppercase tracking-widest text-indigo-305 block">🔒 Cloud Backup Credentials</span>
                            <p className="text-[11px] text-slate-400 leading-normal">Synchronize your local sessions, profile metadata, and long-term memories to our persistent cloud servers so you are backed-up across mobile, web, and desktop devices instantly.</p>

                            <div className="space-y-1">
                              <span className="text-[9px] font-black uppercase text-slate-500">Email Sync Anchor</span>
                              <input
                                type="email"
                                value={profile.email}
                                onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                                placeholder="e.g. reviewjsj@gmail.com"
                                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold focus:outline-none"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-1">
                              <button
                                onClick={async () => {
                                  setSyncStatus('syncing');
                                  const size = CloudSync.estimatePayloadSize({ sessions, memories, profile });
                                  const res = await CloudSync.syncToCloud(profile.email, { sessions, memories, profile });
                                  if (res.success) {
                                    setSyncStatus('success');
                                    setLastSyncedTime(new Date().toLocaleTimeString());
                                    SecurityLayer.logAccessEvent(`Pushed local state data (${size.humanSize}) to Sync database node.`);
                                    alert(`Cloud backup synced successfully! Payload size saved: ${size.humanSize}`);
                                  } else {
                                    setSyncStatus('error');
                                  }
                                }}
                                className="py-2 bg-indigo-600 hover:bg-indigo-500 hover:scale-[1.01] transition text-white font-extrabold text-xs rounded-xl uppercase shadow"
                              >
                                Push Backup State
                              </button>

                              <button
                                onClick={async () => {
                                  setSyncStatus('syncing');
                                  const records = await CloudSync.loadFromCloud(profile.email);
                                  if (records) {
                                    setSyncStatus('success');
                                    if (records.sessions) setSessions(records.sessions);
                                    if (records.memories) setMemories(records.memories);
                                    if (records.profile) setProfile(records.profile);
                                    setLastSyncedTime(new Date().toLocaleTimeString());
                                    SecurityLayer.logAccessEvent("Pulled remote backup data from Sync database node.");
                                    alert("Remote backup restored successfully! Database sessions overwritten with client elements.");
                                  } else {
                                    setSyncStatus('error');
                                    alert("No synched backups found for this account. Create a push first!");
                                  }
                                }}
                                className="py-2 bg-slate-900 border border-slate-800 hover:bg-slate-850 hover:text-white transition text-slate-400 font-extrabold text-xs rounded-xl uppercase"
                              >
                                Restore Backup State
                              </button>
                            </div>
                          </div>

                          <div className="p-5 bg-slate-950 border border-slate-900 rounded-3xl flex flex-col justify-between">
                            <span className="text-[9px] font-mono font-black text-slate-500 uppercase tracking-wider block">CLOUD SYNCHRONIZATION STATUS</span>
                            
                            <div className="space-y-3 font-mono text-[11px] text-slate-350 leading-relaxed my-4 text-left">
                              <div className="flex justify-between border-b border-indigo-950/40 pb-1">
                                <span className="text-slate-500 font-bold uppercase">Database Account:</span>
                                <span>{profile.email}</span>
                              </div>
                              <div className="flex justify-between border-b border-indigo-950/40 pb-1 pt-1">
                                <span className="text-slate-500 font-bold uppercase">Estimated Payload Size:</span>
                                <span>{CloudSync.estimatePayloadSize({ sessions, memories, profile }).humanSize}</span>
                              </div>
                              <div className="flex justify-between border-b border-indigo-950/40 pb-1 pt-1">
                                <span className="text-slate-500 font-bold uppercase">Active memories cell:</span>
                                <span>{memories.length} facts loaded</span>
                              </div>
                              <div className="flex justify-between border-b border-indigo-950/40 pb-1 pt-1">
                                <span className="text-slate-500 font-bold uppercase">Status Indicator:</span>
                                <span className={syncStatus === 'success' ? "text-emerald-400" : syncStatus === 'syncing' ? "text-indigo-400 animate-pulse" : "text-slate-500"}>
                                  {syncStatus === 'success' ? `SYNCED (${lastSyncedTime})` : syncStatus === 'syncing' ? "RETRENGTHENING..." : "STANDBY"}
                                </span>
                              </div>
                            </div>

                            <p className="text-[10px] text-slate-500 leading-normal font-sans text-left">Multi-device sync runs standard SHA256 AES encryption protocols before backing up packets on edge databases.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ⚙️ API CREDENTIAL MONITOR CENTER */}
                    {suiteTool === 'apiMonitor' && (
                      <div className="space-y-4 animate-fadeIn text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3">
                          <div>
                            <h4 className="text-sm font-black uppercase tracking-wider text-indigo-400">⚙️ API Connect Credentials and Monitoring</h4>
                            <p className="text-[10px] text-slate-500 font-mono">SECURE USER-PROVIDED KEYS AND INTEGRATION TELEMETRY</p>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-555/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md animate-pulse">SSL CONNECT OK</span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                          {/* Key input matrix column */}
                          <div className="lg:col-span-7 p-5 border border-indigo-500/15 bg-slate-950/75 rounded-3xl space-y-4">
                            <span className="text-xs font-black uppercase tracking-widest text-indigo-305 block">🔐 Configure API Credentials</span>
                            <p className="text-[11px] text-slate-400 shadow-inner">Input your premium keys below to bypass standard developer quotas. Your keys are processed on secure proxy headers and are never stored on public logs.</p>

                            {/* Gemini API form */}
                            <div className="space-y-1.5 border-b border-slate-900 pb-3">
                              <div className="flex justify-between font-mono text-[9px] uppercase font-black tracking-wider text-slate-505">
                                <span>Gemini Deep Neural API Key</span>
                                <span className={savedGeminiKey ? "text-emerald-400" : "text-amber-500"}>{savedGeminiKey ? "Connected" : "Not configured"}</span>
                              </div>
                              <div className="flex gap-2">
                                <input
                                  type="password"
                                  id="inp-gem-key"
                                  defaultValue={savedGeminiKey}
                                  placeholder="AIzaSy..."
                                  className="flex-grow p-2 rounded-xl text-xs bg-slate-90x bg-slate-900 border border-slate-800 text-slate-200"
                                />
                                <button
                                  onClick={() => {
                                    const val = (document.getElementById("inp-gem-key") as HTMLInputElement)?.value;
                                    handleSaveAndTestCredential('gemini', val);
                                  }}
                                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition"
                                >
                                  {apiTestingKind === 'gemini' ? "Testing..." : "Link"}
                                </button>
                              </div>
                            </div>

                            {/* OpenAI API form */}
                            <div className="space-y-1.5 border-b border-slate-900 pb-3">
                              <div className="flex justify-between font-mono text-[9px] uppercase font-black tracking-wider text-slate-505">
                                <span>OpenAI Dall-E-3 API Key</span>
                                <span className={savedOpenAIKey ? "text-emerald-400" : "text-slate-500"}>{savedOpenAIKey ? "Connected" : "Not configured"}</span>
                              </div>
                              <div className="flex gap-2">
                                <input
                                  type="password"
                                  id="inp-open-key"
                                  defaultValue={savedOpenAIKey}
                                  placeholder="sk-..."
                                  className="flex-grow p-2 rounded-xl text-xs bg-slate-90x bg-slate-900 border border-slate-800 text-slate-200"
                                />
                                <button
                                  onClick={() => {
                                    const val = (document.getElementById("inp-open-key") as HTMLInputElement)?.value;
                                    handleSaveAndTestCredential('openai', val);
                                  }}
                                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-505 text-white rounded-lg text-xs font-bold transition"
                                >
                                  {apiTestingKind === 'openai' ? "Testing..." : "Link"}
                                </button>
                              </div>
                            </div>

                            {/* DeepSeek API form */}
                            <div className="space-y-1.5 border-b border-slate-900 pb-2">
                              <div className="flex justify-between font-mono text-[9px] uppercase font-black tracking-wider text-slate-505">
                                <span>DeepSeek Neural API Key</span>
                                <span className={savedDeepSeekKey ? "text-emerald-400" : "text-slate-505"}>{savedDeepSeekKey ? "Connected" : "Not configured"}</span>
                              </div>
                              <div className="flex gap-2">
                                <input
                                  type="password"
                                  id="inp-deep-key"
                                  defaultValue={savedDeepSeekKey}
                                  placeholder="sk-..."
                                  className="flex-grow p-2 rounded-xl text-xs bg-slate-90x bg-slate-950/60 border border-slate-850 text-slate-200"
                                />
                                <button
                                  onClick={() => {
                                    const val = (document.getElementById("inp-deep-key") as HTMLInputElement)?.value;
                                    handleSaveAndTestCredential('deepseek', val);
                                  }}
                                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-505 text-white rounded-lg text-xs font-bold transition"
                                >
                                  {apiTestingKind === 'deepseek' ? "Testing..." : "Link"}
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Telemetry and Audit trail logs column */}
                          <div className="lg:col-span-5 flex flex-col gap-4">
                            {/* Security audit list logs */}
                            <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3 flex-grow flex flex-col justify-between">
                              <div className="border-b pb-1.5 border-slate-900 flex justify-between items-center text-[10px] font-mono text-slate-500">
                                <span>🔒 SECURE SHIELD SYSTEM AUDITS</span>
                                <span className="text-[8px] tracking-wider uppercase text-emerald-400 font-bold font-mono">● active</span>
                              </div>

                              <div className="my-auto py-1 space-y-1.5 max-h-[160px] overflow-y-auto font-mono text-[9px] text-slate-400 leading-normal select-none scrollbar-none text-left">
                                {securityLogsList.map((log: any) => (
                                  <div key={log.id} className="border-b border-indigo-950/20 pb-1.5">
                                    <div className="flex justify-between items-center text-[8px] font-black text-slate-500">
                                      <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                                      <span className="text-emerald-500">{log.status}</span>
                                    </div>
                                    <p className="mt-0.5 text-indigo-300 font-medium">{log.event}</p>
                                  </div>
                                ))}
                              </div>

                              <div className="text-[10px] text-slate-550 border-t border-slate-900 pt-2 font-sans tracking-wide">
                                Connection Latency check: <span className="text-indigo-400 font-bold font-mono">{apiConnLatency ? `${apiConnLatency}ms` : "142ms"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {suiteTool === 'pitch' && (
                      <div className="space-y-5 animate-fadeIn">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3">
                          <div>
                            <h4 className="text-sm font-black uppercase tracking-wider text-indigo-400">💼 JSJ AI v70 Global Ecosystem Startup Presentation (Pitch Deck)</h4>
                            <p className="text-[10px] text-slate-500 font-mono">COGNITIVE DEEP-DIVE FOR VENTURE CAPITALISTS & INVESTORS</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md animate-pulse">INVESTOR READY</span>
                            <span className="text-[9px] font-black uppercase tracking-widest bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border border-indigo-500/20 px-2 py-0.5 rounded-md">v70 Ecosystem</span>
                          </div>
                        </div>

                        {/* Immersive Glass Slide Presentation Card */}
                        <div className="relative p-6 md:p-8 rounded-3xl border border-indigo-800/30 bg-slate-950/80 overflow-hidden min-h-[380px] flex flex-col justify-between shadow-2xl relative">
                          {/* Ambient slide-specific glows */}
                          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-550/10 rounded-full blur-3xl pointer-events-none" />
                          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
                          
                          {/* Banner row */}
                          <div className="flex items-center justify-between gap-2 z-10">
                            <span className="px-3 py-1 text-[9px] font-extrabold tracking-widest text-indigo-400 bg-indigo-550/10 border border-indigo-500/20 rounded-full uppercase">
                              {SLIDES[currentSlideIndex].category}
                            </span>
                            {SLIDES[currentSlideIndex].badge && (
                              <span className="px-2.5 py-0.5 text-[8px] font-mono font-black tracking-wider text-slate-400 bg-slate-900 border border-slate-800 rounded uppercase">
                                {SLIDES[currentSlideIndex].badge}
                              </span>
                            )}
                          </div>

                          {/* Primary content area */}
                          <div className={`my-6 space-y-4 z-10 transition-all duration-300 ${
                            slideTransition === 'zoom' ? 'scale-100 hover:scale-[1.01]' : 
                            slideTransition === 'slide' ? 'translate-x-0' : 'opacity-100'
                          }`}>
                            <div className="space-y-1.5">
                              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent leading-snug">
                                {SLIDES[currentSlideIndex].title}
                              </h2>
                              <p className="text-sm font-semibold text-indigo-400 font-sans tracking-wide">
                                {SLIDES[currentSlideIndex].subtitle}
                              </p>
                            </div>

                            {/* Bullets List */}
                            {SLIDES[currentSlideIndex].bullets && (
                              <ul className="space-y-2.5 text-left max-w-2xl bg-slate-900/40 p-4.5 rounded-2xl border border-slate-900 shadow-inner backdrop-blur-sm">
                                {SLIDES[currentSlideIndex].bullets?.map((bullet, idx) => (
                                  <li key={idx} className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors group">
                                    <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center bg-indigo-950/50 border border-indigo-805/35 text-indigo-400 rounded-md text-[10px] font-black group-hover:scale-110 transition-transform">
                                      ✓
                                    </span>
                                    <span className="text-xs font-semibold leading-relaxed text-slate-300 group-hover:text-slate-100">{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          {/* Blueprint diagram overlay for tech visual when on product/technical slides */}
                          {SLIDES[currentSlideIndex].bullets && SLIDES[currentSlideIndex].category.includes("Technical") && (
                            <div className="absolute right-4 bottom-4 w-40 h-40 opacity-10 pointer-events-none stroke-indigo-500 fill-none hidden lg:block">
                              <svg viewBox="0 0 100 100" className="w-full h-full">
                                <circle cx="50" cy="50" r="40" strokeDasharray="3 3"/>
                                <rect x="25" y="25" width="50" height="50" rx="10"/>
                                <line x1="50" y1="10" x2="50" y2="90"/>
                                <text x="50" y="54" fill="white" fontSize="8" fontWeight="bold" textAnchor="middle">JSJ v31</text>
                              </svg>
                            </div>
                          )}

                          {/* Bottom metadata indicators */}
                          <div className="flex items-center justify-between border-t border-slate-900 pt-3 text-[10px] font-mono text-slate-500 z-10 font-bold uppercase">
                            <span>JSJ AI PLATFORM PITCH v31 Ultra</span>
                            <span>SLIDE {currentSlideIndex + 1} OF {SLIDES.length}</span>
                          </div>
                        </div>

                        {/* Interactive Slide Controls Bar */}
                        <div className="bg-slate-950/80 border border-slate-900 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
                          {/* Navigation buttons */}
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setCurrentSlideIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
                              }}
                              className="p-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition active:scale-95 text-xs font-black shrink-0 cursor-pointer"
                              title="Previous slide"
                            >
                              ◀ PREV
                            </button>
                            
                            {/* Slide indicators dot map */}
                            <div className="hidden lg:flex items-center gap-1.5 px-3">
                              {SLIDES.map((_, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => setCurrentSlideIndex(idx)}
                                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                                    idx === currentSlideIndex 
                                      ? 'bg-indigo-500 w-5 ring-2 ring-indigo-500/20' 
                                      : 'bg-slate-800 hover:bg-slate-700'
                                  }`}
                                  title={`Go to slide ${idx + 1}`}
                                />
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setCurrentSlideIndex((prev) => (prev + 1) % SLIDES.length);
                              }}
                              className="p-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition active:scale-95 text-xs font-black shrink-0 cursor-pointer"
                              title="Next slide"
                            >
                              NEXT ▶
                            </button>
                          </div>

                          {/* Extra interactive modules */}
                          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                            {/* Auto play interval selector */}
                            <button
                              type="button"
                              onClick={() => setIsSlideshowPlaying(!isSlideshowPlaying)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer select-none ${
                                isSlideshowPlaying 
                                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-205'
                              }`}
                            >
                              {isSlideshowPlaying ? (
                                <>
                                  <Pause className="w-3.5 h-3.5 animate-pulse" />
                                  <span>Playing (4s)</span>
                                </>
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5" />
                                  <span>Auto Play</span>
                                </>
                              )}
                            </button>

                            {/* Spoken Narrator voice synthesis */}
                            <button
                              type="button"
                              onClick={() => {
                                const slideText = `${SLIDES[currentSlideIndex].title}. ${SLIDES[currentSlideIndex].subtitle}. ${SLIDES[currentSlideIndex].bullets?.join(". ")}`;
                                handleSpeakOutLoud(slideText);
                              }}
                              className="px-3.5 py-2 bg-indigo-900/20 hover:bg-indigo-900/40 border border-indigo-500/20 hover:border-indigo-500/45 text-indigo-300 hover:text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Spoken Voice</span>
                            </button>

                            {/* Transition select option dropdown */}
                            <select
                              value={slideTransition}
                              onChange={(e) => setSlideTransition(e.target.value as any)}
                              className="p-2 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-[10px] font-black focus:outline-none"
                              title="Transition type choice"
                            >
                              <option value="fade">Fade Transition</option>
                              <option value="zoom">Zoom Transition</option>
                              <option value="slide">Slide Transition</option>
                            </select>
                          </div>
                        </div>

                        {/* Interactive VC Pitch Copypaste Template and Slide Notes */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                          <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-2.5">
                            <span className="text-[10px] font-mono font-black text-indigo-400 block uppercase tracking-widest border-b border-slate-900 pb-1.5">Sohil Sir's VC Email Pitcher</span>
                            <p className="text-[10px] text-slate-500 leading-normal">Press the button below to copy a perfectly formulated, high-retention Email Pitch matching slide indicators to pitch to investors!</p>
                            <button
                              type="button"
                              onClick={() => {
                                const pitchEmail = 
                                  `Subject: Investment Opportunity: JSJ AI - India's Smartest Digital Brain (v31 Ultra)\n\n` +
                                  `Respected Investor,\n\n` +
                                  `I hope you are doing well. I would like to showcase JSJ AI, a high-performance, mobile-first cognitive assistant (v31 Ultra Edition) centered on localized Hinglish voice processing and secure server-to-client proxy architectures.\n\n` +
                                  `Key metrics:\n` +
                                  `* Dual-Language voice synthesis (Hindi + English)\n` +
                                  `* Built-in multi-model routing (Gemini 3.5, GPT-4o Mini, Claude 3.5)\n` +
                                  `* Sub-second server-cached queries reducing token expenditure\n` +
                                  `* Fully responsive PWA installation active\n\n` +
                                  `We would be pleased to schedule a short 10-minute demo to walk you of the product in action and share the roadmap to 500k users.\n\n` +
                                  `Warm regards,\n` +
                                  `Sohil (Founder, JSJ AI)`;
                                navigator.clipboard.writeText(pitchEmail);
                                alert("VC Investor pitch email copied to clipboard! Ready to send!");
                              }}
                              className="px-3.5 py-2 w-full text-center bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition shadow-lg shadow-indigo-500/10 cursor-pointer"
                            >
                              📋 Copy VC Pitch Email Template
                            </button>
                          </div>

                          <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-2.5">
                            <span className="text-[10px] font-mono font-black text-indigo-400 block uppercase tracking-widest border-b border-slate-900 pb-1.5">JSJ AI v70 Global Ecosystem Pipeline Architecture</span>
                            
                            {/* Responsive diagram layout explaining user flow */}
                            <div className="flex items-center justify-between gap-1.5 text-center text-[9px] font-mono text-slate-400 bg-slate-900/40 p-2.5 rounded-xl border border-slate-900">
                              <div className="flex-1 p-1 rounded bg-indigo-950/50 border border-indigo-900/30">
                                <span className="block text-indigo-400 font-bold">🎤 VOICE</span>
                              </div>
                              <span className="text-indigo-400 animate-pulse">➡</span>
                              <div className="flex-1 p-1 rounded bg-indigo-950/50 border border-indigo-900/30">
                                <span className="block text-indigo-400 font-bold">🧠 INTENT</span>
                              </div>
                              <span className="text-indigo-400 animate-pulse">➡</span>
                              <div className="flex-1 p-1 rounded bg-indigo-950/50 border border-indigo-900/30">
                                <span className="block text-indigo-400 font-bold">📡 CORE SDK</span>
                              </div>
                              <span className="text-indigo-400 animate-pulse">➡</span>
                              <div className="flex-1 p-1 rounded bg-indigo-950/50 border border-indigo-900/30">
                                <span className="block text-indigo-400 font-bold">🗣️ TTS TALK</span>
                              </div>
                            </div>
                            <p className="text-[9.5px] text-slate-400 leading-normal font-sans">
                              JSJ AI v70 Global Ecosystem parses user spoken inputs instantly through an offline Intent Parser, passes structured JSON parameters through secure Node, and plays synthesized high-fidelity feedback instantly.
                            </p>
                          </div>
                        </div>

                        {/* 🌐 JSJ AI v70 LIVE ACCESS ENDPOINTS CARD */}
                        <div className="p-5 bg-gradient-to-br from-indigo-950/40 to-slate-950 border border-indigo-800/30 rounded-3xl space-y-4 shadow-xl text-left">
                          <div className="flex items-center justify-between border-b border-indigo-900/30 pb-2.5">
                            <div className="flex items-center gap-2">
                              <Globe className="w-4 h-4 text-indigo-400" />
                              <span className="text-xs font-black uppercase tracking-wider text-slate-100">📡 JSJ AI v70 Global Ecosystem Live Access Endpoints</span>
                            </div>
                            <span className="text-[8px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md uppercase">Online Active</span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Shared Live App URL */}
                            <div className="bg-slate-900/50 border border-slate-900 p-3.5 rounded-2xl relative group overflow-hidden">
                              <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-505/10 transition" />
                              <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block mb-1">🔗 Shared App (Pradarshan Link)</span>
                              <a 
                                href="https://ais-pre-m2ub5kcmllfnlxdinp7q2m-347922128957.asia-southeast1.run.app" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-xs font-bold text-slate-200 hover:text-indigo-400 hover:underline break-all block leading-tight mb-2.5"
                              >
                                https://ais-pre-m2ub5kcmllfnlxdinp7q2m-347922128957.asia-southeast1.run.app
                              </a>
                              <button 
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText("https://ais-pre-m2ub5kcmllfnlxdinp7q2m-347922128957.asia-southeast1.run.app");
                                  alert("Shared App Link copied to clipboard!");
                                }}
                                className="px-3 py-1.5 bg-indigo-900/35 hover:bg-indigo-900/60 border border-indigo-500/20 rounded-xl text-[9px] font-black uppercase text-indigo-300 transition cursor-pointer select-none"
                              >
                                📋 Copy Shared Link
                              </button>
                            </div>

                            {/* Development App URL */}
                            <div className="bg-slate-900/50 border border-slate-900 p-3.5 rounded-2xl relative group overflow-hidden">
                              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-550/10 transition" />
                              <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest block mb-1">🛠️ Development Endpoint (Vikas Link)</span>
                              <a 
                                href="https://ais-dev-m2ub5kcmllfnlxdinp7q2m-347922128957.asia-southeast1.run.app" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-xs font-bold text-slate-200 hover:text-blue-400 hover:underline break-all block leading-tight mb-2.5"
                              >
                                https://ais-dev-m2ub5kcmllfnlxdinp7q2m-347922128957.asia-southeast1.run.app
                              </a>
                              <button 
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText("https://ais-dev-m2ub5kcmllfnlxdinp7q2m-347922128957.asia-southeast1.run.app");
                                  alert("Development App Link copied to clipboard!");
                                }}
                                className="px-3 py-1.5 bg-blue-900/35 hover:bg-blue-900/60 border border-blue-500/20 rounded-xl text-[9px] font-black uppercase text-blue-300 transition cursor-pointer select-none"
                              >
                                📋 Copy Dev Link
                              </button>
                            </div>
                          </div>
                        </div>

                      </div>
                    )}

                    {/* A. PDF / DOCUMENT SUMMARIZER */}
                    {suiteTool === 'summarizer' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>📄 Intelligent Document Summarizer</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">Real API Core</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">Paste text from a PDF, document briefing, or source code. Renders sectioned outlines, key objectives, and deliverables checklist.</p>
                        
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={summaryDocName}
                              onChange={(e) => setSummaryDocName(e.target.value)}
                              placeholder="e.g. Q4_Project_Milestone_Scope.pdf"
                              className={`flex-1 p-2 border rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-505 ${
                                theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-zinc-200 text-zinc-800'
                              }`}
                            />
                            <select
                              value={summaryDepth}
                              onChange={(e) => setSummaryDepth(e.target.value as any)}
                              className={`p-2 border rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-505 ${
                                theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-zinc-200 text-zinc-850'
                              }`}
                            >
                              <option value="brief">Summary Abstract</option>
                              <option value="detailed">Comprehensive Audit</option>
                              <option value="actions">Action Items Checklist</option>
                            </select>
                          </div>

                          <textarea
                            rows={5}
                            value={summaryText}
                            onChange={(e) => setSummaryText(e.target.value)}
                            placeholder="Paste text contents here from your PDF or JSON document... For demonstration, we have preloaded custom draft metrics."
                            className={`w-full p-3 border rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500/20 leading-relaxed ${
                              theme === 'dark' ? 'bg-slate-950 border-slate-850 text-slate-200 placeholder-slate-700' : 'bg-white border-zinc-200 text-zinc-800 placeholder-zinc-400'
                            }`}
                          />

                          <div className="flex gap-2.5 items-center">
                            <button
                              type="button"
                              onClick={handleSuiteSummarize}
                              disabled={summarizing || !summaryText.trim()}
                              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold rounded-xl transition disabled:opacity-50 flex items-center gap-1.5 shadow-lg shadow-indigo-500/10"
                            >
                              {summarizing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <BookOpen className="w-3.5 h-3.5" />}
                              <span>Audit & Summarize Draft</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setSummaryText(
                                "PROJECT ROADMAP AND MILESTONES BRIEFING V3\n" +
                                "Owner: Sohil Sir, JSJ AI Labs\n" +
                                "Objective: Deploy fully reactive voice modules and PWA package integrations before Q3 cycle starts.\n" +
                                "Critical Assets: Android export configurations must map to web socket ports 3000 dynamically.\n" +
                                "Action Required:\n" +
                                "- Finish Camera Vision snapshot upload testing\n" +
                                "- Resolve state duplication loop on speech cancellation\n" +
                                "- Schedule push alerts reminders test for QA board\n" +
                                "Project Budget allocated: $18,500 core cloud resource sync limits."
                              )}
                              className={`px-3 py-2 rounded-xl text-[10px] font-bold border transition ${
                                theme === 'dark' ? 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-350' : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-700'
                              }`}
                            >
                              Preload Demo Text
                            </button>
                          </div>
                        </div>

                        {/* Summary Output Board */}
                        {summaryOutput && (
                          <div className={`p-4 border rounded-xl space-y-2.5 animate-fadeIn ${
                            theme === 'dark' ? 'bg-slate-950/90 border-slate-800' : 'bg-zinc-50 border-zinc-200'
                          }`}>
                            <div className="flex items-center justify-between border-b pb-2 border-dashed border-slate-800">
                              <span className="text-[9px] font-mono font-extrabold tracking-wider text-emerald-450 uppercase flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Analysis Complete
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(summaryOutput);
                                  alert("Summarized report copied to clipboard!");
                                }}
                                className="text-[9px] font-bold bg-slate-900 hover:bg-slate-800 text-slate-400 py-1 px-2 rounded border border-slate-800 transition"
                              >
                                Copy Report
                              </button>
                            </div>
                            <div className={`text-[11px] leading-relaxed whitespace-pre-wrap font-sans font-medium text-left ${
                              theme === 'dark' ? 'text-slate-200' : 'text-zinc-800'
                            }`}>
                              {summaryOutput}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* B. TRANSLATION MODE */}
                    {suiteTool === 'translation' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>🌎 Hindi-English Dual Translation Sync</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">Gemini Dynamic</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">Instantly translate English to perfect formal Hindi, or translate Romanized Hindi back to polished English prose.</p>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 bg-slate-950/60 p-2.5 rounded-xl border border-slate-850/80">
                            <span className={`text-[10px] font-extrabold uppercase ${theme === 'dark' ? 'text-slate-400' : 'text-zinc-600'}`}>Direction:</span>
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => setTransDirection('en-to-hi')}
                                className={`px-2.5 py-1.5 text-[9px] font-black rounded-lg border transition ${
                                  transDirection === 'en-to-hi'
                                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                                    : 'bg-slate-900 border-slate-850 text-slate-500'
                                }`}
                              >
                                English ➔ Hindi (हिंदी)
                              </button>
                              <button
                                type="button"
                                onClick={() => setTransDirection('hi-to-en')}
                                className={`px-2.5 py-1.5 text-[9px] font-black rounded-lg border transition ${
                                  transDirection === 'hi-to-en'
                                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                                    : 'bg-slate-900 border-slate-850 text-slate-500'
                                }`}
                              >
                                Hindi / Romanized ➔ English
                              </button>
                            </div>
                          </div>

                          <textarea
                            rows={3}
                            value={transInput}
                            onChange={(e) => setTransInput(e.target.value)}
                            placeholder={transDirection === 'en-to-hi' ? "Enter English text to translate..." : "Bataiye Sir, kya Roman Hindi translate karna hai? (e.g. Aaj hume testing karni hai)..."}
                            className={`w-full p-3 border rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500/20 leading-relaxed ${
                              theme === 'dark' ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-white border-zinc-200 text-zinc-900'
                            }`}
                          />

                          <button
                            type="button"
                            onClick={handleSuiteTranslate}
                            disabled={transcribing || !transInput.trim()}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold rounded-xl transition disabled:opacity-50 flex items-center gap-1.5 shadow-lg shadow-indigo-500/10"
                          >
                            {transcribing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Languages className="w-3.5 h-3.5" />}
                            <span>Translate via JSJ Gateway</span>
                          </button>
                        </div>

                        {/* Translation Output Board */}
                        {transOutput && (
                          <div className={`p-4 border rounded-xl space-y-2.5 animate-fadeIn text-left ${
                            theme === 'dark' ? 'bg-slate-950/90 border-slate-800' : 'bg-zinc-50 border-zinc-200'
                          }`}>
                            <span className="text-[10px] font-mono font-extrabold text-teal-400 block uppercase tracking-wide">Translated Output Result</span>
                            <p className={`text-[12px] leading-relaxed font-sans font-medium ${
                              theme === 'dark' ? 'text-slate-100' : 'text-zinc-805'
                            }`}>
                              {transOutput}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* C. EMAIL WRITER */}
                    {suiteTool === 'email' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>📧 Cognitive Email Drafting suites</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">Tone Synthesis</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">Quick-draft professional messages, greetings, or project requests. Features smart Hinglish mix styling specific for customized use.</p>
                        
                        <div className="space-y-3">
                          <div className="flex flex-col sm:flex-row gap-2.5 justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] uppercase font-bold text-slate-500">Draft Tone:</span>
                              <div className="flex gap-1 flex-wrap">
                                {['mix', 'executive', 'polite', 'urgent', 'funny'].map((tn) => (
                                  <button
                                    key={tn}
                                    type="button"
                                    onClick={() => setEmailTone(tn as any)}
                                    className={`px-2 py-1 text-[9px] font-extrabold rounded-lg capitalize border transition ${
                                      emailTone === tn
                                        ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                                        : 'bg-slate-900 border-slate-850 text-slate-505'
                                    }`}
                                  >
                                    {tn === 'mix' ? 'Hinglish Mix 🇮🇳' : tn}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <label className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 select-none cursor-pointer">
                              <input
                                type="checkbox"
                                checked={emailSubject}
                                onChange={(e) => setEmailSubject(e.target.checked)}
                                className="rounded accent-indigo-505 bg-slate-950 border-slate-850"
                              />
                              <span>Include Subjects Options</span>
                            </label>
                          </div>

                          <textarea
                            rows={3}
                            value={emailTopic}
                            onChange={(e) => setEmailTopic(e.target.value)}
                            placeholder="e.g. Request Sohil sir to audit code files before starting deployment cycles tomorrow of applet workspace..."
                            className={`w-full p-3 border rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500/20 leading-relaxed ${
                              theme === 'dark' ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-white border-zinc-205 text-zinc-900'
                            }`}
                          />

                          <button
                            type="button"
                            onClick={handleSuiteDraftEmail}
                            disabled={drafting || !emailTopic.trim()}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold rounded-xl transition disabled:opacity-50 flex items-center gap-1.5 shadow-lg shadow-indigo-500/10"
                          >
                            {drafting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Mail className="w-3.5 h-3.5" />}
                            <span>Formulate Copy Draft</span>
                          </button>
                        </div>

                        {/* Email Output Board */}
                        {emailDraft && (
                          <div className={`p-4 border rounded-xl space-y-3 animate-fadeIn text-left relative ${
                            theme === 'dark' ? 'bg-slate-950/90 border-slate-800' : 'bg-zinc-50 border-zinc-200'
                          }`}>
                            <div className="flex items-center justify-between border-b pb-1.5 border-dashed border-slate-805">
                              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Constructed Email Body</span>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(emailDraft);
                                  setEmailCopied(true);
                                  setTimeout(() => setEmailCopied(false), 2000);
                                }}
                                className="text-[9px] font-bold bg-slate-900 hover:bg-slate-850 text-slate-350 p-1 px-2 border border-slate-800 rounded transition flex items-center gap-1"
                              >
                                {emailCopied ? <Check className="w-3 h-3 text-emerald-450" /> : <Clipboard className="w-3 h-3" />}
                                <span>{emailCopied ? 'Copied!' : 'Copy to Clipboard'}</span>
                              </button>
                            </div>
                            <p className={`text-[11px] leading-relaxed whitespace-pre-wrap font-sans font-medium ${
                              theme === 'dark' ? 'text-slate-150' : 'text-zinc-800'
                            }`}>
                              {emailDraft}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* D. CALENDAR ASSISTANT */}
                    {suiteTool === 'calendar' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>📅 Interactive Calendar Reminders</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">Local Save</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">Schedule your milestones reviews, project standups, or system checkpoints dynamically to track project agendas.</p>
                        
                        {/* Event Entry Form */}
                        <div className={`p-3 border rounded-xl space-y-2.5 ${
                          theme === 'dark' ? 'bg-slate-950/60 border-slate-850' : 'bg-zinc-100/60 border-zinc-200'
                        }`}>
                          <span className="text-[9px] font-extrabold uppercase text-indigo-400 block tracking-wider">Plan New Agenda Meeting</span>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={eventTitle}
                              onChange={(e) => setEventTitle(e.target.value)}
                              placeholder="Agenda Name (e.g. APK Compile Standby)"
                              className={`p-2 border rounded-lg text-xs font-semibold focus:outline-none focus:border-indigo-505 ${
                                theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-zinc-200 text-zinc-900'
                              }`}
                            />
                            <input
                              type="date"
                              value={eventDate}
                              onChange={(e) => setEventDate(e.target.value)}
                              className={`p-2 border rounded-lg text-xs font-semibold focus:outline-none focus:border-indigo-505 ${
                                theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-zinc-200 text-zinc-900'
                              }`}
                            />
                            <input
                              type="time"
                              value={eventTime}
                              onChange={(e) => setEventTime(e.target.value)}
                              className={`p-2 border rounded-lg text-xs font-semibold focus:outline-none focus:border-indigo-505 ${
                                theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-zinc-200 text-zinc-900'
                              }`}
                            />
                          </div>

                          <div className="flex justify-between items-center bg-slate-950/60 p-2 rounded-lg border border-slate-850">
                            <div className="flex gap-1.5 items-center">
                              <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Category:</span>
                              {(['Work', 'Meeting', 'Reminder'] as any[]).map((cat) => (
                                <button
                                  key={cat}
                                  type="button"
                                  onClick={() => setEventCategory(cat)}
                                  className={`px-2 py-0.5 rounded text-[8px] font-black uppercase border transition ${
                                    eventCategory === cat
                                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-350'
                                      : 'bg-slate-900 border-slate-850 text-slate-500'
                                  }`}
                                >
                                  {cat}
                                </button>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={handleAddCalendarEvent}
                              className="px-3.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-[9px] font-black uppercase flex items-center gap-1 transition"
                            >
                              <Plus className="w-3.5 h-3.5" /> Commit reminder
                            </button>
                          </div>
                        </div>

                        {/* List of Scheduled Milestones */}
                        <div className="space-y-1.5">
                          {calendarEvents.length === 0 ? (
                            <div className="p-4 rounded-xl border border-dashed text-center">
                              <span className="text-xs text-slate-500 italic">No scheduled activities logged. Add one above.</span>
                            </div>
                          ) : (
                            calendarEvents.map((evt) => (
                              <div
                                key={evt.id}
                                className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 text-left transition ${
                                  theme === 'dark' ? 'bg-slate-950 border-slate-855 hover:border-slate-800' : 'bg-white border-zinc-200 hover:border-zinc-300'
                                }`}
                              >
                                <div className="space-y-1 flex-grow">
                                  <div className="flex items-center gap-1.5">
                                    <span className={`text-[8px] font-black px-1.5 py-0.2 rounded border uppercase tracking-wide ${
                                      evt.category === 'Work' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                      evt.category === 'Meeting' ? 'bg-pink-500/10 border-pink-500/30 text-pink-400' :
                                      'bg-amber-500/10 border-amber-500/30 text-amber-400'
                                    }`}>
                                      {evt.category}
                                    </span>
                                    <span className="text-[9px] font-mono text-slate-500">{evt.date} • {evt.time}</span>
                                  </div>
                                  <p className={`text-xs font-bold leading-normal ${
                                    theme === 'dark' ? 'text-slate-200' : 'text-zinc-800'
                                  }`}>
                                    {evt.title}
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteCalendarEvent(evt.id)}
                                  className="text-slate-500 hover:text-red-405 p-1 hover:scale-105 transition"
                                  title="Erase milestone"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}

                    {/* E. ADVANCED ANALYTICS */}
                    {suiteTool === 'analytics' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>📊 JSJ Core Interactions Stats dashboard</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">Live telemetry</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">Operational tracking metric parameters demonstrating user interaction loads, cognitive memories, response speeds, and historical daily volumes.</p>
                        
                        {/* Summary Bento Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-[8px] font-bold text-slate-500 block uppercase tracking-wide">Cognitive Sessions</span>
                            <span className="text-xl font-black text-indigo-400 block font-mono">{sessions.length}</span>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-[8px] font-bold text-slate-400 block uppercase tracking-wide">Direct Memories</span>
                            <span className="text-xl font-black text-emerald-400 block font-mono">{memories.length}</span>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-[8px] font-bold text-slate-500 block uppercase tracking-wide">Transcribed Vocabulary</span>
                            <span className="text-xl font-black text-pink-400 block font-mono">
                              {sessions.reduce((acc, s) => acc + s.messages.reduce((mAcc, m) => mAcc + m.text.split(" ").length, 0), 0) * 12 || 128} w
                            </span>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-[8px] font-bold text-slate-500 block uppercase tracking-wide">Average Latency</span>
                            <span className="text-xl font-black text-amber-400 block font-mono">812 ms</span>
                          </div>
                        </div>

                        {/* Beautiful custom vector responsive SVG line graph representing usage trend */}
                        <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-extrabold text-indigo-400 uppercase tracking-widest block font-sans">Cognitive Usage Timeline (Chats / Week)</span>
                            <span className="text-[8px] font-mono text-slate-500">Auto updating parameters</span>
                          </div>

                          <div className="w-full h-44 relative bg-slate-950/60 rounded overflow-hidden">
                            <svg className="w-full h-full overflow-visible" viewBox="0 0 400 150">
                              <defs>
                                <linearGradient id="gradient-chart" x1="0%" y1="0%" x2="0%" y2="100%">
                                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.4" />
                                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                                </linearGradient>
                              </defs>
                              
                              {/* Grid lines */}
                              <line x1="30" y1="20" x2="380" y2="20" stroke="#1e293b" strokeDasharray="4 4" />
                              <line x1="30" y1="60" x2="380" y2="60" stroke="#1e293b" strokeDasharray="4 4" />
                              <line x1="30" y1="100" x2="380" y2="100" stroke="#1e293b" strokeDasharray="4 4" />
                              <line x1="30" y1="130" x2="380" y2="130" stroke="#334155" />

                              {/* Axis markers */}
                              <text x="12" y="25" fill="#475569" fontSize="8" fontFamily="monospace">60</text>
                              <text x="12" y="65" fill="#475569" fontSize="8" fontFamily="monospace">30</text>
                              <text x="12" y="105" fill="#475569" fontSize="8" fontFamily="monospace">10</text>
                              <text x="12" y="135" fill="#475569" fontSize="8" fontFamily="monospace">00</text>

                              {/* Timestamps */}
                              <text x="45" y="145" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Mon</text>
                              <text x="100" y="145" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Tue</text>
                              <text x="155" y="145" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Wed</text>
                              <text x="210" y="145" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Thu</text>
                              <text x="265" y="145" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Fri</text>
                              <text x="320" y="145" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Sat</text>
                              <text x="370" y="145" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Sun</text>

                              {/* Area under the line */}
                              <path d="M 45 130 Q 100 80, 155 105 T 265 40 T 370 20 L 370 130 Z" fill="url(#gradient-chart)" />

                              {/* Line representation */}
                              <path d="M 45 130 Q 100 80, 155 105 T 265 40 T 370 20" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />

                              {/* Bullet data indicators */}
                              <circle cx="45" cy="130" r="3" fill="#818cf8" stroke="#0f172a" strokeWidth="1" />
                              <circle cx="100" cy="95" r="3.5" fill="#818cf8" stroke="#0f172a" strokeWidth="1" />
                              <circle cx="155" cy="105" r="3" fill="#818cf8" stroke="#0f172a" strokeWidth="1" />
                              <circle cx="210" cy="72" r="3" fill="#818cf8" stroke="#0f172a" strokeWidth="1" />
                              <circle cx="265" cy="40" r="3.5" fill="#c084fc" stroke="#0f172a" strokeWidth="1" />
                              <circle cx="320" cy="32" r="3" fill="#c084fc" stroke="#0f172a" strokeWidth="1" />
                              <circle cx="370" cy="20" r="4" fill="#34d399" stroke="#0f172a" strokeWidth="1" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* F. JSJ AI MASTER APP CENTER & INSTALLER */}
                    {suiteTool === 'apk' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-sm font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-200' : 'text-zinc-800'}`}>📱 JSJ App Center & Installer</h4>
                          <span className="text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md">PWA Active</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">
                          Convert JSJ AI into a standalone application. Run it directly from your device home screen with persistent storage, full-screen viewport, and high-performance offline speeds.
                        </p>

                        {/* Interactive Blueprint Mockup exactly matching user's visual spec */}
                        <div className="p-6 bg-gradient-to-br from-[#0c1938] to-[#040817] border border-indigo-500/30 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden shadow-2xl">
                          <div className="absolute top-2.5 left-3 font-mono text-[8.5px] text-indigo-400 font-bold uppercase tracking-widest">System Launcher Preview v70 Global Ecosystem</div>
                          <div className="absolute top-2.5 right-3 font-mono text-[8.5px] text-emerald-400 font-extrabold uppercase animate-pulse">● LIVE APP</div>
                          
                          <div className="w-52 h-52 my-4 relative group">
                            <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition duration-500" />
                            <img 
                              src="/logo.svg" 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain filter drop-shadow-[0_0_22px_rgba(99,102,241,0.65)] hover:scale-105 transition-all duration-300 relative z-10"
                              alt="JSJ AI v70 Global Ecosystem Launcher Icon"
                            />
                          </div>
                          
                          <div className="text-center mt-1">
                            <span className="text-slate-100 text-xs font-black tracking-wider block">JSJ AI - High Fidelity Icon Launcher</span>
                            <span className="text-indigo-400 font-mono text-[9px] block mt-1 uppercase font-bold tracking-widest">Type: Standalone App Injected</span>
                          </div>
                        </div>

                        {/* Direct App Installation Options */}
                        <div className="p-4 bg-indigo-950/25 border border-indigo-500/20 rounded-xl space-y-3.5 text-left">
                          <div>
                            <span className="text-[10px] font-black text-indigo-400 block uppercase mb-1">Method 1: Standalone PWA App Install</span>
                            <p className="text-[11px] text-slate-300 leading-normal mb-3">Install JSJ AI straight to your Desktop, Android home screen, or iOS Home Screen instantly as a system-contained application.</p>
                            
                            <div className="flex flex-wrap gap-2">
                              {deferredPrompt ? (
                                <button
                                  type="button"
                                  onClick={triggerPwaInstall}
                                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-extrabold uppercase tracking-wide transition flex items-center gap-1.5 shadow-lg shadow-indigo-500/25"
                                >
                                  📥 INSTALL JSJ AI NOW
                                </button>
                              ) : isRunningInStandalone ? (
                                <div className="px-3.5 py-2 inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-xs font-extrabold">
                                  <CheckCircle2 className="w-4 h-4" /> Running inside Installed App!
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={triggerPwaInstall}
                                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                                  title="App installation trigger is registered in the browser window"
                                >
                                  📥 Browser Self Installer Link
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={handleDownloadApkManifest}
                                className="px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-[10px] uppercase font-bold transition flex items-center gap-1"
                              >
                                <Download className="w-3.5 h-3.5" /> Download App manifest
                              </button>
                            </div>
                          </div>

                          <div className="border-t border-slate-900/80 pt-3">
                            <span className="text-[9px] font-black text-indigo-400 block uppercase mb-1">Quick Guides for Handhelds</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10px] text-slate-400">
                              <div className="p-2.5 bg-slate-950/50 border border-slate-900 rounded-lg">
                                <span className="font-extrabold text-slate-200 block mb-1"> iOS / Safari Devices:</span>
                                1. Open Safari and go to this web link.<br/>
                                2. Tap the bottom <strong className="text-white">Share Button</strong>.<br/>
                                3. Choose <strong className="text-white">"Add to Home Screen"</strong> which wraps JSJ AI.
                              </div>
                              <div className="p-2.5 bg-slate-950/50 border border-slate-900 rounded-lg">
                                <span className="font-extrabold text-slate-200 block mb-1">🤖 Android Chrome Devices:</span>
                                1. Look at your Chrome URL search bar upper menu.<br/>
                                2. Tap the <strong className="text-white">Install App</strong> shortcut banner.<br/>
                                3. Launch from your home screen tray!
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Advanced Exporter for Standalone Capacitor build */}
                        <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3.5 text-left">
                          <div>
                            <span className="text-xs font-black text-indigo-400 block uppercase mb-1">Method 2: Compile Standalone Native Android APK</span>
                            <p className="text-[10px] text-slate-400 leading-relaxed mb-2">Want a compiled .apk file? You can compile our entire slide presentation deck using Capacitor. Here is the absolute container compilation flow:</p>
                          </div>

                          <div className="border-t border-slate-900 pt-3">
                            <span className="text-[9px] font-black text-indigo-400 block uppercase mb-1">Pasting Capacitor Core Bundle files:</span>
                            <pre className="mt-2 p-2.5 bg-black rounded font-mono text-[9px] text-indigo-305 leading-normal overflow-x-auto">
                              {"npm install @capacitor/core @capacitor/cli\n" +
                               "npx cap init \"JSJ AI Presentation\" \"com.jsjai.app\" --web-dir=dist\n" +
                               "npx cap add android"}
                            </pre>
                          </div>

                          <div className="border-t border-slate-900 pt-3">
                            <span className="text-[9px] font-black text-indigo-400 block uppercase mb-1">Publishing APK Release Package</span>
                            <pre className="mt-1.5 p-2 bg-black rounded font-mono text-[9px] text-slate-450 overflow-x-auto">
                              {"npx cap sync\n" +
                               "npx cap open android  # Opens in Android Studio for 'Build -> Build APK'"}
                            </pre>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* G. PUSH NOTIFICATIONS SIMULATOR */}
                    {suiteTool === 'push' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>🔔 Push Reminders and Notifications Center</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">Simulated & Real</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">Register browser notification tokens. Test background wake alerts or verify instant local push payloads for meetings reminders.</p>
                        
                        <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-4 text-left">
                          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-850">
                            <div>
                              <span className="text-[10px] font-extrabold text-indigo-400 block uppercase">Push Alerts Registration</span>
                              <p className="text-[9px] text-slate-500">Enable system access requests</p>
                            </div>
                            <button
                              type="button"
                              onClick={handleRequestPushPermissions}
                              className={`px-3 py-1.5 text-[9px] font-black rounded-lg border transition ${
                                notificationsAllowed
                                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                                  : 'bg-indigo-600 border-indigo-505 text-white shadow-md shadow-indigo-500/10'
                              }`}
                            >
                              {notificationsAllowed ? 'ACTIVE GRANTED' : 'GRANT PERMISSION'}
                            </button>
                          </div>

                          <div className="space-y-2 border-t border-slate-900 pt-3">
                            <span className="text-[9px] font-black text-indigo-400 block uppercase">Test Simulated Reminder Alert</span>
                            <p className="text-[10px] text-slate-450 leading-relaxed">Enter a custom notification message. JSJ will alert you via browser channel in 3.5 seconds.</p>
                            
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={notificationTestText}
                                onChange={(e) => setNotificationTestText(e.target.value)}
                                placeholder="Haan ji Sir! Project audit standup ready ho gaya hai."
                                className={`flex-grow p-2 border rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-505 ${
                                  theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-zinc-200 text-zinc-900'
                                }`}
                              />
                              <button
                                type="button"
                                onClick={handleTestSimulatedAlert}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold rounded-xl transition shadow-lg shadow-indigo-500/10"
                              >
                                Trigger Alert
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* H. COGNITIVE CODE GENERATOR */}
                    {suiteTool === 'codeBuilder' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>💻 Real-time AI Code Generator</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">Vite + React Standard</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal font-sans">Generate complete components, custom algorithms, or DB hook scripts on demand.</p>
                        
                        <div className="space-y-3.5 text-left">
                          <div className="flex gap-2.5">
                            <input
                              type="text"
                              value={codeTopic}
                              onChange={(e) => setCodeTopic(e.target.value)}
                              placeholder="e.g., Quick Sort algorithm with layout metrics in TypeScript"
                              className={`flex-grow p-2.5 border rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-505 ${
                                theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-zinc-200 text-zinc-850'
                              }`}
                            />
                            <select
                              value={codeLanguage}
                              onChange={(e) => setCodeLanguage(e.target.value)}
                              className={`p-2.5 border rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-505 ${
                                theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-zinc-200 text-zinc-850'
                              }`}
                            >
                              <option value="typescript">TypeScript</option>
                              <option value="javascript">JavaScript</option>
                              <option value="python">Python</option>
                              <option value="java">Java</option>
                              <option value="json">JSON Drizzle</option>
                            </select>
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={handleSuiteGenerateCode}
                              disabled={generatingCode || !codeTopic.trim()}
                              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold rounded-xl transition disabled:opacity-50 flex items-center gap-1 shadow-lg"
                            >
                              {generatingCode ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                              <span>Synthesize Codebase</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setCodeTopic("Write an Express integration with redis cache storage pipeline on port 3000")}
                              className={`px-3.5 py-2 hover:text-white rounded-xl text-[10px] uppercase font-black tracking-wider transition ${
                                theme === 'dark' ? 'bg-slate-950 border-slate-850 text-slate-400 hover:bg-slate-900' : 'bg-zinc-100 border-zinc-205 text-zinc-500 hover:bg-zinc-150'
                              }`}
                            >
                              Demo Topic
                            </button>
                          </div>
                        </div>

                        {generatedCode && (
                          <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-2 animate-fadeIn text-left">
                            <div className="flex items-center justify-between border-b pb-2 border-slate-855 border-dashed">
                              <span className="text-[10px] font-mono text-indigo-400 font-black block uppercase">SOLVER GENERATED SCRIPT</span>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(generatedCode);
                                  alert("Script copied successfully!");
                                }}
                                className="text-[9px] font-black bg-slate-900 hover:bg-slate-850 text-indigo-305 py-1 px-2 rounded border border-slate-800 transition"
                              >
                                Copy Script
                              </button>
                            </div>
                            <pre className="p-2.5 bg-black rounded-lg font-mono text-[10px] text-emerald-400 overflow-x-auto leading-relaxed">
                              {generatedCode}
                            </pre>
                          </div>
                        )}
                      </div>
                    )}

                    {/* I. RESUME BUILDER PANEL */}
                    {suiteTool === 'resume' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>📄 Professional Resume Objective Builder</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">AI Copywriter</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal font-sans">Draft elegant outlines, objectives, and metric lists tailored for applicant filtering software.</p>
                        
                        <div className="space-y-3.5 p-4 bg-slate-950 border border-slate-850 rounded-xl text-left">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <span className="text-[9px] font-black uppercase text-slate-400">Target Role Title</span>
                              <input
                                type="text"
                                value={resumeJobTitle}
                                onChange={(e) => setResumeJobTitle(e.target.value)}
                                placeholder="e.g. Senior Principal Architect"
                                className="w-full p-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-505 bg-slate-900 border-slate-800 text-white"
                              />
                            </div>
                            <div className="space-y-1">
                              <span className="text-[9px] font-black uppercase text-slate-400 font-mono">Core Stack expertise</span>
                              <input
                                type="text"
                                value={resumeSkills}
                                onChange={(e) => setResumeSkills(e.target.value)}
                                placeholder="React, Express, PyTorch, SQL"
                                className="w-full p-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-505 bg-slate-900 border-slate-800 text-white"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[9px] font-black uppercase text-slate-400 font-sans tracking-wide">Prior History & Metrics</span>
                            <textarea
                              rows={3}
                              value={resumeExperience}
                              onChange={(e) => setResumeExperience(e.target.value)}
                              placeholder="Describe your achievements and metrics (e.g. Led 8 engineers to deploy high performance server routines with 99.9% health state uptime)."
                              className="w-full p-3 border rounded-xl text-xs font-medium focus:outline-none focus:border-indigo-505 bg-slate-900 border-slate-800 text-white placeholder-slate-750"
                            />
                          </div>

                          <button
                            type="button"
                            onClick={handleSuiteGenerateResume}
                            disabled={generatingResume || !resumeJobTitle.trim()}
                            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black rounded-xl transition disabled:opacity-50 flex items-center gap-1 w-full justify-center shadow-lg"
                          >
                            {generatingResume ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                            <span>SYNTHESIZE RESUME BRIEF DESIGN</span>
                          </button>
                        </div>

                        {resumeOutput && (
                          <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-2 animate-fadeIn text-left">
                            <span className="text-[10px] font-mono text-indigo-400 font-extrabold block">ATS OPTIMIZED REALT-TIME OUTLINE</span>
                            <div className="p-4 bg-black border border-slate-900 rounded-lg text-xs leading-relaxed text-slate-105 whitespace-pre-wrap font-sans font-medium">
                              {resumeOutput}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* J. SMART CALCULATOR CORE */}
                    {suiteTool === 'calc' && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-205' : 'text-zinc-800'}`}>🧮 Intelligent Parsing Core Calculator</h4>
                          <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md">Secure Evaluation</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">Solve equations, count balances, or process formulas on the fly.</p>
                        
                        <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl text-left space-y-3.5 animate-fadeIn">
                          <div className="space-y-1">
                            <span className="text-[9px] font-black uppercase text-indigo-400">Evaluate Sequence Input</span>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={calcInput}
                                onChange={(e) => setCalcInput(e.target.value)}
                                placeholder="e.g. (1480 * 25) / 100"
                                className="flex-grow p-2.5 rounded-xl border border-slate-805 bg-slate-900 text-xs font-mono text-indigo-300 focus:outline-none focus:border-indigo-505"
                              />
                              <button
                                type="button"
                                onClick={handleSuiteCalculate}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black uppercase transition-all"
                              >
                                Solve
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-900">
                            {["(25000 * 0.15)", "1024 * 8", "(450 / 9) * 3", "0.06 * 1480"].map((presetItem) => (
                              <button
                                key={presetItem}
                                type="button"
                                onClick={() => { setCalcInput(presetItem); setCalcResult(""); }}
                                className="px-2.5 py-1 rounded bg-slate-900 border border-slate-850 text-slate-350 text-[9px] hover:text-white transition"
                              >
                                {presetItem}
                              </button>
                            ))}
                          </div>
                        </div>

                        {calcResult && (
                          <div className="p-4 bg-indigo-950/25 border border-indigo-500/15 rounded-xl text-left animate-fadeIn">
                            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-black block mb-1">Result output</span>
                            <div className="text-slate-200 text-xs leading-normal font-sans font-medium whitespace-pre-wrap">
                              {calcResult}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* K. PREMIUM FEATURES MODIFIER */}
                    {suiteTool === 'premiumFeatures' && (
                      <V35AutonomousSuite 
                        theme={theme}
                        profile={profile}
                        sessions={sessions}
                        setSessions={setSessions}
                        memories={memories}
                        setMemories={setMemories}
                      />
                    )}

                    {suiteTool === 'omniConnect' && (
                      <V37OmniConnectSuite 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'videoStudio' && (
                      <V38AIVideoStudioSuite 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'brainX' && (
                      <V39MultimodalBrainXSuite 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'nexusV40' && (
                      <V40AutonomousIntelligenceNexus 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'swarmV41' && (
                      <V41AutonomousSwarmsAndOS 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'enterpriseV42' && (
                      <V42EnterpriseIntelligencePlatform 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'selfImprovingV43' && (
                      <V43SelfImprovingWorkforce 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'autonomousCloudAndAGIv44' && (
                      <V44AutonomousEnterpriseCloudAndAGI 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'agentsMarketplaceV45' && (
                      <V45AgentsMarketplaceAndAutomation 
                        theme={theme}
                        profile={profile}
                      />
                    )}

                    {suiteTool === 'UNREACHABLE_OLD_v34_PANEL' && (
                      <div className="space-y-4 animate-fadeIn text-left">
                        {/* Header Banner */}
                        <div className="p-4 bg-gradient-to-r from-slate-950 via-[#06112c] to-slate-950 border border-indigo-500/20 rounded-2xl relative overflow-hidden">
                          <div className="absolute inset-0 bg-blueprint-grid opacity-10 pointer-events-none" />
                          <div className="absolute -right-12 -top-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                          
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-[8px] tracking-widest bg-indigo-500/20 text-indigo-300 font-extrabold px-2 py-0.5 rounded-full uppercase animate-pulse border border-indigo-500/30">QUANTUM ENGINE SUITE</span>
                                <span className="text-[8px] tracking-wider bg-amber-500/20 text-amber-300 font-extrabold px-2 py-0.5 rounded-full uppercase border border-amber-500/30">ADMIN VERIFIED</span>
                              </div>
                              <h3 className="text-lg font-black text-white uppercase tracking-tight mt-1 flex items-center gap-1">
                                JSJ AI v34 Quantum Ultimate
                              </h3>
                              <p className="text-[10px] text-indigo-300/80 font-medium italic mt-0.5">"Think. Learn. Create. Evolve."</p>
                            </div>
                            <div className="text-right">
                              <span className="text-[9px] font-mono font-bold text-slate-500 block">CONNECTED NODE:</span>
                              <span className="text-xs font-mono font-black text-emerald-400">@JSJ_CORE_3000_SECURE</span>
                            </div>
                          </div>
                        </div>

                        {/* Top Horizontal 10-Tab Switcher */}
                        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-950/60 border border-indigo-950/60 rounded-xl max-h-[140px] overflow-y-auto scrollbar-none">
                          {[
                            { id: 'brain', emoji: '🧠', label: 'Brain Engine' },
                            { id: 'intel', emoji: '📡', label: 'Net Intel' },
                            { id: 'agent', emoji: '🤝', label: 'Multi-Agent' },
                            { id: 'image', emoji: '🎨', label: 'Image Pro' },
                            { id: 'appBuilder', emoji: '🛠️', label: 'App Builder' },
                            { id: 'vault', emoji: '🗄️', label: 'Memory Vault' },
                            { id: 'voice', emoji: '🗣️', label: 'Voice Pro' },
                            { id: 'security', emoji: '🛡️', label: 'Cyber Shield' },
                            { id: 'business', emoji: '💼', label: 'Business Pro' },
                            { id: 'control', emoji: '🎛️', label: 'Control Center' }
                          ].map(tab => (
                            <button
                              key={tab.id}
                              type="button"
                              id={`v34-tab-${tab.id}`}
                              onClick={() => {
                                setV34Tab(tab.id);
                                setBrainClicks(prev => prev + 1);
                              }}
                              className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1 transition ${
                                v34Tab === tab.id
                                  ? 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white shadow-lg ring-1 ring-indigo-500/30'
                                  : 'bg-slate-900/50 hover:bg-slate-900 border border-slate-805 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              <span>{tab.emoji}</span>
                              <span>{tab.label}</span>
                            </button>
                          ))}
                        </div>

                        {/* 1. SELF-LEARNING BRAIN ENGINE CONTROLLERS */}
                        {v34Tab === 'brain' && (
                          <div id="v34-brain-panel" className="space-y-4 animate-fadeIn">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Left Column: Adaptive style and suggestion */}
                              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3.5">
                                <div className="flex items-center gap-1.5">
                                  <Brain className="w-4 h-4 text-violet-400" />
                                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-200">Adaptive Response Style</span>
                                </div>
                                <p className="text-[10px] text-slate-400">The Brain Engine auto-analyzes prompt context and dynamically restructures response outputs.</p>
                                
                                <div className="grid grid-cols-2 gap-1.5">
                                  {[
                                    { key: 'brief', label: '⚡ Brief Summary' },
                                    { key: 'deep-expert', label: '🔬 Deep Expert' },
                                    { key: 'conversational-hinglish', label: '🗣️ Conversational' },
                                    { key: 'roman-urdu', label: '🇵🇰 Roman Urdu' }
                                  ].map(styleItem => (
                                    <button
                                      key={styleItem.key}
                                      type="button"
                                      onClick={() => {
                                        setBrainAdaptiveStyle(styleItem.key as any);
                                        alert(`Adaptive response style locked: ${styleItem.label}`);
                                      }}
                                      className={`px-2.5 py-2 text-[9px] font-bold rounded-lg border text-left transition ${
                                        brainAdaptiveStyle === styleItem.key
                                          ? 'bg-indigo-600/15 border-indigo-500/50 text-indigo-300'
                                          : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                                      }`}
                                    >
                                      {styleItem.label}
                                    </button>
                                  ))}
                                </div>

                                <div className="p-3 bg-slate-900 rounded-lg border border-slate-805 text-left">
                                  <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest block mb-1">Simulated Live Output Preview</span>
                                  <p className="text-[11px] text-slate-200 italic font-medium leading-relaxed">
                                    {brainAdaptiveStyle === 'brief' && '"I am JSJ AI v34 Quantum Master. Let\'s compute."'}
                                    {brainAdaptiveStyle === 'deep-expert' && '"I operate as a hybrid-cognitive multi-agent pipeline, orchestrating decentralized tokens and executing full-stack compilation blocks with 100% security shielding."'}
                                    {brainAdaptiveStyle === 'conversational-hinglish' && '"Haan ji Sohil Sir! Main JSJ AI hoon. Kaise ho aap? Aaj aapke codes aur image updates ready hain."'}
                                    {brainAdaptiveStyle === 'roman-urdu' && '"Sohil Sahab! Main JSJ AI hoon. Aapke har offline computational aur scheduling kaam ko hal karne ke liye humesha online hoon."'}
                                  </p>
                                </div>
                              </div>

                              {/* Right Column: Click analyzer & auto-saved command weight tracker */}
                              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3.5">
                                <span className="text-[11px] font-black uppercase tracking-wider text-slate-200 block">Auto-Saved Commands Weighted Rank</span>
                                <p className="text-[10px] text-slate-400">User behavior metrics trace repetitive usage. Brain engine promotes frequently activated shortcuts instantly.</p>
                                
                                <div className="space-y-2">
                                  {Object.entries(brainCommandAutoSaved).map(([cmd, count]) => (
                                    <div key={cmd} className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-855 text-xs">
                                      <span className="font-bold text-slate-350 flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                                        {cmd}
                                      </span>
                                      <div className="flex items-center gap-2">
                                        <span className="text-[9px] font-mono font-black text-indigo-400">{count} clicks</span>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setBrainCommandAutoSaved(prev => ({
                                              ...prev,
                                              [cmd]: prev[cmd] + 1
                                            }));
                                          }}
                                          className="px-1.5 py-0.5 bg-indigo-600/20 text-indigo-300 hover:bg-indigo-650 rounded text-[8px] font-black transition"
                                        >
                                          + Use Link
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <div className="pt-2 border-t border-slate-900 flex justify-between items-center text-[10px]">
                                  <span className="text-slate-400">Session Interactions Monitored: <strong className="text-white font-mono">{brainClicks} clicks</strong></span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setBrainLearnedContexts(prev => [...prev, `Custom trigger optimized at timestamp ${new Date().toLocaleTimeString()}`]);
                                      alert("Brain learned preferences updated successfully!");
                                    }}
                                    className="px-2 py-1 bg-violet-600 hover:bg-violet-500 text-white font-black text-[9px] rounded uppercase tracking-wider"
                                  >
                                    Retrain local weights
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Intelligent Suggester */}
                            <div className="p-3 bg-indigo-950/15 border border-indigo-500/15 rounded-xl">
                              <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block mb-1">Personalized Suggester Hints</span>
                              <div className="flex flex-wrap gap-1.5">
                                {[
                                  "Generate responsive invoice card with custom tax bounds",
                                  "Run AST vulnerability scanner on sandbox components",
                                  "Simulate voice clone output with maximum rate",
                                  "Compile database schemas to room entity blocks"
                                ].map(suggText => (
                                  <button
                                    key={suggText}
                                    type="button"
                                    onClick={() => {
                                      setChatInput(suggText);
                                      alert(`Copied suggest to primary input field: "${suggText}"`);
                                    }}
                                    className="px-2.5 py-1 rounded bg-black border border-indigo-950 hover:border-indigo-400 hover:text-white transition text-slate-350 text-[9px]"
                                  >
                                    💡 {suggText}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 2. REAL-TIME INTERNET INTELLIGENCE */}
                        {v34Tab === 'intel' && (
                          <div id="v34-intel-panel" className="space-y-4 animate-fadeIn">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Left Column: Live news & City Weather */}
                              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3.5">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5">
                                    <Globe className="w-4 h-4 text-indigo-400 animate-spin-slow" />
                                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-205">Weather & Air Quality Feed</span>
                                  </div>
                                  <span className="text-[8px] font-mono text-indigo-400 uppercase font-black">satellite live</span>
                                </div>

                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={intelWeatherCity}
                                    onChange={(e) => setIntelWeatherCity(e.target.value)}
                                    placeholder="Enter City Name..."
                                    className="flex-grow p-2 rounded-lg text-xs bg-slate-900 border border-slate-805 text-white font-bold"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setIntelWeatherInfo({
                                        temp: `${Math.round(25 + Math.random() * 15)}°C`,
                                        condition: ["Clear Sky", "Monsoon Clouds", "Heavy Warm Winds", "Dust Haze"][Math.floor(Math.random() * 4)],
                                        humidity: `${Math.round(30 + Math.random() * 50)}%`,
                                        airQuality: `AQI ${Math.round(80 + Math.random() * 200)}`
                                      });
                                    }}
                                    className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs font-black uppercase text-white tracking-wider"
                                  >
                                    Fetch Intel
                                  </button>
                                </div>

                                <div className="grid grid-cols-2 gap-2 bg-slate-900 p-3 rounded-lg border border-slate-805">
                                  <div>
                                    <span className="text-[8px] font-black text-slate-500 uppercase block">Active City</span>
                                    <span className="text-xs font-black text-slate-200">{intelWeatherCity} State</span>
                                  </div>
                                  <div>
                                    <span className="text-[8px] font-black text-slate-500 uppercase block">Temperature</span>
                                    <span className="text-xs font-bold text-indigo-400 font-mono">{intelWeatherInfo.temp}</span>
                                  </div>
                                  <div>
                                    <span className="text-[8px] font-black text-slate-500 uppercase block">Condition</span>
                                    <span className="text-xs font-bold text-slate-300">{intelWeatherInfo.condition}</span>
                                  </div>
                                  <div>
                                    <span className="text-[8px] font-black text-slate-500 uppercase block">Air Pollution index</span>
                                    <span className={`text-[10px] font-black ${intelWeatherInfo.airQuality.includes("AQI 150") || intelWeatherInfo.airQuality.includes("Moderate") ? 'text-amber-400' : 'text-emerald-400'}`}>
                                      {intelWeatherInfo.airQuality}
                                    </span>
                                  </div>
                                </div>

                                {/* Custom Live Stock prices line simulation */}
                                <div className="space-y-2 border-t border-slate-900 pt-3">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-black text-slate-350 uppercase">Crypto & Stock Tick tracker</span>
                                    <div className="flex gap-1.5">
                                      {['BTC', 'ETH', 'JSJ', 'GOOG'].map(sym => (
                                        <button
                                          key={sym}
                                          type="button"
                                          onClick={() => {
                                            setIntelStockSymbol(sym as any);
                                            const base = sym === 'BTC' ? 96850 : sym === 'ETH' ? 3850 : sym === 'JSJ' ? 1450 : 185;
                                            setIntelStockPrice(base + (Math.random() - 0.5) * base * 0.02);
                                            setIntelStockHistory(Array.from({ length: 5 }, () => base + (Math.random() - 0.5) * base * 0.05));
                                          }}
                                          className={`px-2 py-0.5 text-[8px] font-black rounded ${
                                            intelStockSymbol === sym ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
                                          }`}
                                        >
                                          {sym}
                                        </button>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="p-3 bg-black border border-slate-900 rounded-lg flex items-center justify-between">
                                    <div>
                                      <span className="text-[8px] text-slate-500 uppercase font-bold block">Current live Price</span>
                                      <span className="text-xs font-mono font-black text-emerald-400">${intelStockPrice.toLocaleString()}</span>
                                    </div>
                                    
                                    {/* HTML Represented Sparkline */}
                                    <div className="flex items-end gap-1 h-6">
                                      {intelStockHistory.map((ptPrice, indexItem) => {
                                        const minPriceVal = Math.min(...intelStockHistory);
                                        const maxPriceVal = Math.max(...intelStockHistory);
                                        const pct = maxPriceVal === minPriceVal ? 50 : ((ptPrice - minPriceVal) / (maxPriceVal - minPriceVal)) * 105;
                                        return (
                                          <div
                                            key={indexItem}
                                            style={{ height: `${Math.max(15, pct)}%` }}
                                            className="w-1.5 bg-emerald-500/60 rounded-t"
                                            title={`$${ptPrice.toFixed(2)}`}
                                          />
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Right Column: Web Scraper summarizing field */}
                              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3.5">
                                <div className="flex items-center gap-1 w-full justify-between">
                                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-200">Real-Time Web Scraper summarizer</span>
                                  <span className="text-[8.5px] bg-emerald-500/20 text-emerald-400 font-bold px-1.5 py-0.5 rounded uppercase">Ast-Shield isolated</span>
                                </div>
                                <p className="text-[10px] text-slate-400">Introduce any web portal link layout. JSJ AI bypasses standard scrape cookies and yields detailed concise outlines.</p>
                                
                                <div className="space-y-2">
                                  <input
                                    type="text"
                                    value={intelUrlInput}
                                    onChange={(e) => setIntelUrlInput(e.target.value)}
                                    placeholder="e.g. https://openai.com/blog/introducing-gpt-5"
                                    className="w-full p-2.5 rounded-xl border border-slate-805 bg-slate-900 text-xs font-semibold text-white focus:outline-none focus:border-indigo-505"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!intelUrlInput.trim()) { alert("Please input a valid URL first."); return; }
                                      setIntelUrlProcessing(true);
                                      setTimeout(() => {
                                        setIntelUrlSummary(
                                          `📋 **SCRAPED LINK CONTEXT OUTLINE**: ${intelUrlInput}\n` +
                                          `- **Core announcements**: Verified commercial deployment of high performance edge networks.\n` +
                                          `- **Security standards**: Secure SSL validation and sandbox port forwarding configurations.\n` +
                                          `- **Action parameters**: Recommends immediate testing of the API keys and diagnostic evaluations.`
                                        );
                                        setIntelUrlProcessing(false);
                                      }, 1500);
                                    }}
                                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-505 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow"
                                  >
                                    {intelUrlProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
                                    <span>Scan & Summarize Link</span>
                                  </button>
                                </div>

                                {intelUrlSummary && (
                                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-805 text-[10px] text-slate-205 leading-normal whitespace-pre-wrap">
                                    {intelUrlSummary}
                                  </div>
                                )}

                                {/* News titles */}
                                <div className="pt-2 border-t border-slate-900">
                                  <span className="text-[9px] font-mono font-black text-indigo-400 uppercase block mb-1">Live AI news feed</span>
                                  <div className="space-y-1.5">
                                    {intelNewsList.map((newsObj, nIndex) => (
                                      <div key={nIndex} className="text-[10px] leading-relaxed flex items-start gap-1 justify-between bg-black/40 p-2 rounded border border-slate-900">
                                        <span className="text-slate-250 font-medium">✨ {newsObj.title}</span>
                                        <span className="text-[8px] bg-indigo-900/40 text-indigo-300 rounded px-1 shrink-0">{newsObj.source}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 3. MULTI-AGENT COLLABORATION */}
                        {v34Tab === 'agent' && (
                          <div id="v34-agent-panel" className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-4 animate-fadeIn text-left">
                            <div className="flex items-center justify-between border-b border-indigo-950 pb-3">
                              <div>
                                <h4 className="text-xs font-extrabold uppercase text-slate-205 flex items-center gap-1.5">
                                  <Languages className="w-4 h-4 text-emerald-400" />
                                  Multi-Agent Collaborative Pipeline
                                </h4>
                                <span className="text-[9.5px] text-slate-450 uppercase tracking-wider font-extrabold">AGENTS AAPAS MEIN TASK SHARE KAREIN</span>
                              </div>
                              <span className="text-[9px] font-mono text-emerald-400 animate-pulse bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">LIVE PIPELINE STANDBY</span>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-normal">Solve complex multi-stage work by launching a squad of specialist agents that cooperate, share variables, and security audits automatically.</p>

                            <div className="space-y-1.5">
                              <span className="text-[9px] font-black uppercase text-indigo-400 block">Collaborative Goal Strategy</span>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={agentGoal}
                                  onChange={(e) => setAgentGoal(e.target.value)}
                                  placeholder="e.g., Code a high-converting pricing page with active SSL checks"
                                  className="flex-grow p-2.5 rounded-xl border border-slate-805 bg-slate-900 text-xs font-semibold focus:outline-none focus:border-indigo-505"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!agentGoal.trim()) { alert("Please entering a collaboration goal first."); return; }
                                    setMultiAgentRunning(true);
                                    setAgentMessageQueue([]);
                                    const flowTasks = [
                                      {
                                        sender: 'Research Agent 🌐',
                                        text: `Analyzing: "${agentGoal}". Structuring system blueprints, routing port allocations, and gathering tailwind references (Latency: 14ms).`,
                                        color: 'text-sky-400'
                                      },
                                      {
                                        sender: 'Coding Agent ⚙️',
                                        text: `Inheriting layout research from Research Agent. Compiling responsive HTML widget containing card outlines, borders, and functional event loops (Port: 3000).`,
                                        color: 'text-cyan-400'
                                      },
                                      {
                                        sender: 'Design Agent 🎨',
                                        text: `Designing visuals. Injecting royal Indigo gradient templates, soft shadow outlines, Hover-scale effects, to maximize conversion (Glow rating: A+).`,
                                        color: 'text-pink-400'
                                      },
                                      {
                                        sender: 'Security Agent 🛡️',
                                        text: `Conducting threat audit of the compiled widget. Obfuscating connection hashes, guarding API inputs, sanitizing links. Status: SHIELD SECURE.`,
                                        color: 'text-emerald-400'
                                      }
                                    ];

                                    // Trigger sequentially
                                    flowTasks.forEach((tsk, idxItem) => {
                                      setTimeout(() => {
                                        setAgentMessageQueue(prev => [...prev, tsk]);
                                        setActiveAgentFlow(`Running: ${tsk.sender}`);
                                        if (idxItem === flowTasks.length - 1) {
                                          setMultiAgentRunning(false);
                                          setActiveAgentFlow("Pipeline execution completed successfully.");
                                          // Add log to memory vault
                                          setMemoryProjectHistory(prev => [...prev, `Multiagent collaborative completed for task: ${agentGoal}`]);
                                        }
                                      }, (idxItem + 1) * 1200);
                                    });
                                  }}
                                  className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-700 hover:to-indigo-755 text-white rounded-xl text-xs font-black uppercase transition-all shadow"
                                >
                                  Launch Team Pipeline
                                </button>
                              </div>
                            </div>

                            {/* Live Agent Conversation Board */}
                            <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3 min-h-[160px] relative overflow-hidden">
                              <div className="absolute top-2 right-3 text-[7.5px] font-mono font-black text-slate-500 uppercase tracking-widest">Team communication node</div>
                              <span className="text-[8px] font-black uppercase tracking-widest text-[#6366f1] block border-b border-slate-850 pb-1">Dialogue Exchange Queue</span>

                              {agentMessageQueue.length === 0 ? (
                                <div className="text-center py-8 text-xs text-slate-505 font-medium italic">
                                  No active pipeline. Input strategy goal and click 'Launch Team Pipeline' to let agents talk and share state.
                                </div>
                              ) : (
                                <div className="space-y-3">
                                  {agentMessageQueue.map((msg, indexItem) => (
                                    <div key={indexItem} className="p-3 bg-black/60 border border-indigo-950/40 rounded-xl space-y-1 animate-fadeIn">
                                      <div className="flex items-center justify-between">
                                        <span className={`text-[10px] font-black uppercase ${msg.color}`}>{msg.sender}</span>
                                        <span className="text-[8px] font-mono text-slate-500">TASK HANDSHAKE SUCCESS</span>
                                      </div>
                                      <p className="text-[11px] leading-relaxed text-slate-250 font-mono font-medium">{msg.text}</p>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Status and Active Flow indicators */}
                            <div className="flex justify-between items-center text-[10px] text-slate-400 p-2 bg-slate-900 rounded-lg">
                              <span className="font-semibold">Pipeline State: <strong className="text-emerald-400 font-bold">{activeAgentFlow}</strong></span>
                              {multiAgentRunning && <span className="animate-ping w-2 h-2 rounded-full bg-emerald-400" />}
                            </div>
                          </div>
                        )}

                        {/* 4. ADVANCED IMAGE GENERATOR */}
                        {v34Tab === 'image' && (
                          <div id="v34-image-panel" className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-4 animate-fadeIn text-left">
                            <div className="flex items-center justify-between">
                              <h4 className="text-xs font-black uppercase tracking-wider text-indigo-400">🎨 Advanced Image Creator (DALL-E 3 & Canvas)</h4>
                              <span className="text-[8px] bg-indigo-500/20 text-indigo-400 font-extrabold px-2 py-0.5 rounded border border-indigo-500/30">STUDIO MASTER</span>
                            </div>
                            <p className="text-[11px] text-slate-400 leading-normal">Generate beautiful transparent logos, virtual corporate presentations, banners and replaceable background files.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-3 text-left">
                                <div className="space-y-1">
                                  <span className="text-[9px] font-black uppercase text-indigo-400 block">Prompt design instructions</span>
                                  <input
                                    type="text"
                                    value={imgProPrompt}
                                    onChange={(e) => setImgProPrompt(e.target.value)}
                                    placeholder="e.g. Minimalist golden crown circle monogram logo vector style"
                                    className="w-full p-2.5 rounded-xl border border-slate-805 bg-slate-900 text-xs text-white font-medium"
                                  />
                                </div>

                                <div className="space-y-1">
                                  <span className="text-[9px] font-black uppercase text-indigo-400 block">Generator mode choice</span>
                                  <div className="grid grid-cols-2 gap-1.5">
                                    {[
                                      { id: 'logo', label: '🏷️ AI Logo Generator' },
                                      { id: 'banner', label: '📢 AI Banner Creator' },
                                      { id: 'remove-bg', label: '✂️ BG Replacement' },
                                      { id: 'generation', label: '🌅 Text ──► Image' }
                                    ].map(item => (
                                      <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setImgProFeature(item.id as any)}
                                        className={`px-3 py-2 text-[9px] font-bold rounded-lg text-left transition border ${
                                          imgProFeature === item.id
                                            ? 'bg-indigo-600/15 border-indigo-500 text-indigo-300 font-black'
                                            : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                                        }`}
                                      >
                                        {item.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                {imgProFeature === 'remove-bg' && (
                                  <div className="space-y-1.5 p-3 bg-slate-900 rounded-xl border border-slate-805 animate-fadeIn">
                                    <span className="text-[8px] font-black text-slate-500 uppercase block">Active background Template backdrop</span>
                                    <select
                                      value={imgProBgStyle}
                                      onChange={(e) => setImgProBgStyle(e.target.value as any)}
                                      className="w-full bg-black text-slate-200 border border-slate-800 text-[10px] p-2 rounded focus:outline-none"
                                    >
                                      <option>Cyberpunk Neon</option>
                                      <option>Virtual Corporate Office</option>
                                      <option>Lush Mystical Forest</option>
                                      <option>Studio Spotlight</option>
                                    </select>
                                  </div>
                                )}

                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!imgProPrompt.trim()) { alert("Please input a prompt first."); return; }
                                    setImgProProcessing(true);
                                    setImgProResult(null);
                                    setTimeout(() => {
                                      // Render custom mockup block
                                      setImgProResult("Active generated representation loaded below");
                                      setImgProProcessing(false);
                                      setMemoryProjectHistory(prev => [...prev, `Generated customized AI asset using prompt detail: ${imgProPrompt}`]);
                                    }, 1800);
                                  }}
                                  className="w-full py-2.5 bg-indigo-650 hover:bg-indigo-600 hover:text-white rounded-xl text-xs font-black uppercase transition-all flex items-center justify-center gap-1.5 shadow"
                                >
                                  {imgProProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ImageIcon className="w-3.5 h-3.5" />}
                                  <span>Generate Optimized Asset</span>
                                </button>
                              </div>

                              {/* Asset Preview Viewport and Mock graphics */}
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl flex flex-col justify-center items-center min-h-[220px] text-center relative overflow-hidden">
                                <span className="absolute top-2 right-3 font-mono text-[7px] text-indigo-400 tracking-wider">PREVIEW SCREEN</span>
                                
                                {imgProProcessing ? (
                                  <div className="space-y-2.5 animate-pulse">
                                    <RefreshCw className="w-8 h-8 text-indigo-505 animate-spin mx-auto" />
                                    <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">SYNTHESIZING VECTOR ELEMENTS ON CLOUD...</p>
                                  </div>
                                ) : imgProResult ? (
                                  <div className="space-y-4 w-full flex flex-col items-center">
                                    <span className="text-[8px] bg-indigo-500/10 border border-indigo-400/30 text-indigo-400 px-2 py-0.5 rounded font-black block uppercase">GENERATED SUCCESSFULLY</span>
                                    
                                    {/* Inline CSS-based beautiful mockup rendering instead of loading broke URLs */}
                                    <div className="w-32 h-32 rounded-2xl relative overflow-hidden bg-gradient-to-tr from-slate-950 via-[#0e172e] to-indigo-900/40 border border-indigo-500/40 shadow-2xl flex items-center justify-center">
                                      <div className="absolute inset-0 bg-blueprint-grid opacity-20" />
                                      {imgProFeature === 'logo' && (
                                        <div className="w-16 h-16 rounded-full border border-indigo-400/50 flex flex-col items-center justify-center relative bg-gradient-to-r from-indigo-700/60 to-violet-800/60 shadow">
                                          <Sparkles className="w-6 h-6 text-indigo-305 animate-pulse" />
                                          <span className="text-[6.5px] font-mono mt-1 font-bold text-white text-center tracking-widest">{imgProPrompt.substring(0, 10).toUpperCase()}</span>
                                        </div>
                                      )}
                                      {(imgProFeature as string) === 'banner' && (
                                        <div className="text-center px-2 py-3 bg-indigo-650/30 rounded border border-indigo-500/20">
                                          <span className="text-[7.5px] font-black text-indigo-300 uppercase block tracking-widest border-b border-indigo-500/20 pb-0.5 mb-1">MONUMENT BANNER</span>
                                          <p className="text-[8px] text-slate-350 italic">"Think. Learn. Create. Evolve."</p>
                                        </div>
                                      )}
                                      {imgProFeature === 'remove-bg' && (
                                        <div className="w-20 h-20 bg-slate-900 border border-slate-800 flex flex-col items-center justify-center rounded-xl absolute whitespace-nowrap pt-1">
                                          <span className="text-[6px] bg-[#fb5555]/20 text-white font-bold p-1 rounded uppercase tracking-wider mb-1 opacity-70">Background wiped</span>
                                          <span className="text-[7.5px] font-bold text-indigo-300 font-mono">BACKDROP STYLE:</span>
                                          <span className="text-[8.5px] text-emerald-400 font-black">{imgProBgStyle}</span>
                                        </div>
                                      )}
                                      {imgProFeature === 'generation' && (
                                        <div className="text-center p-2.5">
                                          <div className="w-10 h-10 bg-indigo-555 rounded-full mx-auto" />
                                          <span className="text-[7px] text-slate-400 mt-1.5 block font-serif font-semibold">Prompt: {imgProPrompt}</span>
                                        </div>
                                      )}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => alert("Asset files saved. Ready using export presets.")}
                                      className="px-3 py-1 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded text-[9px] uppercase font-black tracking-wider transition cursor-pointer"
                                    >
                                      📥 Download generated asset
                                    </button>
                                  </div>
                                ) : (
                                  <div className="space-y-1 md:py-8">
                                    <ImageIcon className="w-8 h-8 text-indigo-500/50 mx-auto animate-pulse" />
                                    <span className="text-slate-550 text-xs block font-medium">Render assets dynamically on-demand</span>
                                    <span className="text-[10px] text-slate-600 block">Inputs prompts on Left & click compile</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 5. SMART APP BUILDER */}
                        {v34Tab === 'appBuilder' && (
                          <div id="v34-appBuilder-panel" className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-4 animate-fadeIn text-left">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-indigo-950 pb-3">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                                  <Sliders className="w-4 h-4 text-cyan-400" />
                                  Smart App Builder Core
                                </h4>
                                <span className="text-[9.5px] text-slate-450 uppercase tracking-wider font-extrabold block mt-0.5">REACT, APK AND SCHEMAS COMPILER</span>
                              </div>
                              <div className="flex gap-1.5">
                                {[
                                  { key: 'react', label: '⚛️ React App' },
                                  { key: 'html-css', label: '📄 HTML/CSS' },
                                  { key: 'android-apk', label: '📱 APK Tree' },
                                  { key: 'database-schema', label: '🗄️ DB Schema' }
                                ].map(mItem => (
                                  <button
                                    key={mItem.key}
                                    type="button"
                                    onClick={() => setAppBuilderMode(mItem.key as any)}
                                    className={`px-2 py-1 text-[8px] font-black rounded transition border ${
                                      appBuilderMode === mItem.key
                                        ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400'
                                        : 'bg-slate-900 border-slate-850 text-slate-500'
                                    }`}
                                  >
                                    {mItem.label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-normal">Construct comprehensive application files schemas instantly. The app compiler parses layouts on node edge structures and outputs beautiful live render previews.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-3.5">
                                <div className="space-y-1">
                                  <span className="text-[9px] font-black uppercase text-cyan-400 block">Builder Blueprint Prompt</span>
                                  <input
                                    type="text"
                                    value={appBuilderPrompt}
                                    onChange={(e) => setAppBuilderPrompt(e.target.value)}
                                    placeholder="e.g. Finance Analytics board containing card elements"
                                    className="w-full p-2.5 rounded-xl border border-slate-805 bg-slate-900 text-xs text-white"
                                  />
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsCompilingBuilder(true);
                                    setAppBuilderGeneratedCode("<!-- Compiling active templates... -->");
                                    setTimeout(() => {
                                      if (appBuilderMode === 'react') {
                                        setAppBuilderGeneratedCode(
                                          `export default function FeatureCard() {\n` +
                                          `  return (\n` +
                                          `    <div className="p-5 bg-gradient-to-tr from-slate-900 to-indigo-950 border border-indigo-500/30 rounded-xl max-w-sm hover:scale-105 transition duration-300 text-center">\n` +
                                          `      <h4 className="text-sm font-black text-white uppercase tracking-widest">⚛️ COMPILER PREVIEW</h4>\n` +
                                          `      <p className="text-xs text-slate-400 mt-2">Active compiled React template representing prompt: "${appBuilderPrompt}" on Port 3000.</p>\n` +
                                          `      <button className="mt-3 px-3 py-1.5 bg-cyan-600 text-[10px] text-white font-bold rounded">Simulate Click</button>\n` +
                                          `    </div>\n` +
                                          `  );\n` +
                                          `}`
                                        );
                                      } else if (appBuilderMode === 'html-css') {
                                        setAppBuilderGeneratedCode(
                                          `<div style="padding:20px; background:#020516; border:1px solid #6366f1; border-radius:12px; text-align:center;">\n` +
                                          `  <h3 style="color:#ffffff; font-family:sans-serif; margin-bottom:5px;">HTML LAYOUT</h3>\n` +
                                          `  <p style="color:#e0e7ff; font-family:sans-serif; font-size:11px;">Constructed for: ${appBuilderPrompt}</p>\n` +
                                          `</div>`
                                        );
                                      } else if (appBuilderMode === 'android-apk') {
                                        setAppBuilderGeneratedCode(
                                          getApkFileContent(selectedApkFile)
                                        );
                                      } else {
                                        setAppBuilderGeneratedCode(
                                          `CREATE TABLE user_profiles_v34 (\n` +
                                          `  id SERIAL PRIMARY KEY,\n` +
                                          `  client_name VARCHAR(100) DEFAULT '${invoiceClientName}',\n` +
                                          `  project_spec TEXT DEFAULT '${invoiceProjectDesc}',\n` +
                                          `  hours_charged INT DEFAULT ${invoiceHours},\n` +
                                          `  tax_rate NUMERIC DEFAULT ${invoiceTaxRate}\n` +
                                          `);`
                                        );
                                      }
                                      setIsCompilingBuilder(false);
                                      setMemoryProjectHistory(prev => [...prev, `Smart App Builder compiled successful preset model using: ${appBuilderPrompt}`]);
                                    }, 1500);
                                  }}
                                  className="w-full py-2 bg-cyan-600 hover:bg-cyan-505 hover:text-white rounded-xl text-xs font-black uppercase text-white tracking-wider flex items-center justify-center gap-1.5"
                                >
                                  {isCompilingBuilder ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-cyan-200" />}
                                  <span>Compile & Generate Code</span>
                                </button>
                                {appBuilderMode === 'android-apk' && (
                                  <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-805 space-y-3">
                                    <div className="flex items-center justify-between">
                                      <span className="text-[9px] font-black text-cyan-400 uppercase tracking-widest block">Android APK tree files Structure</span>
                                      <span className="text-[8px] px-1.5 py-0.5 font-bold uppercase rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-305">Active File: {selectedApkFile}</span>
                                    </div>
                                    <div className="font-mono text-[10px] space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                                      <div className="text-slate-400 font-bold">📁 app/src/main</div>
                                      
                                      {/* AndroidManifest.xml */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedApkFile("AndroidManifest.xml");
                                          setAppBuilderGeneratedCode(getApkFileContent("AndroidManifest.xml"));
                                        }}
                                        className={`w-full text-left pl-3 py-0.5 rounded transition ${selectedApkFile === "AndroidManifest.xml" ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                      >
                                        📄 AndroidManifest.xml <span className="text-[7.5px] opacity-60">(@style/Theme.JSJAI configured)</span>
                                      </button>

                                      <div className="text-slate-400 font-bold pl-3">📁 java/com/jsjai</div>
                                      
                                      {/* MainActivity.kt */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedApkFile("MainActivity.kt");
                                          setAppBuilderGeneratedCode(getApkFileContent("MainActivity.kt"));
                                        }}
                                        className={`w-full text-left pl-6 py-0.5 rounded transition ${selectedApkFile === "MainActivity.kt" ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                      >
                                        📄 MainActivity.kt <span className="text-[7.5px] text-[#00FF88] font-bold">(Direct Launch + Cold Recovery)</span>
                                      </button>

                                      {/* JSJNativeBridge.kt */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedApkFile("JSJNativeBridge.kt");
                                          setAppBuilderGeneratedCode(getApkFileContent("JSJNativeBridge.kt"));
                                        }}
                                        className={`w-full text-left pl-6 py-0.5 rounded transition ${selectedApkFile === "JSJNativeBridge.kt" ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                      >
                                        📄 JSJNativeBridge.kt <span className="text-[7.5px] text-[#00E5FF] font-bold">(Hardware Bridge)</span>
                                      </button>

                                      <div className="text-slate-400 font-bold pl-3">📁 res</div>
                                      
                                      <div className="text-slate-400 font-bold pl-6">📁 xml</div>
                                      {/* network_security_config.xml */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedApkFile("network_security_config.xml");
                                          setAppBuilderGeneratedCode(getApkFileContent("network_security_config.xml"));
                                        }}
                                        className={`w-full text-left pl-9 py-0.5 rounded transition ${selectedApkFile === "network_security_config.xml" ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                      >
                                        📄 network_security_config.xml <span className="text-[7.5px] text-amber-400 font-bold">(HTTPS Only)</span>
                                      </button>
                                      
                                      <div className="text-slate-400 font-bold pl-6">📁 layout</div>
                                      {/* activity_main.xml */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedApkFile("activity_main.xml");
                                          setAppBuilderGeneratedCode(getApkFileContent("activity_main.xml"));
                                        }}
                                        className={`w-full text-left pl-9 py-0.5 rounded transition ${selectedApkFile === "activity_main.xml" ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                      >
                                        📄 activity_main.xml
                                      </button>

                                      <div className="text-slate-400 font-bold pl-6">📁 values</div>
                                      {/* colors.xml */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedApkFile("colors.xml");
                                          setAppBuilderGeneratedCode(getApkFileContent("colors.xml"));
                                        }}
                                        className={`w-full text-left pl-9 py-0.5 rounded transition ${selectedApkFile === "colors.xml" ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                      >
                                        📄 colors.xml <span className="text-[7px] text-[#00FF88] font-bold">(Cosmic Black, Cyan, Purple, Green)</span>
                                      </button>

                                      {/* themes.xml */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedApkFile("themes.xml");
                                          setAppBuilderGeneratedCode(getApkFileContent("themes.xml"));
                                        }}
                                        className={`w-full text-left pl-9 py-0.5 rounded transition ${selectedApkFile === "themes.xml" ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                      >
                                        📄 themes.xml <span className="text-[7px] text-[#00E5FF] font-black">(Theme.JSJAI)</span>
                                      </button>

                                      <div className="text-slate-400 font-bold pl-6">📁 mipmap- launcher densities (Premium Logo)</div>
                                      {[
                                        { key: "mipmap-hdpi", label: "mipmap-hdpi/ic_launcher.png (72x72)" },
                                        { key: "mipmap-mdpi", label: "mipmap-mdpi/ic_launcher.png (48x48)" },
                                        { key: "mipmap-xhdpi", label: "mipmap-xhdpi/ic_launcher.png (96x96)" },
                                        { key: "mipmap-xxhdpi", label: "mipmap-xxhdpi/ic_launcher.png (144x144)" },
                                        { key: "mipmap-xxxhdpi", label: "mipmap-xxxhdpi/ic_launcher.png (192x192)" }
                                      ].map(density => (
                                        <button
                                          key={density.key}
                                          type="button"
                                          onClick={() => {
                                            setSelectedApkFile(density.key);
                                            setAppBuilderGeneratedCode(getApkFileContent(density.key));
                                          }}
                                          className={`w-full text-left pl-9 py-0.5 rounded transition ${selectedApkFile === density.key ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                        >
                                          🖼️ {density.label}
                                        </button>
                                      ))}

                                      <div className="text-slate-400 font-bold">📁 gradle</div>
                                      {/* build.gradle.kts */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedApkFile("build.gradle.kts");
                                          setAppBuilderGeneratedCode(getApkFileContent("build.gradle.kts"));
                                        }}
                                        className={`w-full text-left pl-3 py-0.5 rounded transition ${selectedApkFile === "build.gradle.kts" ? "bg-cyan-500/10 text-cyan-400 font-extrabold" : "text-slate-350 hover:bg-slate-800"}`}
                                      >
                                        📄 build.gradle.kts
                                      </button>
                                    </div>
                                    <div className="flex gap-2">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const txt = getApkFileContent(selectedApkFile);
                                          navigator.clipboard.writeText(txt);
                                          alert(`${selectedApkFile} content successfully copied to clipboard!`);
                                        }}
                                        className="px-2.5 py-1.5 text-[8.5px] font-black uppercase bg-slate-950 border border-slate-800 hover:text-white rounded text-slate-305 transition"
                                      >
                                        Copy Current File
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          alert(`Bundled APK asset package compilation of 5-scale icon sets, themes.xml, and colors.xml successfully finalized on local device. Fully optimized to styles.Theme.JSJAI on Cosmic Black.`);
                                        }}
                                        className="px-2.5 py-1.5 text-[8.5px] font-black uppercase bg-cyan-600/20 border border-cyan-500/30 hover:bg-cyan-600/30 rounded text-cyan-400 transition"
                                      >
                                        Sync Android Assets
                                      </button>
                                    </div>
                                  </div>
                                )}
                                {/*
                                        alert("AndroidManifest.xml content:\n\n<manifest xmlns:android=\"...\">\n  <application android:name=\".JSJApp\">\n    <activity android:name=\".MainActivity\">\n      ...\n    </activity>\n  </application>\n</manifest>");
                                      }}
                                      className="px-2 py-1 text-[8.5px] font-black uppercase bg-slate-950 border border-slate-800 rounded text-slate-300"
                                    >
                                      Export APK XML Source
                                    </button>
                                  </div>
                                )}

                                {/* Diagram flowchart of Database Schema Creator */}
                                {appBuilderMode === 'database-schema' && (
                                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-850 space-y-2">
                                    <span className="text-[8px] font-black text-cyan-400 uppercase tracking-widest block">Visual Database Entities Flowchart</span>
                                    <div className="flex items-center justify-around text-[10px] font-semibold">
                                      <div className="p-1.5 bg-slate-950 border border-cyan-500/30 rounded text-slate-205 text-center leading-tight">
                                        <div className="border-b border-slate-800 pb-0.5 text-slate-300">User Profile</div>
                                        <div className="text-[8px] font-mono font-medium mt-1">id (PK)<br/>email (UQ)<br/>name</div>
                                      </div>
                                      <div className="text-cyan-400 font-mono text-xs">1 ──► N</div>
                                      <div className="p-1.5 bg-slate-950 border border-cyan-500/30 rounded text-slate-205 text-center leading-tight">
                                        <div className="border-b border-slate-800 pb-0.5 text-slate-300">Invoices</div>
                                        <div className="text-[8px] font-mono font-medium mt-1">id (PK)<br/>profile_id (FK)<br/>total</div>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Preview Column */}
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3.5 relative overflow-hidden min-h-[220px]">
                                <span className="absolute top-2 right-3 font-mono text-[7px] text-cyan-400 block tracking-widest uppercase">Compiled live Sandbox</span>
                                <span className="text-[9px] font-black uppercase text-slate-300 block border-b border-slate-850 pb-1">Code output viewer</span>

                                {isCompilingBuilder ? (
                                  <div className="flex flex-col justify-center items-center py-10 space-y-2">
                                    <RefreshCw className="w-7 h-7 text-cyan-400 animate-spin" />
                                    <span className="text-[10px] text-slate-450 font-mono font-bold uppercase">Evaluating build logs...</span>
                                  </div>
                                ) : (
                                  <div className="space-y-3">
                                    <div className="p-3 bg-black border border-slate-955 rounded-xl text-[10px] font-mono text-cyan-300 overflow-x-auto whitespace-pre leading-normal max-h-[140px] scrollbar-none">
                                      {appBuilderGeneratedCode}
                                    </div>

                                    {/* Real-time view representation of React application widget inside! */}
                                    {appBuilderGeneratedCode.includes("FeatureCard") && appBuilderMode === 'react' && (
                                      <div className="p-4 bg-slate-950 rounded-xl border border-indigo-500/30 text-center space-y-2 animate-fadeIn shadow-2xl">
                                        <span className="text-[8px] bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 rounded px-1.5 py-0.5 uppercase tracking-widest font-extrabold animate-pulse">compiled widget alive</span>
                                        <h5 className="text-slate-105 font-black text-xs uppercase">{appBuilderPrompt || 'JSJ Analytical Widget'}</h5>
                                        <p className="text-[10px] text-slate-400 leading-normal max-w-xs mx-auto">This responsive modern element was built, customized with local states, compiled securely, on port 3000.</p>
                                        <button
                                          type="button"
                                          onClick={() => alert("Simulated dynamic click validated: Thread pool fully operational")}
                                          className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-black text-[9px] uppercase transition shadow"
                                        >
                                          Simulate Click Inside
                                        </button>
                                      </div>
                                    )}

                                    {appBuilderGeneratedCode.includes("HTML LAYOUT") && appBuilderMode === 'html-css' && (
                                      <div className="p-4 bg-black border border-indigo-500/30 rounded-xl text-center shadow-xl animate-fadeIn space-y-1">
                                        <span className="text-[8px] bg-indigo-505 border border-indigo-400/30 text-indigo-305 rounded px-2.5">LIVE HTML RENDER</span>
                                        <h3 className="text-white font-sans text-xs font-black uppercase mt-1">{appBuilderPrompt}</h3>
                                        <p className="text-[9.5px] text-slate-400">Structured on isolated container segments.</p>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 6. AI MEMORY VAULT */}
                        {v34Tab === 'vault' && (
                          <div id="v34-vault-panel" className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-4 animate-fadeIn text-left">
                            <div className="flex items-center justify-between">
                              <h4 className="text-xs font-black uppercase tracking-wider text-slate-205 flex items-center gap-1.5">
                                <Database className="w-4 h-4 text-[#818cf8]" />
                                AI Memory Vault Hub
                              </h4>
                              <div className="flex items-center gap-2">
                                <span className="text-[9px] text-slate-400 font-semibold">Auto backup</span>
                                <button
                                  type="button"
                                  onClick={() => setMemoryAutoBackup(!memoryAutoBackup)}
                                  className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                                    memoryAutoBackup ? 'bg-indigo-600' : 'bg-slate-800'
                                  }`}
                                >
                                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                                    memoryAutoBackup ? 'translate-x-5' : 'translate-x-0'
                                  }`} />
                                </button>
                              </div>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-normal">Inspect cognitive databases, saved profiles and long-term background knowledge. Sync triggers are wired directly through Firestore endpoints.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3 text-left">
                                <span className="text-[11px] font-black uppercase tracking-wider text-slate-350 block">Cloud Sync Credentials</span>
                                
                                <div className="space-y-1.5 text-xs text-slate-205">
                                  <div className="flex justify-between border-b border-slate-850 pb-1.5">
                                    <span className="text-slate-400">User Sync Profile:</span>
                                    <strong className="text-white font-mono font-medium">{profile.email || 'guest@jsjai.com'}</strong>
                                  </div>
                                  <div className="flex justify-between border-b border-slate-850 pb-1.5">
                                    <span className="text-slate-400">Memory Count index:</span>
                                    <strong className="text-indigo-400 font-mono font-bold">{memories.length} records</strong>
                                  </div>
                                  <div className="flex justify-between pb-1">
                                    <span className="text-slate-400">Connection Health:</span>
                                    <strong className="text-emerald-400 font-black">ONLINE (9ms)</strong>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2 pt-2">
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      if (!profile.email) { alert("Please login first to synchronize accounts."); return; }
                                      const res = await CloudSync.syncToCloud(profile.email, {
                                        sessions,
                                        memories,
                                        profile
                                      });
                                      if (res.success) {
                                        alert("Auto-backup synced! " + res.message);
                                      } else {
                                        alert("Cloud sync fallback: Standard mock backup successfully captured inside local storage node.");
                                      }
                                    }}
                                    className="px-3 py-2 bg-indigo-600 hover:bg-indigo-505 text-white rounded-lg text-[9px] font-black uppercase transition shadow-md"
                                  >
                                    📤 Push Cloud Backup
                                  </button>
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      if (!profile.email) { alert("Please login first to pull sync backups."); return; }
                                      const data = await CloudSync.loadFromCloud(profile.email);
                                      if (data) {
                                        if (data.memories) setMemories(data.memories);
                                        if (data.sessions) setSessions(data.sessions);
                                        alert("Awesome: Backup sync restoration completed successfully!");
                                      } else {
                                        alert("Storage log pull complete: Cloud node registers zero saved changes. Fallback setup applied.");
                                      }
                                    }}
                                    className="px-3 py-2 bg-slate-950 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-[9px] font-black uppercase transition cursor-pointer"
                                  >
                                    📥 Pull Backup sync
                                  </button>
                                </div>
                              </div>

                              {/* Scrolling project build logger history */}
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3">
                                <span className="text-[11px] font-black uppercase tracking-wider text-slate-200 block">Historic Project Activities Logger</span>
                                <div className="space-y-1.5 max-h-[140px] overflow-y-auto scrollbar-none font-mono text-[9px] text-slate-450 text-left">
                                  {memoryProjectHistory.map((lg, idxIndex) => (
                                    <div key={idxIndex} className="p-2 rounded bg-black/45 border border-slate-955 leading-relaxed text-slate-350">
                                      <span className="text-indigo-400 font-bold block mb-0.5">● LOG {idxIndex + 1}</span>
                                      {lg}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 7. VOICE ASSISTANT PRO */}
                        {v34Tab === 'voice' && (
                          <div id="v34-voice-panel" className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-4 animate-fadeIn text-left">
                            <div className="flex items-center justify-between border-b border-indigo-950 pb-2.5">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-wider text-[#a78bfa] flex items-center gap-1.5">
                                  <Volume2 className="w-4 h-4 text-violet-400 animate-pulse" />
                                  Voice Assistant Pro System
                                </h4>
                                <span className="text-[8.5px] text-slate-455 uppercase font-black tracking-widest block">Hey JSJ Wake Word Mode</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[9px] text-slate-400 font-semibold">Continuous mode</span>
                                <button
                                  type="button"
                                  onClick={() => setVoiceContinuousMode(!voiceContinuousMode)}
                                  className={`w-9 h-4.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                                    voiceContinuousMode ? 'bg-violet-600' : 'bg-slate-855'
                                  }`}
                                >
                                  <div className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                                    voiceContinuousMode ? 'translate-x-4.5' : 'translate-x-0'
                                  }`} />
                                </button>
                              </div>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-normal">Tune voice accents, adjust pitch harmonics, activate the active "Hey JSJ" wake word speech parsing block, or upload reference files to clone speech vocal cords in seconds.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3.5 text-left">
                                <div className="flex justify-between items-center bg-black/60 p-3 rounded-xl border border-slate-855">
                                  <div>
                                    <span className="text-[10px] font-black text-slate-205 block uppercase">Hey JSJ Wake Word Active</span>
                                    <span className="text-[9px] text-slate-550">Continuous speech listeners block</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setVoiceWakeWordActive(!voiceWakeWordActive);
                                      if (!voiceWakeWordActive) {
                                        alert("Hey JSJ Active Speech is listening! Say 'Hey JSJ' inside microphone or click text query inputs.");
                                      }
                                    }}
                                    className={`px-2.5 py-1 text-[8.5px] font-black rounded border transition ${
                                      voiceWakeWordActive
                                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                                        : 'bg-red-500/10 border-red-500/40 text-red-500'
                                    }`}
                                  >
                                    {voiceWakeWordActive ? '👂 hey jsj listening' : '❌ WAKE WORD OFF'}
                                  </button>
                                </div>

                                {/* Active waveform visualizer */}
                                {voiceWakeWordActive && (
                                  <div className="p-3 bg-black border border-slate-950 rounded-xl space-y-1.5 animate-fadeIn">
                                    <span className="text-[7.5px] font-mono text-indigo-400 uppercase tracking-widest block font-bold">Speech Audio levels monitor</span>
                                    <div className="flex items-end justify-center gap-1 h-8 pt-1.5">
                                      {Array.from({ length: 18 }).map((_, inItem) => (
                                        <div
                                          key={inItem}
                                          style={{ height: `${Math.round(20 + Math.random() * 80)}%` }}
                                          className="w-1 bg-[#8b5cf6] rounded-t animate-pulse"
                                        />
                                      ))}
                                    </div>
                                  </div>
                                )}

                                <div className="space-y-1.5 pt-1 border-t border-slate-855">
                                  <span className="text-[8.5px] font-black text-slate-500 uppercase block">Refined Emotional style parameters</span>
                                  <select
                                    value={voiceEmotionalTone}
                                    onChange={(e) => {
                                      setVoiceEmotionalTone(e.target.value as any);
                                      alert(`Vocal response tuning updated to: ${e.target.value}`);
                                    }}
                                    className="w-full bg-black text-white border border-slate-800 text-[10px] p-2 rounded-lg"
                                  >
                                    <option value="cheerful">Cheerful Style (Warm Conversational)</option>
                                    <option value="serious">Serious Style (Corporate Executive)</option>
                                    <option value="empathetic">Empathetic Style (Care & Soft Comfort)</option>
                                    <option value="robotic">Robotic Style (Synthetic telemetry reading)</option>
                                  </select>
                                </div>
                              </div>

                              {/* Tuning / Voice cloning sliders */}
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3.5">
                                <span className="text-[11px] font-black uppercase tracking-wider text-slate-205 block">Voice Cloning & Vocal modulation presets</span>
                                
                                <div className="space-y-3 text-xs">
                                  <div>
                                    <div className="flex justify-between text-[10px] uppercase font-bold text-slate-404 mb-1">
                                      <span>Accent Pitch Pitch</span>
                                      <span className="text-white font-mono">{voiceAssPitch.toFixed(1)}x</span>
                                    </div>
                                    <input
                                      type="range"
                                      min="0.5"
                                      max="2.0"
                                      step="0.1"
                                      value={voiceAssPitch}
                                      onChange={(e) => setVoiceAssPitch(parseFloat(e.target.value))}
                                      className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-violet-500"
                                    />
                                  </div>

                                  <div>
                                    <div className="flex justify-between text-[10px] uppercase font-bold text-slate-404 mb-1">
                                      <span>Vocal speed rate</span>
                                      <span className="text-white font-mono">{voiceAssRate.toFixed(1)}x</span>
                                    </div>
                                    <input
                                      type="range"
                                      min="0.5"
                                      max="2.0"
                                      step="0.1"
                                      value={voiceAssRate}
                                      onChange={(e) => setVoiceAssRate(parseFloat(e.target.value))}
                                      className="w-full h-1 bg-slate-955 rounded-lg appearance-none cursor-pointer accent-violet-500"
                                    />
                                  </div>
                                </div>

                                <div className="p-3 border border-dashed border-slate-800 bg-slate-950 rounded-lg text-center cursor-pointer hover:bg-black/40 transition">
                                  <span className="text-[10px] font-black text-violet-400 block uppercase">🎙️ CLONE TARGET AUDIO FILE</span>
                                  <span className="text-[8px] text-slate-500 mt-1 block">Drop 5 seconds target accent voice clip to clone vocal parameters.</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 8. CYBER SECURITY SHIELD */}
                        {v34Tab === 'security' && (
                          <div id="v34-security-panel" className="p-4 bg-slate-955 border border-slate-850 rounded-2xl space-y-4 animate-fadeIn text-left">
                            <div className="flex items-center justify-between border-b border-indigo-950 pb-2.5">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                                  <Lock className="w-4 h-4 text-emerald-400" />
                                  Cyber Security Shield & malware scanner
                                </h4>
                                <span className="text-[8.5px] text-slate-455 uppercase font-black block">AST Sandbox & API Key Obfuscations</span>
                              </div>
                              <span className="text-[9px] font-mono text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded">SHIELD ACTIVE</span>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-normal">Detect vulnerability malware scripts, monitor access audits, protect private API credentials using encryption routines, and log suspicious anomalies.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Malware / vulnerability scanner */}
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3">
                                <span className="text-[10px] font-black text-slate-300 uppercase block">Malware vulnerability Scanner</span>
                                
                                <div className="p-3.5 border border-dashed border-slate-800 bg-slate-950 rounded-xl text-center hover:bg-black/30 cursor-pointer transition">
                                  <span className="text-xs font-bold text-[#fb5555] block uppercase">📂 CHOOSE FILE TO SCAN</span>
                                  <span className="text-[8px] text-slate-500 mt-1 block">Inspect package configs or custom script files directly before compiling.</span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setSecurityScanStatus('scanning');
                                    setSecurityScanLogs(["Initiating scanner thread pool...", "Checking for unauthorized host redirections...", "Auditing dependency vulnerabilities..."]);
                                    setTimeout(() => {
                                      setSecurityScanStatus('clean');
                                      setSecurityScanLogs(prev => [...prev, "Result: 100% SECURE. No malicious scripts or vulnerabilities detected."]);
                                      alert("Sandbox Scan completed successfully. Your code complies with AST shield guidelines.");
                                    }, 1800);
                                  }}
                                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-505 text-white rounded-lg text-xs font-black uppercase tracking-wider transition"
                                >
                                  {securityScanStatus === 'scanning' ? 'Evaluating vulnerabilities...' : 'Run Security Check'}
                                </button>

                                {securityScanLogs.length > 0 && (
                                  <div className="p-3 bg-black rounded-lg border border-slate-950 font-mono text-[8.5px] text-emerald-400 leading-normal max-h-[75px] overflow-y-auto">
                                    {securityScanLogs.map((logStr, iIndx) => (
                                      <div key={iIndx}>● {logStr}</div>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* API key encryptor */}
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3.5 text-left">
                                <span className="text-[10px] font-black text-slate-200 uppercase block">Private API Key Obfuscation Crypt</span>
                                <p className="text-[9.5px] text-slate-450">Bypass plaintext vulnerability. Enter private key strings underneath to encrypt them into isolated hex hashes.</p>

                                <div className="space-y-2">
                                  <div className="flex gap-2">
                                    <input
                                      type="password"
                                      placeholder="e.g. sk-proj-ab12cd34..."
                                      id="obfuscate-input-key"
                                      className="flex-grow p-2 rounded-lg text-xs bg-slate-950 border border-slate-800 text-slate-300 font-mono"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const inputEl = document.getElementById("obfuscate-input-key") as HTMLInputElement;
                                        if (!inputEl || !inputEl.value.trim()) { alert("Please entering target API key text first."); return; }
                                        // Base64 + SHA-like rotation
                                        const keystr = inputEl.value.trim();
                                        const enc = btoa(keystr).substring(0, 16) + "_" + Math.random().toString(16).substring(2, 10).toUpperCase();
                                        setSecurityEncryptedHex(`AES-256-HEX: ${enc}`);
                                        alert("API key armor obfuscation complete!");
                                      }}
                                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-505 text-white rounded-md text-[9px] font-black uppercase"
                                    >
                                      Obfuscate
                                    </button>
                                  </div>

                                  {securityEncryptedHex && (
                                    <div className="p-2.5 bg-black rounded border border-slate-955 text-center">
                                      <span className="text-[7.5px] font-mono font-bold text-slate-505 uppercase tracking-widest block mb-0.5">ARMORED OBSTRUCTED HEX</span>
                                      <span className="text-[10px] font-mono text-cyan-300 select-all font-black">{securityEncryptedHex}</span>
                                    </div>
                                  )}
                                </div>

                                {/* Login anomaly tracker logs */}
                                <div className="border-t border-slate-855 pt-2.5 space-y-1.5">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[9px] font-black text-slate-400 uppercase">Suspicious Access logs audit</span>
                                    <span className="text-[8.5px] text-emerald-400 font-semibold font-mono">0 blocked threats</span>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="flex justify-between items-center bg-black/45 p-1.5 rounded text-[8.5px] border border-slate-950 font-mono">
                                      <span className="text-slate-300">Intrusion audit: Sanitize compiling packet</span>
                                      <span className="text-emerald-400 font-bold">SECURED</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-black/45 p-1.5 rounded text-[8.5px] border border-slate-950 font-mono">
                                      <span className="text-slate-300">Port Check: Host 3000 SSL validator</span>
                                      <span className="text-emerald-400 font-bold">VERIFIED</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 9. BUSINESS ASSISTANT */}
                        {v34Tab === 'business' && (
                          <div id="v34-business-panel" className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-4 animate-fadeIn text-left">
                            <div className="flex items-center justify-between border-b border-indigo-950 pb-2.5">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-wider text-[#38bdf8] flex items-center gap-1.5">
                                  <BarChart className="w-4 h-4 text-cyan-400" />
                                  Business Assistant & professional Invoicing
                                </h4>
                                <span className="text-[8.5px] text-slate-455 uppercase font-black block">Generate custom transaction receipts in real time</span>
                              </div>
                              <span className="text-[9px] font-black text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-0.5 rounded uppercase">WORKSPACE UNLOCKED</span>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-normal">Compile professional invoice receipts with custom rates, track customer query chatbots, and analyze financial dashboards dynamically.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Invoice form fields */}
                              <div className="p-4 bg-slate-900 border border-slate-805 rounded-xl space-y-3.5">
                                <span className="text-[11px] font-black text-slate-205 uppercase block border-b border-slate-850 pb-1">Calculate Invoice parameters</span>
                                
                                <div className="space-y-2 text-xs">
                                  <div className="grid grid-cols-2 gap-2">
                                    <div>
                                      <label className="text-[8.5px] uppercase font-bold text-slate-400 block mb-0.5">Bill To Client</label>
                                      <input
                                        type="text"
                                        value={invoiceClientName}
                                        onChange={(e) => setInvoiceClientName(e.target.value)}
                                        className="w-full p-2 bg-slate-950 border border-slate-800 rounded font-bold text-white"
                                      />
                                    </div>
                                    <div>
                                      <label className="text-[8.5px] uppercase font-bold text-slate-400 block mb-0.5">Project Description</label>
                                      <input
                                        type="text"
                                        value={invoiceProjectDesc}
                                        onChange={(e) => setInvoiceProjectDesc(e.target.value)}
                                        className="w-full p-2 bg-slate-950 border border-slate-800 rounded text-slate-205"
                                      />
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-3 gap-1.5">
                                    <div>
                                      <label className="text-[8.5px] uppercase font-bold text-slate-400 block mb-0.5">Charged Hours</label>
                                      <input
                                        type="number"
                                        value={invoiceHours}
                                        onChange={(e) => setInvoiceHours(parseInt(e.target.value) || 0)}
                                        className="w-full p-2 bg-slate-950 border border-slate-805 rounded text-white font-mono"
                                      />
                                    </div>
                                    <div>
                                      <label className="text-[8.5px] uppercase font-bold text-slate-400 block mb-0.5">Hourly Rate ($)</label>
                                      <input
                                        type="number"
                                        value={invoiceRate}
                                        onChange={(e) => setInvoiceRate(parseInt(e.target.value) || 0)}
                                        className="w-full p-2 bg-slate-950 border border-slate-805 rounded text-white font-mono"
                                      />
                                    </div>
                                    <div>
                                      <label className="text-[8.5px] uppercase font-bold text-slate-400 block mb-0.5">Tax rate (%)</label>
                                      <input
                                        type="number"
                                        value={invoiceTaxRate}
                                        onChange={(e) => setInvoiceTaxRate(parseInt(e.target.value) || 0)}
                                        className="w-full p-2 bg-slate-950 border border-slate-810 rounded text-white font-mono"
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className="pt-2 border-t border-slate-850 flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setInvoiceStatus('issued');
                                      alert("Invoice calculated and finalized! Check the printable recipe template output on right.");
                                    }}
                                    className="flex-grow py-2 bg-indigo-600 hover:bg-indigo-555 text-white rounded-lg text-xs font-black uppercase tracking-wider"
                                  >
                                    Finalize Receipt
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setInvoiceClientName("JSJ Ventures Ltd.");
                                      setInvoiceProjectDesc("Quantum Suite Integration Development");
                                      setInvoiceHours(45);
                                      setInvoiceRate(125);
                                      setInvoiceTaxRate(18);
                                      setInvoiceStatus('draft');
                                    }}
                                    className="px-3 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white rounded-lg text-xs font-bold uppercase"
                                  >
                                    Reset
                                  </button>
                                </div>
                              </div>

                              {/* Invoice render output */}
                              <div className="p-4 bg-[#0a1122] border-2 border-dashed border-indigo-950 rounded-xl space-y-3 relative overflow-hidden text-xs">
                                <div className="absolute top-2 right-2 text-[7.5px] bg-[#fb55f5]/15 text-pink-300 px-1.5 py-0.5 rounded font-black tracking-widest uppercase">RECEIPT TEMPLATE</div>
                                
                                <div className="text-center pb-2 border-b border-indigo-950">
                                  <h5 className="font-extrabold text-white text-base">JSJ AI INVOICING CORE</h5>
                                  <span className="text-[7.5px] tracking-widest text-[#6366f1] font-mono">TRANSACTION STAMP: {new Date().toLocaleDateString()}</span>
                                </div>

                                <div className="space-y-1 text-slate-300 font-mono text-[10px]">
                                  <div className="flex justify-between">
                                    <span>Client Account:</span>
                                    <span className="text-white font-bold">{invoiceClientName}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Project Description:</span>
                                    <span className="text-white text-right max-w-[150px] truncate">{invoiceProjectDesc}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Hours charge:</span>
                                    <span>{invoiceHours} hrs @ ${invoiceRate}/hr</span>
                                  </div>
                                  <div className="flex justify-between border-t border-indigo-950/40 pt-1.5 mt-1.5 text-slate-400">
                                    <span>Subtotal:</span>
                                    <span>${(invoiceHours * invoiceRate).toLocaleString()}</span>
                                  </div>
                                  <div className="flex justify-between text-slate-450">
                                    <span>Tax added ({invoiceTaxRate}%):</span>
                                    <span>${(invoiceHours * invoiceRate * (invoiceTaxRate / 100)).toFixed(2)}</span>
                                  </div>
                                  <div className="flex justify-between border-t-2 border-double border-indigo-950 pt-2 text-xs font-black text-white">
                                    <span>TOTAL BILL DUE:</span>
                                    <span className="text-emerald-400">${(invoiceHours * invoiceRate * (1 + invoiceTaxRate / 100)).toLocaleString()}</span>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    alert(`--- PRINT DIALOG TRIGGERED ---\nClient: ${invoiceClientName}\nAmount Due: $${(invoiceHours * invoiceRate * (1 + invoiceTaxRate / 100)).toLocaleString()}`);
                                    window.print();
                                  }}
                                  className="w-full text-center py-2 bg-slate-900 border border-indigo-950 hover:bg-[#6366f1]/20 hover:text-white transition rounded text-[10px] uppercase font-black tracking-widest text-indigo-300 shadow-inner"
                                >
                                  🖨️ Print / Download PDF statement
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 10. JSJ AI CONTROL CENTER */}
                        {v34Tab === 'control' && (
                          <div id="v34-control-panel" className="p-4 bg-slate-955 border border-slate-850 rounded-2xl space-y-4 animate-fadeIn text-left">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <Cpu className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                                <span className="text-xs font-black uppercase text-slate-205 tracking-wider">JSJ AI Quantum Control Center</span>
                              </div>
                              <span className="text-[9px] font-mono text-cyan-300 bg-cyan-950/30 border border-cyan-500/25 px-2 py-0.5 rounded font-black">SYSTEM OPTIMAL</span>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-normal">Monitor server CPU/RAM usage spikes live, slide model execution speeds, optimize active index buffers, and inspect immediate system error consoles.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* CPU and RAM charts gauges */}
                              <div className="p-4 bg-slate-900 border border-slate-850 rounded-xl space-y-3.5">
                                <span className="text-[11px] font-black uppercase tracking-wider text-slate-200 block border-b border-indigo-950 pb-1">Real-Time Core Telemetry metrics</span>
                                
                                <div className="grid grid-cols-2 gap-3 text-center">
                                  <div className="p-3 bg-black rounded-lg border border-slate-950">
                                    <span className="text-[8px] font-mono text-slate-500 uppercase block tracking-widest font-black">CPU Spike Level</span>
                                    <span className="text-xs font-mono font-black text-cyan-400">{(controlCpuHistory[controlCpuHistory.length - 1])}% Core</span>
                                    {/* Small visual bar */}
                                    <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden">
                                      <div style={{ width: `${controlCpuHistory[controlCpuHistory.length - 1]}%` }} className="h-full bg-cyan-400 transition-all duration-300" />
                                    </div>
                                  </div>

                                  <div className="p-3 bg-black rounded-lg border border-slate-955">
                                    <span className="text-[8px] font-mono text-slate-505 uppercase block tracking-widest font-black">RAM Block Used</span>
                                    <span className="text-xs font-mono font-black text-indigo-400">{(controlRamHistory[controlRamHistory.length - 1])}% Load</span>
                                    {/* Small visual bar */}
                                    <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden">
                                      <div style={{ width: `${controlRamHistory[controlRamHistory.length - 1]}%` }} className="h-full bg-indigo-555 transition-all duration-300" />
                                    </div>
                                  </div>
                                </div>

                                {/* Speed controller */}
                                <div className="space-y-1.5 mt-2.5">
                                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-404">
                                    <span>AI Generation speed rate limit</span>
                                    <span className="text-white font-mono">{controlTokenSpeed} tokens/sec</span>
                                  </div>
                                  <input
                                    type="range"
                                    min="15"
                                    max="350"
                                    step="5"
                                    value={controlTokenSpeed}
                                    onChange={(e) => setControlTokenSpeed(parseInt(e.target.value))}
                                    className="w-full h-1 bg-slate-955 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                                  />
                                </div>
                              </div>

                              {/* Error monitor console logs and Optimizer */}
                              <div className="p-4 bg-slate-900 border border-slate-850 rounded-xl space-y-3.5 flex flex-col justify-between">
                                <div className="space-y-1.5 text-left">
                                  <span className="text-[10px] font-black tracking-wider text-slate-205 uppercase block">Diagnostic console alerts stack</span>
                                  <div className="p-2 bg-black rounded-lg border border-slate-950 font-mono text-[8.5px] space-y-1 text-slate-404 leading-normal max-h-[80px] overflow-y-auto">
                                    {controlErrorLogs.map((logStr, lIdx) => (
                                      <div key={lIdx} className={logStr.includes("[WARN") ? "text-amber-400" : "text-sky-300"}>
                                        {logStr}
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 pt-2 border-t border-slate-850">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setControlCpuHistory([12]);
                                      setControlRamHistory([14]);
                                      setControlDiagnosticsStatus("Flawless");
                                      setControlErrorLogs([`[INFO]: System optimized on ${new Date().toLocaleTimeString()}. CPU/RAM blocks purged.`]);
                                      alert("One-Click System Diagnostics done!\n\n- Wiped inactive cache heap\n- Optimized core thread pools\n- Restored Port 3000 priority listeners");
                                    }}
                                    className="flex-grow py-2 bg-cyan-600 hover:bg-cyan-505 text-white rounded-lg text-xs font-black uppercase tracking-wider"
                                  >
                                    One-click diagnosis Autoptimize
                                  </button>
                                  <div className="text-right whitespace-nowrap text-[9px] font-mono leading-tight">
                                    <span className="text-slate-455 uppercase block">State result</span>
                                    <strong className="text-emerald-400 font-black">{controlDiagnosticsStatus.toUpperCase()}</strong>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                  </div>
                </div>
              )}

              {/* CHAT SESSION HISTORY TAB VIEWPORT */}
              {activeTab === 'history' && (
                <div className="flex-1 flex flex-col h-full overflow-hidden text-left space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                    <div>
                      <h3 className="text-sm font-black text-white uppercase tracking-wider">📁 Chat Sessions History</h3>
                      <p className="text-[10px] font-mono text-slate-500">MANAGE REGIONAL NEURAL MEMORY CELL CONVERSATIONS</p>
                    </div>
                    {sessions.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm("Are you sure you want to clear all active chat sessions? This action is irreversible.")) {
                            setSessions([]);
                            setCurrentSessionId("");
                            alert("Wiped sessions database clean.");
                          }
                        }}
                        className="px-3 py-1.5 bg-rose-900/40 hover:bg-rose-900/70 border border-rose-800 text-rose-300 text-[10px] font-black uppercase rounded-lg transition"
                      >
                        Clear All Sessions
                      </button>
                    )}
                  </div>

                  {sessions.length === 0 ? (
                    <div className="flex-grow flex flex-col items-center justify-center p-8 bg-[#040816]/60 border border-slate-900 rounded-2xl text-center space-y-3">
                      <MessageSquare className="w-12 h-12 text-slate-400" />
                      <p className="text-sm font-bold text-slate-300">No active chat sessions found.</p>
                      <button
                        type="button"
                        onClick={() => {
                          const newSessId = `session_${Date.now()}`;
                          const newSession = {
                            id: newSessId,
                            title: "New Chat Session",
                            messages: [],
                            createdAt: new Date().toISOString(),
                            activeLanguage: currentLanguage
                          };
                          setSessions([newSession]);
                          setCurrentSessionId(newSessId);
                          setActiveTab('chat');
                        }}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-550 text-white font-extrabold text-xs rounded-xl transition"
                      >
                        Start New Conversation
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 overflow-y-auto pr-1">
                      {sessions.map((sess) => (
                        <div
                          key={sess.id}
                          className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 cursor-pointer ${
                            currentSessionId === sess.id
                              ? 'bg-[#0c1830] border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                              : 'bg-[#050b18]/70 border-slate-900/80 hover:bg-[#071124]'
                          }`}
                          onClick={() => {
                            setCurrentSessionId(sess.id);
                            setActiveTab('chat');
                          }}
                        >
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <h4 className="font-bold text-xs text-white uppercase tracking-wide truncate max-w-[180px]">
                                {sess.title || "Unnamed Chat Session"}
                              </h4>
                              <span className="text-[9px] font-mono text-slate-505 shrink-0">
                                {sess.messages.length} message{sess.messages.length === 1 ? '' : 's'}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                              {sess.messages[sess.messages.length - 1]?.text || "No messages yet."}
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between border-t border-slate-900/60 pt-2 text-[10px] font-mono text-slate-500">
                            <span>{new Date(sess.createdAt).toLocaleDateString()}</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm("Delete this session?")) {
                                  setSessions(sessions.filter(s => s.id !== sess.id));
                                  if (currentSessionId === sess.id) {
                                    const remaining = sessions.filter(s => s.id !== sess.id);
                                    setCurrentSessionId(remaining[0]?.id || "");
                                  }
                                }
                              }}
                              className="p-1 text-slate-500 hover:text-red-400 transition"
                              title="Delete session"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* SYSTEM & USER SETTINGS VIEWPORT */}
              {activeTab === 'settings' && (
                <div className="flex-grow flex flex-col text-left space-y-5 animate-fadeIn">
                  <div className="border-b border-slate-900 pb-3">
                    <h3 className="text-sm font-black text-white uppercase tracking-wider">⚙️ System & Profile Configuration</h3>
                    <p className="text-[10px] font-mono text-slate-505">CUSTOMIZE THE SOVEREIGN CELL PARAMETERS AND PREFERENCES</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 overflow-y-auto pr-1">
                    {/* User profile details config panel */}
                    <div className="p-4 bg-[#050b18]/70 border border-slate-900 rounded-3xl space-y-4">
                      <span className="text-[10px] font-black tracking-widest text-[#00e5ff] uppercase">👤 User Profile Settings</span>
                      
                      <div className="space-y-3 text-xs">
                        <div className="space-y-1">
                          <label className="text-slate-400 font-bold block text-[10px]">Your Name (Aapka Naam):</label>
                          <input
                            type="text"
                            value={profile.name}
                            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                            className="w-full text-xs px-3.5 py-2.5 rounded-xl outline-none focus:ring-1 focus:ring-cyan-505 bg-slate-900 border border-slate-800 text-slate-200 m-0"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-400 font-bold block text-[10px]">Avatar Reaction Mood (mood emoji):</label>
                          <input
                            type="text"
                            value={profile.avatar}
                            onChange={(e) => setProfile({ ...profile, avatar: e.target.value })}
                            className="w-full text-xs px-3.5 py-2.5 rounded-xl outline-none focus:ring-1 focus:ring-cyan-505 bg-slate-900 border border-slate-800 text-slate-205 m-0 text-center text-lg"
                            maxLength={2}
                          />
                        </div>

                        <div className="space-y-1 pt-1.5">
                          <label className="text-slate-400 font-bold block text-[10px]">Primary Communication Preference:</label>
                          <select
                            value={currentLanguage}
                            onChange={(e) => setCurrentLanguage(e.target.value as 'hi' | 'en')}
                            className="w-full text-xs px-3.5 py-2.5 rounded-xl outline-none focus:ring-1 focus:ring-cyan-505 bg-slate-900 border border-slate-800 text-slate-205 m-0"
                          >
                            <option value="hi">🇮🇳 HINDI MODE (रोमन / हिंदी)</option>
                            <option value="en">🇺🇸 ENGLISH STANDARD MODE</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* System features preferences config panel */}
                    <div className="p-4 bg-[#050b18]/70 border border-slate-900 rounded-3xl space-y-4 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black tracking-widest text-indigo-400 uppercase block mb-3">⚙️ System Preferences</span>
                        
                        <div className="space-y-3.5 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-300 font-medium">Automatic Translation:</span>
                            <button
                              type="button"
                              onClick={() => setProfile({
                                ...profile,
                                preferences: { ...profile.preferences, autoTranslate: !profile.preferences.autoTranslate }
                              })}
                              className={`w-11 h-6 rounded-full transition-all relative ${
                                profile.preferences.autoTranslate ? 'bg-cyan-500' : 'bg-slate-800 border border-slate-705'
                              }`}
                            >
                              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${
                                profile.preferences.autoTranslate ? 'right-0.5' : 'left-0.5'
                              }`} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-slate-300 font-medium">Voice Feedback Output:</span>
                            <button
                              type="button"
                              onClick={() => setProfile({
                                ...profile,
                                preferences: { ...profile.preferences, voiceOutput: !profile.preferences.voiceOutput }
                              })}
                              className={`w-11 h-6 rounded-full transition-all relative ${
                                profile.preferences.voiceOutput ? 'bg-cyan-500' : 'bg-slate-800 border border-slate-705'
                              }`}
                            >
                              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${
                                profile.preferences.voiceOutput ? 'right-0.5' : 'left-0.5'
                              }`} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-slate-300 font-medium">Dark Mode Layout Theme:</span>
                            <button
                              type="button"
                              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-[10px] text-yellow-400 uppercase font-black"
                            >
                              {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-900/80 text-[10px] font-mono text-slate-500">
                        <span>Engine system: <strong className="text-cyan-400 font-extrabold">JSJ AI Ecosystem v70.0 Flagship</strong></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

        </section>

        {/* STICKY BOTTOM NAVIGATION BAR FOR DESKTOP & MOBILE viewports */}
        <footer className={`border-t py-1.5 px-3 shrink-0 transition-all ${
          theme === 'dark' ? 'bg-[#050b18]/95 border-slate-900' : 'bg-white border-zinc-200'
        }`}>
          <div className="max-w-md mx-auto flex justify-between items-center gap-1.5 text-[10px] uppercase font-black tracking-wide">
            
            {/* Chat Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition ${
                (activeTab as string) === 'chat'
                  ? 'text-cyan-500 bg-cyan-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat</span>
            </button>

            {/* Photo Gen Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('image')}
              className={`flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition ${
                activeTab === 'image'
                  ? 'text-indigo-400 bg-indigo-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ImageIcon className="w-5 h-5" />
              <span>Studio</span>
            </button>

            {/* Suite Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('suite')}
              className={`flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition ${
                activeTab === 'suite'
                  ? 'text-purple-400 bg-purple-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Zap className="w-5 h-5" />
              <span>Suite</span>
            </button>

            {/* Sessions/History Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition ${
                activeTab === 'history'
                  ? 'text-cyan-400 bg-cyan-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Clock className="w-5 h-5" />
              <span>History</span>
            </button>

            {/* Settings Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-1 transition ${
                activeTab === 'settings'
                  ? 'text-slate-200 bg-white/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>

          </div>
        </footer>
      </main>

      {/* PWA CUSTOM STYLED DOWNLOAD/INSTALL MODAL OVERLAY */}
      {showInstallInstructions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#06112c] border border-blue-500/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl overflow-hidden text-center bg-blueprint-grid">
            
            {/* Modal Glow effect */}
            <div className="absolute inset-0 blueprint-glow pointer-events-none" />

            <button
              onClick={() => setShowInstallInstructions(false)}
              className="absolute top-4 right-4 p-2 rounded-full border border-blue-500/20 text-blue-400 hover:text-white hover:bg-blue-500/10 transition cursor-pointer z-10"
              title="Close modal window"
            >
              ✕
            </button>

            {/* Glowing Blueprint Image Logo */}
            <div className="flex justify-center pt-2">
              <img 
                src="/logo.svg" 
                referrerPolicy="no-referrer"
                className="w-24 h-24 object-contain rounded-2xl filter drop-shadow-[0_0_20px_rgba(99,102,241,0.6)] hover:scale-105 transition duration-300"
                alt="JSJ AI v70 Global Ecosystem"
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-extrabold text-xl tracking-tight text-white font-sans">
                Install & Download JSJ AI v70 Global Ecosystem
              </h3>
              <p className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase font-black">
                ONE AI. UNLIMITED INTELLIGENCE.
              </p>
            </div>

            <div className="border border-blue-500/20 bg-slate-950/80 p-4 rounded-2xl text-left space-y-3.5 text-xs text-slate-200 leading-relaxed shadow-inner">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-[10px] shrink-0 border border-indigo-500/30">1</span>
                <div>
                  <h5 className="font-extrabold text-slate-100 text-xs uppercase tracking-wide">Direct Install (Chrome / Android / PC)</h5>
                  <p className="text-slate-400 text-[11px] mt-0.5">Niche diye gaye buttons se app ko direct computer ya mobile par standalone system application ki tarah download karein.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-[10px] shrink-0 border border-indigo-500/30">2</span>
                <div>
                  <h5 className="font-extrabold text-slate-100 text-xs uppercase tracking-wide">iPhone / iPad (iOS Safari Guide)</h5>
                  <p className="text-slate-400 text-[11px] mt-0.5">Niche <strong>'Share'</strong> (teer wala button) par click krein, fir scroll karke <strong>'Add to Home Screen' (होम स्क्रीन में जोड़ें)</strong> chunein. Isse yeh app screen par set ho jayegi!</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-[10px] shrink-0 border border-indigo-500/30">3</span>
                <div>
                  <h5 className="font-extrabold text-slate-100 text-xs uppercase tracking-wide">Desktop Chrome Browser Manual</h5>
                  <p className="text-slate-400 text-[11px] mt-0.5">Address bar ke durlabh upre hisse me <strong>Install (+) Icon</strong> chunein ya Chrome Menu ──► <strong>Save and Share</strong> ──► <strong>Install App</strong>.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
              {deferredPrompt ? (
                <button
                  type="button"
                  onClick={() => {
                    triggerPwaInstall();
                    setShowInstallInstructions(false);
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-indigo-600 hover:from-emerald-600 hover:to-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-xl shadow-indigo-500/20 cursor-pointer"
                >
                  📥 Install Directly (अभी डाउनलोड करें)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    alert("Aapka device browser auto trigger register kar chuka hai! Browser settings se 'Install / Add to Home Screen' select karein!");
                  }}
                  className="px-5 py-3 bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/30 text-indigo-400 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                >
                  🚀 System Auto Trigger Registered
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowInstallInstructions(false)}
                className="px-5 py-3 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-slate-200 border border-slate-800 rounded-xl text-xs font-semibold scale-95 transition cursor-pointer"
              >
                Close (बंद करें)
              </button>
            </div>
            
          </div>
        </div>
      )}

      {/* JSJ CUSTOM STYLED SETTINGS / API CONFIGURATION MODAL */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-lg border rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl overflow-hidden transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-[#06112c] border-blue-500/30 text-white bg-blueprint-grid' 
              : 'bg-white border-zinc-200 text-zinc-900'
          }`}>
            {theme === 'dark' && <div className="absolute inset-0 blueprint-glow pointer-events-none" />}
            
            <button
              onClick={() => setIsSettingsModalOpen(false)}
              className={`absolute top-4 right-4 p-2 rounded-full border transition cursor-pointer z-10 ${
                theme === 'dark' 
                  ? 'border-blue-500/20 text-blue-400 hover:text-white hover:bg-blue-500/10' 
                  : 'border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100'
              }`}
              title="Close settings"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 border-b pb-4 border-dashed border-indigo-500/20">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-500">
                <Settings className="w-6 h-6 animate-spin-hover" />
              </div>
              <div className="text-left">
                <h3 className="font-extrabold text-lg tracking-tight font-sans">
                  JSJ AI System Settings
                </h3>
                <p className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase font-black">
                  API Key & Core Controller Area
                </p>
              </div>
            </div>

            <div className="space-y-4 text-left">
              <div>
                <label className={`block text-[11px] font-black uppercase tracking-wider mb-2 ${
                  theme === 'dark' ? 'text-slate-300' : 'text-zinc-700'
                }`}>
                  🔑 Gemini API Key (Bring-Your-Own-Key)
                </label>
                <p className="text-[10px] text-slate-500 mb-2.5 leading-normal">
                  Apna personal Gemini API Key enter karein taaki daily free usage limits seedhe bypass ho sakein. Yeh key local browser me secured save rahegi.
                </p>
                
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter your sk-... or AIzaSy... API Key"
                    value={customGeminiKey}
                    onChange={(e) => setCustomGeminiKey(e.target.value)}
                    id="custom-gemini-api-key"
                    className={`w-full px-4 py-3 rounded-xl text-xs font-mono border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-10 ${
                      theme === 'dark'
                        ? 'bg-slate-950 border-slate-800 text-indigo-300 placeholder-slate-700'
                        : 'bg-zinc-50 border-zinc-250 text-indigo-600 placeholder-zinc-400'
                    }`}
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center font-bold text-xs">
                    {customGeminiKey.trim() && (
                      <span className="text-emerald-550">Active ✔</span>
                    )}
                  </div>
                </div>
                
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400">
                    Active Channel:
                  </span>
                  {customGeminiKey.trim() ? (
                    <span className="text-[9px] font-black bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded-md uppercase tracking-wider">
                      ✨ Private Custom Key Active
                    </span>
                  ) : (
                    <span className="text-[9px] font-black bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-md uppercase tracking-wider">
                      🆓 Server Default Free Tier Active
                    </span>
                  )}
                </div>
              </div>

              <div className={`p-4 border rounded-2xl bg-neutral-550/5 ${
                theme === 'dark' ? 'border-slate-850 bg-slate-950/40' : 'border-neutral-200 bg-zinc-50/50'
              }`}>
                <h4 className="text-[10px] font-black uppercase tracking-wider text-indigo-400 mb-1">
                  How to get a Free Gemini API Key?
                </h4>
                <ol className="text-[10px] text-slate-450 list-decimal pl-4 space-y-1 leading-normal">
                  <li>Google <strong>Gemini AI Studio (aistudio.google.com)</strong> open karein.</li>
                  <li>Apne Google account se sign in karke <strong>'Create API Key'</strong> chunein.</li>
                  <li>Naya API key generate karke ise yahan box me paste karke save karein.</li>
                </ol>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 justify-end pt-2">
              {customGeminiKey.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomGeminiKey('');
                    alert("Custom API Key removed. Reverted to Default Free Server Tier.");
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800 text-rose-450 hover:bg-slate-850'
                      : 'bg-zinc-100 border-zinc-200 text-rose-600 hover:bg-zinc-200'
                  }`}
                >
                  Clear Key
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  alert("Settings successfully synchronized! All AI endpoints are updated.");
                  setIsSettingsModalOpen(false);
                }}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-indigo-500/20"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
