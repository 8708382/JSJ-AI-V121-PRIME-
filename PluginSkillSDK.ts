import { PluginSkillManifest } from "../../shared/types/v110_3";

export class PluginSkillSDK {
  private static instance: PluginSkillSDK;

  private plugins: PluginSkillManifest[] = [
    {
      id: "weather.skill",
      name: "Weather Intelligence Core",
      version: "1.0.0",
      description: "Real-time atmospheric telemetry and hyper-local forecasting.",
      author: "JSJ AI Sovereign Labs",
      capabilities: ["network.read"],
      permissions: ["device.settings"],
      schema: {
        inputs: {
          city: { type: "string", required: true, description: "Target city or latitude/longitude coordinates." }
        },
        outputs: {
          tempC: { type: "number", description: "Temperature in Celsius" },
          condition: { type: "string", description: "Weather state (e.g. Sunny, Stormy)" }
        }
      },
      status: "active"
    },
    {
      id: "android.telemetry.skill",
      name: "Android Hardware Probing Bridge",
      version: "1.2.0",
      description: "Deep battery cycles, CPU thermal throttling, and hardware switch status.",
      author: "JSJ AI Hardware Division",
      capabilities: ["device.flashlight", "device.settings"],
      permissions: ["device.settings"],
      schema: {
        inputs: {
          metric: { type: "string", required: false, description: "Specific hardware sensor key." }
        },
        outputs: {
          batteryHealth: { type: "string", description: "Battery degradation percentage" },
          cpuTempC: { type: "number", description: "CPU package temperature" }
        }
      },
      status: "active"
    },
    {
      id: "github.sync.skill",
      name: "GitHub Sovereign Committer",
      version: "0.9.4",
      description: "Autonomous git commit, push, and release tag generator.",
      author: "JSJ AI DevOps Agent",
      capabilities: ["network.read", "task.execute"],
      permissions: ["task.execute"],
      schema: {
        inputs: {
          repo: { type: "string", required: true, description: "Target repository name" },
          branch: { type: "string", required: false, description: "Branch to commit to" }
        },
        outputs: {
          commitHash: { type: "string", description: "SHA-1 commit hash" }
        }
      },
      status: "installed"
    }
  ];

  public static getInstance(): PluginSkillSDK {
    if (!PluginSkillSDK.instance) {
      PluginSkillSDK.instance = new PluginSkillSDK();
    }
    return PluginSkillSDK.instance;
  }

  public getPlugins(): PluginSkillManifest[] {
    return [...this.plugins];
  }

  public togglePluginStatus(pluginId: string): { success: boolean; plugin?: PluginSkillManifest } {
    const p = this.plugins.find(item => item.id === pluginId);
    if (!p) return { success: false };
    p.status = p.status === "active" ? "disabled" : "active";
    return { success: true, plugin: p };
  }

  public registerPlugin(manifest: PluginSkillManifest): { success: boolean; error?: string } {
    if (!manifest.id || !manifest.name || !manifest.version) {
      return { success: false, error: "Invalid manifest: missing id, name, or version." };
    }
    const exists = this.plugins.find(p => p.id === manifest.id);
    if (exists) {
      return { success: false, error: "Plugin ID already registered." };
    }
    this.plugins.push(manifest);
    return { success: true };
  }
}
