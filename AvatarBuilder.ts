import { CreativeMedia } from "./ImageGenerator";

export class AvatarBuilder {
  public compileAvatar(style: string): CreativeMedia {
    const id = `avatar_${Date.now()}`;
    return {
      id,
      type: "image",
      url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      prompt: `Talking avatar, style: ${style}`,
      timestamp: "Just now"
    };
  }
}
