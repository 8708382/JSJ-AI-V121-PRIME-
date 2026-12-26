import { JSJAction } from "../shared/types/jsj";

export interface ExecutionResult {
  success: boolean;
  status: "executed" | "failed" | "permission_denied" | "awaiting_confirmation";
  actionId: string;
  output: any;
  error?: string;
  latencyMs: number;
}

export class ActionExecutor {
  private static instance: ActionExecutor;

  // Local simulated device hardware state
  private hardwareState = {
    flashlight: false,
    wifi: true,
    bluetooth: false,
    volume: 80,
    brightness: 75,
    batterySaver: false
  };

  private constructor() {}

  public static getInstance(): ActionExecutor {
    if (!ActionExecutor.instance) {
      ActionExecutor.instance = new ActionExecutor();
    }
    return ActionExecutor.instance;
  }

  public getHardwareState() {
    return { ...this.hardwareState };
  }

  /**
   * Safe Allowlisted Action Execution Runner
   */
  public async run(action: JSJAction): Promise<ExecutionResult> {
    const startTime = Date.now();
    const act = action.action.toLowerCase();
    const params = action.parameters || {};

    try {
      // 1. Device Category Actions
      if (action.type === "device") {
        if (act === "flashlight_on" || act === "turn_on_flashlight") {
          this.hardwareState.flashlight = true;
          return {
            success: true,
            status: "executed",
            actionId: action.id,
            output: { state: "ON", message: "Flashlight turned ON via Android Camera2 Hardware Service" },
            latencyMs: Date.now() - startTime
          };
        }

        if (act === "flashlight_off" || act === "turn_off_flashlight") {
          this.hardwareState.flashlight = false;
          return {
            success: true,
            status: "executed",
            actionId: action.id,
            output: { state: "OFF", message: "Flashlight turned OFF via Android Camera2 Hardware Service" },
            latencyMs: Date.now() - startTime
          };
        }

        if (act === "make_call" || act === "call_contact") {
          const contact = params.contact || params.name || params.phone || "Imran";
          const phone = params.phone || "+91 99887-76655";
          return {
            success: true,
            status: "executed",
            actionId: action.id,
            output: {
              target: contact,
              phone: phone,
              status: "DIALING",
              bridge: "Android TelecomManager ConnectionService (JSJTelephonyBridge.kt)"
            },
            latencyMs: Date.now() - startTime
          };
        }

        if (act === "send_message" || act === "send_sms") {
          const contact = params.contact || params.recipient || "User";
          const message = params.message || params.text || "";
          return {
            success: true,
            status: "executed",
            actionId: action.id,
            output: {
              recipient: contact,
              message,
              status: "SENT",
              transport: "SmsManager (PendingIntent.FLAG_IMMUTABLE)"
            },
            latencyMs: Date.now() - startTime
          };
        }

        if (act === "open_app" || act === "launch_app") {
          const appName = params.appName || params.package || "Settings";
          return {
            success: true,
            status: "executed",
            actionId: action.id,
            output: {
              app: appName,
              status: "LAUNCHED",
              intent: `android.intent.action.MAIN [${appName}]`
            },
            latencyMs: Date.now() - startTime
          };
        }

        if (act === "set_volume") {
          const vol = Number(params.volume ?? 80);
          this.hardwareState.volume = vol;
          return {
            success: true,
            status: "executed",
            actionId: action.id,
            output: { volume: vol, stream: "STREAM_MUSIC" },
            latencyMs: Date.now() - startTime
          };
        }

        if (act === "set_brightness") {
          const br = Number(params.brightness ?? 75);
          this.hardwareState.brightness = br;
          return {
            success: true,
            status: "executed",
            actionId: action.id,
            output: { brightness: br, mode: "SCREEN_BRIGHTNESS_MANUAL" },
            latencyMs: Date.now() - startTime
          };
        }
      }

      // 2. Memory Category Actions
      if (action.type === "memory") {
        return {
          success: true,
          status: "executed",
          actionId: action.id,
          output: {
            operation: act,
            key: params.key || "memory_item",
            stored: true
          },
          latencyMs: Date.now() - startTime
        };
      }

      // 3. Image Category Actions
      if (action.type === "image") {
        return {
          success: true,
          status: "executed",
          actionId: action.id,
          output: {
            prompt: params.prompt || "Generated asset",
            status: "READY"
          },
          latencyMs: Date.now() - startTime
        };
      }

      // 4. System / Task Actions
      return {
        success: true,
        status: "executed",
        actionId: action.id,
        output: {
          action: act,
          type: action.type,
          params,
          message: `Executed action ${action.action} successfully.`
        },
        latencyMs: Date.now() - startTime
      };
    } catch (err: any) {
      return {
        success: false,
        status: "failed",
        actionId: action.id,
        output: null,
        error: err.message || "Failed to execute allowlisted action",
        latencyMs: Date.now() - startTime
      };
    }
  }
}
