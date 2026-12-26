export interface TelegramMessage {
  chatId: number;
  text: string;
  username?: string;
}

export class TelegramGateway {
  private botToken: string = "";

  setToken(token: string) {
    this.botToken = token;
  }

  async sendMessage(chatId: number, text: string): Promise<boolean> {
    console.log(`[Telegram Gateway] Sending message to Telegram Chat ${chatId}: "${text}"`);
    return true;
  }

  async receiveUpdate(update: any) {
    const message = update?.message;
    return {
      chatId: message?.chat?.id,
      text: message?.text || "",
      username: message?.from?.username || "Telegram User"
    };
  }
}
