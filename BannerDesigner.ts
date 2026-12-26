import { CreativeMedia } from "./ImageGenerator";

export class BannerDesigner {
  public constructBanner(prompt: string): CreativeMedia {
    const id = `banner_${Date.now()}`;
    return {
      id,
      type: "banner",
      url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
      prompt,
      timestamp: "Just now"
    };
  }
}
