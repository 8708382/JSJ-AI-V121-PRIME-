import { actionService } from "./actionService";

export const deviceService = {
  async turnOnFlashlight() {
    return actionService.executeAction({
      type: "device",
      action: "flashlight_on",
      parameters: {},
      risk: "low",
      confirmationRequired: false
    });
  },

  async turnOffFlashlight() {
    return actionService.executeAction({
      type: "device",
      action: "flashlight_off",
      parameters: {},
      risk: "low",
      confirmationRequired: false
    });
  },

  async makePhoneCall(contact: string, phone: string) {
    return actionService.executeAction({
      type: "device",
      action: "make_call",
      parameters: { contact, phone },
      risk: "high",
      confirmationRequired: true
    });
  },

  async sendMessage(contact: string, message: string) {
    return actionService.executeAction({
      type: "device",
      action: "send_message",
      parameters: { contact, message },
      risk: "high",
      confirmationRequired: true
    });
  }
};
