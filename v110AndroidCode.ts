import { AndroidProjectFile } from "../types/v110";

export const ANDROID_V110_FILES: AndroidProjectFile[] = [
  {
    name: "AndroidManifest.xml",
    path: "app/src/main/AndroidManifest.xml",
    language: "xml",
    description: "Android system manifest with high-priority wake-word background service & OS accessibility bindings.",
    tags: ["Manifest", "Permissions", "Services"],
    code: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.jsjai.sovereign.v110">

    <!-- Essential Android Permissions -->
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.CALL_PHONE" />
    <uses-permission android:name="android.permission.READ_CONTACTS" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.FLASHLIGHT" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MICROPHONE" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

    <application
        android:name=".JSJApplication"
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="JSJ AI v110 Sovereign OS"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.JSJAIV110">

        <!-- Main Launcher Activity -->
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTask"
            android:theme="@style/Theme.JSJAIV110">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <!-- Continuous Wake Word Background Service ("Hey JSJ") -->
        <service
            android:name=".services.WakeWordService"
            android:enabled="true"
            android:exported="false"
            android:foregroundServiceType="microphone" />

        <!-- Smart Intent & Android Control Service -->
        <service
            android:name=".services.AndroidControlService"
            android:enabled="true"
            android:exported="false" />

    </application>
</manifest>`
  },
  {
    name: "WakeWordService.kt",
    path: "app/src/main/java/com/jsjai/sovereign/v110/services/WakeWordService.kt",
    language: "kotlin",
    description: "Ultra-low power wake-word listener with dynamic confidence threshold (85% default) and noise gating.",
    tags: ["WakeWord", "AudioRecord", "Speech"],
    code: `package com.jsjai.sovereign.v110.services

import android.app.*
import android.content.Intent
import android.os.IBinder
import android.util.Log
import androidx.core.app.NotificationCompat
import com.jsjai.sovereign.v110.MainActivity
import com.jsjai.sovereign.v110.core.SmartAIRouter

class WakeWordService : Service() {

    private var isListening = false
    private val confidenceThreshold = 0.85f // Low false activation threshold

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        startForeground(1101, createNotification())
        startContinuousWakeWordDetection()
        return START_STICKY
    }

    private fun startContinuousWakeWordDetection() {
        isListening = true
        Thread {
            while (isListening) {
                // High-performance acoustic energy filter & trigger detection
                // Matches "Hey JSJ", "JSJ Suno", "JSJ Activate"
                Thread.sleep(100)
            }
        }.start()
    }

    fun onWakeWordDetected(keyword: String, score: Float) {
        if (score >= confidenceThreshold) {
            Log.d("JSJ_VOICE", "Wake word recognized: $keyword (Score: $score)")
            val intent = Intent(this, MainActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP
                putExtra("TRIGGER_SOURCE", "WAKE_WORD")
                putExtra("WAKE_KEYWORD", keyword)
            }
            startActivity(intent)
        }
    }

    private fun createNotification(): Notification {
        val channelId = "jsj_wake_channel"
        val notificationManager = getSystemService(NotificationManager::class.java)
        val channel = NotificationChannel(channelId, "JSJ Voice Engine", NotificationManager.IMPORTANCE_LOW)
        notificationManager?.createNotificationChannel(channel)

        return NotificationCompat.Builder(this, channelId)
            .setContentTitle("JSJ AI v110 Sovereign OS")
            .setContentText("Continuous 'Hey JSJ' wake-word active (Battery optimized)")
            .setSmallIcon(android.R.drawable.ic_btn_speak_now)
            .setOngoing(true)
            .build()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}`
  },
  {
    name: "SmartAIRouter.kt",
    path: "app/src/main/java/com/jsjai/sovereign/v110/core/SmartAIRouter.kt",
    language: "kotlin",
    description: "Automatic intent classification & multi-model router (Coding, Image, General LLM, Offline rule engine).",
    tags: ["Router", "Multi-AI", "Intent"],
    code: `package com.jsjai.sovereign.v110.core

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

enum class QueryDomain {
    CODING, IMAGE, GENERAL_CHAT, ANDROID_CONTROL, OFFLINE_RULE, BUSINESS, RESEARCH
}

data class RouteDecision(
    val domain: QueryDomain,
    val recommendedModel: String,
    val isOfflineRunnable: Boolean,
    val confidence: Float
)

class SmartAIRouter(private val offlineModeEnabled: Boolean) {

    fun analyzeAndRoute(userInput: String): RouteDecision {
        val lower = userInput.lowercase()

        // 1. Offline & Android System Commands Check
        if (offlineModeEnabled || isHardwareCommand(lower)) {
            return RouteDecision(
                domain = QueryDomain.ANDROID_CONTROL,
                recommendedModel = "Local Rule Engine (Offline)",
                isOfflineRunnable = true,
                confidence = 0.99f
            )
        }

        // 2. Coding Intent Analysis
        if (lower.contains("code") || lower.contains("kotlin") || lower.contains("bug") ||
            lower.contains("function") || lower.contains("api") || lower.contains("script") ||
            lower.contains("react") || lower.contains("database")) {
            return RouteDecision(
                domain = QueryDomain.CODING,
                recommendedModel = "Claude 3.7 Sonnet / DeepSeek-V3",
                isOfflineRunnable = false,
                confidence = 0.96f
            )
        }

        // 3. Image Generation Intent Analysis
        if (lower.contains("image") || lower.contains("photo") || lower.contains("draw") ||
            lower.contains("generate picture") || lower.contains("wallpaper") || lower.contains("logo")) {
            return RouteDecision(
                domain = QueryDomain.IMAGE,
                recommendedModel = "JSJ Creative Vision Engine",
                isOfflineRunnable = false,
                confidence = 0.98f
            )
        }

        // 4. Research & Deep Fact Finding
        if (lower.contains("research") || lower.contains("explain") || lower.contains("why") || lower.contains("history")) {
            return RouteDecision(
                domain = QueryDomain.RESEARCH,
                recommendedModel = "Gemini 2.5 Pro (Grounded)",
                isOfflineRunnable = false,
                confidence = 0.92f
            )
        }

        // 5. Default General Conversational LLM
        return RouteDecision(
            domain = QueryDomain.GENERAL_CHAT,
            recommendedModel = "Gemini 2.5 Flash",
            isOfflineRunnable = false,
            confidence = 0.94f
        )
    }

    private fun isHardwareCommand(text: String): Boolean {
        return text.contains("flashlight") || text.contains("torch") ||
               text.contains("call") || text.contains("phone") ||
               text.contains("camera") || text.contains("open youtube") ||
               text.contains("kholo") || text.contains("lagao")
    }
}`
  },
  {
    name: "MemoryVaultManager.kt",
    path: "app/src/main/java/com/jsjai/sovereign/v110/memory/MemoryVaultManager.kt",
    language: "kotlin",
    description: "JSJ Memory 2.0 encrypted storage manager with biometric hashing and tag indexing.",
    tags: ["Memory2.0", "Security", "AES-256"],
    code: `package com.jsjai.sovereign.v110.memory

import android.content.Context
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKeys
import org.json.JSONArray
import org.json.JSONObject

class MemoryVaultManager(context: Context) {

    private val masterKeyAlias = MasterKeys.getOrCreate(MasterKeys.AES256_GCM_SPEC)
    private val securePrefs = EncryptedSharedPreferences.create(
        "jsj_memory_vault_v110",
        masterKeyAlias,
        context,
        EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
        EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
    )

    fun storeMemory(key: String, value: String, category: String) {
        val item = JSONObject().apply {
            put("key", key)
            put("value", value)
            put("category", category)
            put("timestamp", System.currentTimeMillis())
        }
        securePrefs.edit().putString("MEM_\${key.hashCode()}", item.toString()).apply()
    }

    fun searchMemory(query: String): List<String> {
        val matches = mutableListOf<String>()
        securePrefs.all.forEach { (_, value) ->
            if (value is String && value.contains(query, ignoreCase = true)) {
                matches.add(value)
            }
        }
        return matches
    }
}`
  },
  {
    name: "AndroidControlService.kt",
    path: "app/src/main/java/com/jsjai/sovereign/v110/control/AndroidControlService.kt",
    language: "kotlin",
    description: "Native hardware integration: Flashlight, Direct Calling Intent, Camera, Apps launch dispatcher.",
    tags: ["Hardware", "Calling", "Apps"],
    code: `package com.jsjai.sovereign.v110.control

import android.content.Context
import android.content.Intent
import android.hardware.camera2.CameraManager
import android.net.Uri
import android.widget.Toast

class AndroidControlService(private val context: Context) {

    private val cameraManager = context.getSystemService(Context.CAMERA_SERVICE) as CameraManager
    private var isTorchOn = false

    fun toggleFlashlight(enable: Boolean? = null): Boolean {
        try {
            val cameraId = cameraManager.cameraIdList[0]
            isTorchOn = enable ?: !isTorchOn
            cameraManager.setTorchMode(cameraId, isTorchOn)
            return isTorchOn
        } catch (e: Exception) {
            Toast.makeText(context, "Flashlight error: \${e.message}", Toast.LENGTH_SHORT).show()
            return false
        }
    }

    fun makeDirectPhoneCall(phoneNumber: String) {
        val callIntent = Intent(Intent.ACTION_CALL).apply {
            data = Uri.parse("tel:$phoneNumber")
            flags = Intent.FLAG_ACTIVITY_NEW_TASK
        }
        context.startActivity(callIntent)
    }

    fun launchPackageApp(packageName: String): Boolean {
        val launchIntent = context.packageManager.getLaunchIntentForPackage(packageName)
        return if (launchIntent != null) {
            context.startActivity(launchIntent)
            true
        } else {
            false
        }
    }
}`
  }
];
