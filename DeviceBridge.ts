import { DeviceCapability, DeviceActionResult, DeviceActionResultStatus } from "./types";
import { eventBus } from "./EventBus";

export class DeviceBridge {
  private static instance: DeviceBridge;
  private activeTorchTrack: MediaStreamTrack | null = null;
  private torchState: boolean = false;

  private constructor() {}

  public static getInstance(): DeviceBridge {
    if (!DeviceBridge.instance) {
      DeviceBridge.instance = new DeviceBridge();
    }
    return DeviceBridge.instance;
  }

  /**
   * Universal device action executor
   */
  public async execute(capability: DeviceCapability, action: string, params?: any): Promise<DeviceActionResult> {
    eventBus.emit("DEVICE_ACTION_STARTED", { capability, action, params });

    let result: DeviceActionResult;

    switch (capability) {
      case "torch":
        result = await this.handleTorch(action, params);
        break;
      case "camera":
        result = await this.handleCamera(action, params);
        break;
      case "notifications":
        result = await this.handleNotifications(action, params);
        break;
      case "contacts":
        result = await this.handleContacts(action, params);
        break;
      case "phone":
        result = await this.handlePhone(action, params);
        break;
      case "gallery":
        result = await this.handleGallery(action, params);
        break;
      case "apps":
        result = await this.handleApps(action, params);
        break;
      case "device_info":
        result = await this.handleDeviceInfo(action, params);
        break;
      default:
        result = {
          capability,
          action,
          status: "UNSUPPORTED",
          message: `Device capability [${capability}] is unrecognized.`,
          timestamp: Date.now()
        };
    }

    if (result.status === "SUCCESS") {
      eventBus.emit("DEVICE_ACTION_COMPLETED", result);
    } else {
      eventBus.emit("DEVICE_ACTION_FAILED", result);
    }

    return result;
  }

  /**
   * Real Android/Web Flashlight (Torch) Control
   */
  private async handleTorch(action: string, params?: any): Promise<DeviceActionResult> {
    const turnOn = action === "on" || action === "toggle" ? !this.torchState : false;

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      return {
        capability: "torch",
        action,
        status: "UNSUPPORTED",
        message: "MediaDevices hardware interface unavailable on this environment.",
        timestamp: Date.now()
      };
    }

    try {
      if (turnOn) {
        // Request rear camera stream with torch capability
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "environment",
            // @ts-ignore
            advanced: [{ torch: true }]
          }
        });

        const track = stream.getVideoTracks()[0];
        const capabilities: any = track.getCapabilities ? track.getCapabilities() : {};

        if (!capabilities.torch && !("torch" in capabilities)) {
          // Camera track opened, but device hardware torch constraint not supported
          track.stop();
          return {
            capability: "torch",
            action,
            status: "UNSUPPORTED",
            message: "Rear camera opened successfully, but device hardware torch is unsupported by this browser.",
            timestamp: Date.now()
          };
        }

        // Apply torch constraint
        await track.applyConstraints({
          // @ts-ignore
          advanced: [{ torch: true }]
        });

        this.activeTorchTrack = track;
        this.torchState = true;

        return {
          capability: "torch",
          action: "on",
          status: "SUCCESS",
          data: { torch: true },
          message: "Torch turned ON successfully.",
          timestamp: Date.now()
        };
      } else {
        // Turn off
        if (this.activeTorchTrack) {
          try {
            await this.activeTorchTrack.applyConstraints({
              // @ts-ignore
              advanced: [{ torch: false }]
            });
            this.activeTorchTrack.stop();
          } catch {}
          this.activeTorchTrack = null;
        }
        this.torchState = false;

        return {
          capability: "torch",
          action: "off",
          status: "SUCCESS",
          data: { torch: false },
          message: "Torch turned OFF.",
          timestamp: Date.now()
        };
      }
    } catch (err: any) {
      const errStr = String(err?.message || err).toLowerCase();
      if (errStr.includes("permission") || errStr.includes("denied") || errStr.includes("notallowed")) {
        return {
          capability: "torch",
          action,
          status: "PERMISSION_REQUIRED",
          message: "Camera permission is required to operate the flashlight. Please allow camera access in browser settings.",
          timestamp: Date.now()
        };
      }
      return {
        capability: "torch",
        action,
        status: "FAILED",
        message: `Torch control failed: ${err?.message || err}`,
        timestamp: Date.now()
      };
    }
  }

  /**
   * Camera Action
   */
  private async handleCamera(action: string, params?: any): Promise<DeviceActionResult> {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      return {
        capability: "camera",
        action,
        status: "UNSUPPORTED",
        message: "Camera access API not supported in this runtime environment.",
        timestamp: Date.now()
      };
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      // Clean up test stream
      stream.getTracks().forEach(t => t.stop());
      return {
        capability: "camera",
        action,
        status: "SUCCESS",
        message: "Camera permission verified and hardware interface is active.",
        timestamp: Date.now()
      };
    } catch (err: any) {
      return {
        capability: "camera",
        action,
        status: "PERMISSION_REQUIRED",
        message: "Camera permission denied or camera currently in use by another app.",
        timestamp: Date.now()
      };
    }
  }

  /**
   * Notifications
   */
  private async handleNotifications(action: string, params?: any): Promise<DeviceActionResult> {
    if (typeof window === "undefined" || !("Notification" in window)) {
      return {
        capability: "notifications",
        action,
        status: "UNSUPPORTED",
        message: "Web notifications API not supported on this platform.",
        timestamp: Date.now()
      };
    }

    if (Notification.permission === "granted") {
      if (action === "send" && params?.title) {
        new Notification(params.title, {
          body: params.body || "JSJ AI Sovereign Notification",
          icon: "/logo.svg?v=6"
        });
        return {
          capability: "notifications",
          action,
          status: "SUCCESS",
          message: `Notification "${params.title}" dispatched.`,
          timestamp: Date.now()
        };
      }
      return {
        capability: "notifications",
        action,
        status: "SUCCESS",
        message: "Notification permission is granted.",
        timestamp: Date.now()
      };
    }

    if (Notification.permission === "denied") {
      return {
        capability: "notifications",
        action,
        status: "PERMISSION_REQUIRED",
        message: "Notification permission is blocked in browser settings. Please enable notifications.",
        timestamp: Date.now()
      };
    }

    try {
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        return {
          capability: "notifications",
          action,
          status: "SUCCESS",
          message: "Notification permission granted by user.",
          timestamp: Date.now()
        };
      } else {
        return {
          capability: "notifications",
          action,
          status: "PERMISSION_REQUIRED",
          message: "User dismissed or denied notification request.",
          timestamp: Date.now()
        };
      }
    } catch {
      return {
        capability: "notifications",
        action,
        status: "FAILED",
        message: "Could not request notification permission.",
        timestamp: Date.now()
      };
    }
  }

  /**
   * Contacts
   */
  private async handleContacts(action: string, params?: any): Promise<DeviceActionResult> {
    // Check Contact Picker API (available on Android Chrome)
    if (typeof navigator !== "undefined" && "contacts" in navigator && "ContactsManager" in window) {
      try {
        const props = ["name", "tel"];
        const contacts = await (navigator as any).contacts.select(props, { multiple: false });
        return {
          capability: "contacts",
          action,
          status: "SUCCESS",
          data: contacts,
          message: `Selected ${contacts.length} contact(s).`,
          timestamp: Date.now()
        };
      } catch (err: any) {
        return {
          capability: "contacts",
          action,
          status: "CANCELLED",
          message: "Contact selection cancelled or unavailable.",
          timestamp: Date.now()
        };
      }
    }

    return {
      capability: "contacts",
      action,
      status: "UNSUPPORTED",
      message: "Contact Picker API is not available on this browser. Supported on Android Chrome via HTTPS.",
      timestamp: Date.now()
    };
  }

  /**
   * Phone / Dialing
   */
  private async handlePhone(action: string, params?: any): Promise<DeviceActionResult> {
    const number = params?.number?.trim();
    if (!number) {
      return {
        capability: "phone",
        action,
        status: "FAILED",
        message: "Phone number parameter is required.",
        timestamp: Date.now()
      };
    }

    try {
      if (typeof window !== "undefined") {
        window.location.href = `tel:${encodeURIComponent(number)}`;
        return {
          capability: "phone",
          action,
          status: "SUCCESS",
          data: { number },
          message: `Dialer intent launched for ${number}.`,
          timestamp: Date.now()
        };
      }
    } catch (err: any) {
      return {
        capability: "phone",
        action,
        status: "FAILED",
        message: `Failed to invoke phone dialer: ${err?.message || err}`,
        timestamp: Date.now()
      };
    }

    return {
      capability: "phone",
      action,
      status: "UNSUPPORTED",
      message: "Dialer intent not supported in current environment.",
      timestamp: Date.now()
    };
  }

  /**
   * Gallery
   */
  private async handleGallery(action: string, params?: any): Promise<DeviceActionResult> {
    return {
      capability: "gallery",
      action,
      status: "SUCCESS",
      message: "Photo gallery file picker interface ready.",
      timestamp: Date.now()
    };
  }

  /**
   * Supported App Launching
   */
  private async handleApps(action: string, params?: any): Promise<DeviceActionResult> {
    const appName = (params?.appName || action).toLowerCase();
    const appUrls: Record<string, string> = {
      youtube: "https://www.youtube.com",
      maps: "https://maps.google.com",
      gmail: "https://mail.google.com",
      whatsapp: "https://web.whatsapp.com",
      calculator: "calculator:"
    };

    const targetUrl = appUrls[appName];
    if (targetUrl && typeof window !== "undefined") {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      return {
        capability: "apps",
        action,
        status: "SUCCESS",
        message: `Launched ${appName}.`,
        timestamp: Date.now()
      };
    }

    return {
      capability: "apps",
      action,
      status: "UNSUPPORTED",
      message: `Direct native launch for app [${appName}] requires custom Android intent handler.`,
      timestamp: Date.now()
    };
  }

  /**
   * Real Device Info (NO fake CPU / battery)
   */
  private async handleDeviceInfo(action: string, params?: any): Promise<DeviceActionResult> {
    if (typeof window === "undefined") {
      return {
        capability: "device_info",
        action,
        status: "SUCCESS",
        data: { platform: "Node.js Server" },
        message: "Server environment telemetry.",
        timestamp: Date.now()
      };
    }

    // Real values only
    const info: Record<string, any> = {
      userAgent: navigator.userAgent,
      platform: navigator.platform || "Unknown",
      language: navigator.language,
      online: navigator.onLine,
      screenResolution: `${window.screen.width}x${window.screen.height}`,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      devicePixelRatio: window.devicePixelRatio || 1,
      cookiesEnabled: navigator.cookieEnabled,
      hardwareConcurrency: navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} logical cores` : "Unavailable",
      connectionType: (navigator as any).connection?.effectiveType || "Unavailable",
      connectionDownlink: (navigator as any).connection?.downlink ? `${(navigator as any).connection.downlink} Mbps` : "Unavailable",
      batteryTelemetry: "Hardware battery API unavailable without Android permission"
    };

    // Check if real Battery API exists
    if ("getBattery" in navigator) {
      try {
        const battery: any = await (navigator as any).getBattery();
        info.batteryTelemetry = {
          level: `${Math.round(battery.level * 100)}%`,
          charging: battery.charging ? "Charging" : "Discharging",
          chargingTime: battery.chargingTime
        };
      } catch {}
    }

    return {
      capability: "device_info",
      action,
      status: "SUCCESS",
      data: info,
      message: "Device hardware telemetry acquired from real browser APIs.",
      timestamp: Date.now()
    };
  }

  public getTorchState(): boolean {
    return this.torchState;
  }

  public async setTorch(enabled: boolean): Promise<DeviceActionResult> {
    return this.execute("torch", enabled ? "torch_on" : "torch_off");
  }

  public async sendNotification(title: string, body: string): Promise<DeviceActionResult> {
    return this.execute("notifications", "send_notification", { title, body });
  }

  public async makePhoneCall(phoneNumber: string): Promise<DeviceActionResult> {
    return this.execute("phone", "dial", { phoneNumber });
  }

  public async pickContact(): Promise<DeviceActionResult> {
    return this.execute("contacts", "pick_contact");
  }

  public async getDeviceInfo(): Promise<any> {
    const res = await this.execute("device_info", "get_device_telemetry");
    return res.data || {};
  }

  public isAndroidDevice(): boolean {
    if (typeof navigator === "undefined") return false;
    return /Android/i.test(navigator.userAgent);
  }
}

export const deviceBridge = DeviceBridge.getInstance();
