export class WebChatGateway {
  async pushStatus(clientId: string, status: string) {
    console.log(`[WebChat Gateway] Client ${clientId} shifted to: ${status}`);
    return { success: true };
  }

  async broadcastAnnouncement(text: string) {
    console.log(`[WebChat Gateway] Global broadcast: "${text}"`);
    return { sentCount: 12 };
  }
}
