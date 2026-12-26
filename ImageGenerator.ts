export class ImageGenerator {
  async generateImage(prompt: string, resolution: string): Promise<string> {
    console.log(`[Media AI] Generation process of "${prompt}" at resolution: ${resolution}`);
    // simulated image generator URL
    return `https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80`;
  }
}
