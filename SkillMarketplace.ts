import { MarketplaceSkill } from "../../shared/types/v110_4";

export class SkillMarketplace {
  private static instance: SkillMarketplace;
  private skills: MarketplaceSkill[] = [];

  private constructor() {
    this.seedDefaultSkills();
  }

  public static getInstance(): SkillMarketplace {
    if (!SkillMarketplace.instance) {
      SkillMarketplace.instance = new SkillMarketplace();
    }
    return SkillMarketplace.instance;
  }

  private seedDefaultSkills() {
    this.skills = [
      {
        id: "skill_code_reviewer",
        name: "Autonomous Code Reviewer",
        icon: "💻",
        category: "Coding",
        description: "Static AST audit, security vulnerability scan, and performance anti-pattern detection for TypeScript, Kotlin & Python.",
        author: "JSJ Sovereign Security Labs",
        version: "2.4.0",
        reviewStatus: "verified",
        permissions: ["filesystem.sandbox.read", "git.diff.inspect"],
        installed: true,
        enabled: true,
        downloads: 3420,
        rating: 4.9,
      },
      {
        id: "skill_email_writer",
        name: "Executive Email Synthesizer",
        icon: "📧",
        category: "Communication",
        description: "Drafts concise, context-aware emails with polite tone calibration and calendar attachment extraction.",
        author: "Sovereign Productivity Hub",
        version: "1.8.2",
        reviewStatus: "verified",
        permissions: ["email.draft.create", "contacts.read"],
        installed: true,
        enabled: true,
        downloads: 2150,
        rating: 4.8,
      },
      {
        id: "skill_logo_creator",
        name: "Minimalist Vector Logo Generator",
        icon: "🎨",
        category: "Design",
        description: "Generates high-contrast SVG vector icons, glyph sets, and design tokens for Android apps.",
        author: "Creative Core Studio",
        version: "1.2.0",
        reviewStatus: "community",
        permissions: ["filesystem.sandbox.write", "canvas.render"],
        installed: false,
        enabled: false,
        downloads: 1420,
        rating: 4.7,
      },
      {
        id: "skill_data_analyst",
        name: "Local Telemetry & Data Analyst",
        icon: "📊",
        category: "Analytics",
        description: "Parses CSV, JSON, and SQLite schemas; computes regression models and renders charts without cloud leakage.",
        author: "Sovereign Analytics Team",
        version: "3.1.0",
        reviewStatus: "verified",
        permissions: ["sqlite.query.local", "stats.compute"],
        installed: true,
        enabled: true,
        downloads: 1890,
        rating: 4.9,
      },
      {
        id: "skill_android_expert",
        name: "Android IPC & Coroutine Specialist",
        icon: "📱",
        category: "Android",
        description: "Specialized in Android Architecture Components, Room DB, WorkManager, and Jetpack Compose state isolation.",
        author: "JSJ Core Android Team",
        version: "4.0.1",
        reviewStatus: "verified",
        permissions: ["android.manifest.inspect", "android.adb.shell"],
        installed: true,
        enabled: true,
        downloads: 5120,
        rating: 5.0,
      },
      {
        id: "skill_smart_home_bridge",
        name: "Home Assistant Local Mesh",
        icon: "🏠",
        category: "Communication",
        description: "Local MQTT/Zigbee discovery for smart lights, thermostats, and proximity switches.",
        author: "IoT Community Labs",
        version: "0.9.4",
        reviewStatus: "experimental",
        permissions: ["network.lan.udp", "device.mqtt.publish"],
        installed: false,
        enabled: false,
        downloads: 430,
        rating: 4.3,
      },
    ];
  }

  public getSkills(): MarketplaceSkill[] {
    return [...this.skills];
  }

  public toggleInstall(id: string): MarketplaceSkill | undefined {
    const skill = this.skills.find((s) => s.id === id);
    if (!skill) return undefined;
    skill.installed = !skill.installed;
    if (!skill.installed) skill.enabled = false;
    else skill.enabled = true;
    return skill;
  }

  public toggleEnable(id: string): MarketplaceSkill | undefined {
    const skill = this.skills.find((s) => s.id === id);
    if (!skill) return undefined;
    skill.enabled = !skill.enabled;
    return skill;
  }
}
