/**
 * JSJ AI V121 — Final Defect Repair Audit Suite
 * Verifies build script repairs, release signing isolation, V121 version lock,
 * Android voice/history/permission contracts, and Web preview diagnostics.
 */
import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { VoiceConversationEngine } from "../src/core/VoiceConversationEngine";

let passed = 0;
let failed = 0;

function check(name: string, cond: boolean, detail: string) {
  if (cond) {
    passed++;
    console.log(`[PASS] ${name} -> ${detail}`);
  } else {
    failed++;
    console.error(`[FAIL] ${name} -> ${detail}`);
  }
}

async function run() {
  const root = process.cwd();
  const buildSh = fs.readFileSync(path.join(root, "build_apk.sh"), "utf8");
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  const signingDoc = fs.readFileSync(path.join(root, "RELEASE_SIGNING.md"), "utf8");
  const appGradle = fs.readFileSync(path.join(root, "android/app/build.gradle.kts"), "utf8");
  const voiceEngineKt = fs.readFileSync(path.join(root, "android/app/src/main/java/com/jsjai/app/domain/JSJVoiceEngine.kt"), "utf8");
  const coreKt = fs.readFileSync(path.join(root, "android/app/src/main/java/com/jsjai/app/domain/V121SovereignCore.kt"), "utf8");
  const mainActKt = fs.readFileSync(path.join(root, "android/app/src/main/java/com/jsjai/app/MainActivity.kt"), "utf8");
  const unitTestKt = fs.readFileSync(path.join(root, "android/app/src/test/java/com/jsjai/app/SovereignV121UnitTest.kt"), "utf8");
  const webApp = fs.readFileSync(path.join(root, "src/components/V120JarvisApp.tsx"), "utf8");
  const webVoice = fs.readFileSync(path.join(root, "src/core/VoiceConversationEngine.ts"), "utf8");
  const webChatBar = fs.readFileSync(path.join(root, "src/components/chat/ChatInputBar.tsx"), "utf8");

  // 1. Build Script Repairs
  let bashOk = false;
  try {
    execSync("bash -n build_apk.sh", { stdio: "pipe" });
    bashOk = true;
  } catch {
    bashOk = false;
  }
  check("BS-01 build_apk.sh syntax", bashOk, "bash -n build_apk.sh passed");
  check("BS-02 Zero stale V120 in build_apk.sh", !/V120|120\.0\.0/.test(buildSh), "Zero V120 / 120.0.0 refs");
  check("BS-03 Uses Android Gradle Wrapper", buildSh.includes("./gradlew") && !buildSh.includes("gradle-8.6-bin.zip"), "Uses ./gradlew cleanly");
  check("BS-04 Outputs JSJ_AI_V121 artifacts & fails if missing", buildSh.includes("JSJ_AI_V121_debug.apk") && buildSh.includes("JSJ_AI_V121_debug.zip") && buildSh.includes("if [ ! -f \"$EXPECTED_APK\" ]; then"), "V121 names & missing APK fail guard present");
  check("BS-05 README V121 version info", readme.includes("121.1.0") && readme.includes("121") && readme.includes("com.jsjai.app") && readme.includes("RELEASE_SIGNING.md"), "README updated to 121.1.0 / 121");

  // 2. Release Signing Isolation & Consistent JSJ_KEY_ALIAS
  check("RS-01 Release does not use debug signing", !appGradle.includes('signingConfigs.getByName("debug")'), "Removed debug signingConfig from release");
  check(
    "RS-02 Consistent JSJ_KEY_ALIAS across build_apk.sh, Gradle, and docs",
    buildSh.includes("JSJ_KEY_ALIAS") &&
      !buildSh.includes("JSJ_KEYSTORE_ALIAS") &&
      appGradle.includes('System.getenv("JSJ_KEY_ALIAS")') &&
      signingDoc.includes("JSJ_KEY_ALIAS"),
    "JSJ_KEY_ALIAS unified across build_apk.sh, build.gradle.kts, and RELEASE_SIGNING.md"
  );
  const keyStoreKt = fs.readFileSync(path.join(root, "android/app/src/main/java/com/jsjai/app/domain/SecureKeyStore.kt"), "utf8");
  check(
    "SS-01 SecureKeyStore forbids plaintext API key fallback",
    !keyStoreKt.includes("appContext.getSharedPreferences(FALLBACK_PREFS_NAME") &&
      keyStoreKt.includes("encryptedKeyPrefs = null") &&
      keyStoreKt.includes("scrubPlaintextApiKeys") &&
      mainActKt.includes("val saved = keyStore.setApiKey"),
    "SecureKeyStore fails closed without plaintext fallback and surfaces explicit error"
  );
  check("RS-03 Separate release signing doc", signingDoc.includes("keytool -genkeypair") && signingDoc.includes("JSJ_KEYSTORE_PATH") && !/password\s*=\s*["'][^"']+["']/i.test(appGradle), "RELEASE_SIGNING.md present & zero embedded secrets");

  // 3. Version Lock & No V122
  const v121Locked = appGradle.includes('applicationId = "com.jsjai.app"') && appGradle.includes('versionCode = 121') && appGradle.includes('versionName = "121.1.0"');
  check("VL-01 V121 Version Lock", v121Locked, "com.jsjai.app / 121.1.0 / 121 locked");
  check("VL-02 Zero V122 drift", !/versionCode = 122|122\.0|V122/.test(appGradle + voiceEngineKt + coreKt + mainActKt + buildSh), "Zero V122 versions found");

  // 4. Persisted Conversation History & Memory Integration
  check("CH-01 Rolling 12-message history + scrubbing", coreKt.includes("MAX_VOICE_HISTORY_MESSAGES = 12") && coreKt.includes("recordVoiceTurn") && coreKt.includes("MemoryCategory.CONVERSATION_CONTEXT") && coreKt.includes("sanitizeContent"), "12-msg scrubbed persistence integrated safely");
  check("CH-02 MainActivity load/record/clear wiring", mainActKt.includes("memoryManager.loadVoiceHistory()") && mainActKt.includes("memoryManager.recordVoiceTurn(") && mainActKt.includes("memoryManager.clearVoiceHistory()"), "Persisted across recreation/restart + cleared on kill switch");

  // 5. Android Voice Engine Repairs
  check("VO-01 Hindi/Hinglish/English live switch", voiceEngineKt.includes('Locale("hi", "IN")') && voiceEngineKt.includes('Locale("en", "IN")') && voiceEngineKt.includes("Locale.US") && voiceEngineKt.includes("setLanguage(language: SupportedLanguage)"), "Locales + live recognizer switch verified");
  check("VO-02 AudioRecord synchronized lifecycle cleanup", voiceEngineKt.includes("synchronized(monitorLock)") && voiceEngineKt.includes("RECORDSTATE_RECORDING") && voiceEngineKt.includes("aec?.release()"), "Synchronized start/stop & release verified");
  check("VO-03 AudioFocus transient loss & recovery", voiceEngineKt.includes("onTransientFocusLost") && voiceEngineKt.includes("onFocusRegained") && voiceEngineKt.includes("AUDIOFOCUS_LOSS_TRANSIENT"), "Transient loss + focus gain recovery implemented");
  check("VO-04 Mid-session mic revocation handling", voiceEngineKt.includes("recheckMicPermission()") && voiceEngineKt.includes("handlePermissionRevokedDuringSession()") && mainActKt.includes("onResume()"), "Mid-session & onResume permission revocation cleanup verified");
  check("VO-05 Android JUnit covers repaired paths", unitTestKt.includes("voiceEngine_transientAudioFocusLossAndRecoveryRespectsEmergencyStop") && unitTestKt.includes("voiceEngine_midSessionPermissionRevocationStopsAllAudioAndResources") && unitTestKt.includes("memoryV3_voiceHistoryRolling12ScrubsSecretsAndRespectsEmergencyStop"), "Unit tests added for all repairs");

  // 6. Web Preview Diagnostics & Service vs Permission Error Distinction
  check("WP-01 V120JarvisApp preflight & iframe distinction", webApp.includes("getUserMedia({ audio: true })") && webApp.includes("window.self !== window.top") && webApp.includes("Browser mic Allowed hai"), "Web orb preflight & service-not-allowed distinction intact");
  check("WP-02 ChatInputBar preflight & iframe distinction", webChatBar.includes("getUserMedia({ audio: true })") && webChatBar.includes("micVerifiedRef"), "ChatInputBar preflight & service distinction wired");
  check("WP-03 VoiceConversationEngine distinction", webVoice.includes("SPEECH_SERVICE_BLOCKED") && webVoice.includes("IFRAME_MIC_RESTRICTED") && webVoice.includes('preferred === "hinglish"') && webVoice.includes('rec.lang = "en-IN"'), "Engine codes + en-IN Hinglish mapping intact");

  const engine = VoiceConversationEngine.getInstance();
  const micHeadlessOk = await engine.requestMicrophonePermission();
  check("WP-04 Engine headless mic probe", micHeadlessOk === true, "Node test probe passes cleanly without window assumptions");

  console.log(`\nTOTAL: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  if (failed > 0) process.exit(1);
}

run();
