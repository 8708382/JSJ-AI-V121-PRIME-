import { CreativeMedia } from "./ImageGenerator";

export class VideoGenerator {
  public generateVideo(prompt: string, durationSec: number = 7): CreativeMedia {
    const id = `vid_${Date.now()}`;
    return {
      id,
      type: "video",
      url: "https://assets.mixkit.co/videos/preview/mixkit-circuit-board-pattern-in-blue-and-pink-40283-large.mp4", // Real playable tech loop video
      prompt,
      timestamp: "Just now"
    };
  }
}
