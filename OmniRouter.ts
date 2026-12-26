import { WhatsAppGateway } from './WhatsAppGateway';
import { TelegramGateway } from './TelegramGateway';
import { EmailGateway } from './EmailGateway';
import { WebChatGateway } from './WebChatGateway';

export class OmniRouter {
  private whatsapp = new WhatsAppGateway();
  private telegram = new TelegramGateway();
  private email = new EmailGateway();
  private webChat = new WebChatGateway();

  async routeOutbound(channel: 'whatsapp' | 'telegram' | 'email' | 'webchat', recipient: string, text: string) {
    switch (channel) {
      case 'whatsapp':
        return await this.whatsapp.sendMessage(recipient, text);
      case 'telegram':
        return { success: await this.telegram.sendMessage(parseInt(recipient) || 12345, text) };
      case 'email':
        return { success: await this.email.sendEmail(recipient, "JSJ Omni Notification", text) };
      case 'webchat':
        return await this.webChat.pushStatus(recipient, text);
      default:
        throw new Error(`Unsupported channel: ${channel}`);
    }
  }
}
