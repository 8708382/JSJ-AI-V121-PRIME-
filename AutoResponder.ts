export class AutoResponder {
  generateReply(intent: string, senderName: string): string {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    
    switch (intent) {
      case 'query_weather':
        return `Hello ${senderName}, checking meteorological nodes for you right away.`;
      case 'generate_invoice':
        return `Hello ${senderName}, preparing your custom invoice sheet with 18% GST standard.`;
      case 'cyber_shield_scan':
        return `ALERT! ${senderName}, booting Quantum Shield to insulate Port 3000 now.`;
      default:
        return `${greeting} ${senderName}, thank you for contacting JSJ AI v37. How can the Autonomous brain assist you?`;
    }
  }
}
