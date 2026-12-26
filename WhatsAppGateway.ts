export interface OmniMessage {
  id: string;
  source: 'whatsapp' | 'telegram' | 'email' | 'webchat';
  sender: string;
  content: string;
  timestamp: string;
  status: 'pending' | 'routed' | 'replied';
}

export class WhatsAppGateway {
  async sendMessage(to: string, message: string): Promise<{ success: boolean; messageId: string }> {
    console.log(`[WhatsApp Gateway] Sending message to ${to}: "${message}"`);
    // Simulated live connection interface
    return {
      success: true,
      messageId: `wa_msg_${Math.random().toString(36).substr(2, 9)}`
    };
  }

  async receiveWebhook(payload: any): Promise<OmniMessage> {
    const from = payload?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.from || "Unknown User";
    const text = payload?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.text?.body || "";
    return {
      id: `wa_rec_${Math.random().toString(36).substr(2, 9)}`,
      source: 'whatsapp',
      sender: from,
      content: text,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
  }
}
