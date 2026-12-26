import { VideoGenerator } from "./VideoGenerator";

export class VideoStudio extends VideoGenerator {
  public editCinematic(prompt: string) {
    return this.generateVideo(`Cinematic video style: ${prompt}`, 14);
  }
}
