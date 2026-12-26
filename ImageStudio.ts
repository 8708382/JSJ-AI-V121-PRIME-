import { ImageGenerator } from "./ImageGenerator";

export class ImageStudio extends ImageGenerator {
  public createProductStudio(prompt: string) {
    return this.generateImage(`Product studio layout: ${prompt}`, "1K", "16:9");
  }
}
