import { ImageStudioOperation, ImageHistoryRecord } from "./types";
import { eventBus } from "./EventBus";
import { jsjIndexedDB } from "../services/safeStorage";

export class ImageStudio {
  private static instance: ImageStudio;
  private originalImage: string | null = null;
  private activeImage: string | null = null;
  private editedImageHistory: ImageHistoryRecord[] = [];
  private isProcessing: boolean = false;

  private constructor() {}

  public static getInstance(): ImageStudio {
    if (!ImageStudio.instance) {
      ImageStudio.instance = new ImageStudio();
    }
    return ImageStudio.instance;
  }

  public setOriginalImage(urlOrData: string) {
    this.originalImage = urlOrData;
    this.activeImage = urlOrData;
    this.recordHistory("TEXT_TO_IMAGE", urlOrData, "Initial image");
  }

  public getOriginalImage(): string | null {
    return this.originalImage;
  }

  public getActiveImage(): string | null {
    return this.activeImage;
  }

  public getHistory(): ImageHistoryRecord[] {
    return [...this.editedImageHistory];
  }

  public getIsProcessing(): boolean {
    return this.isProcessing;
  }

  public resetToOriginal(): string | null {
    if (this.originalImage) {
      this.activeImage = this.originalImage;
    }
    return this.activeImage;
  }

  /**
   * Dispatches text-to-image request to backend
   */
  public async generateImage(prompt: string, options?: { aspectRatio?: string; style?: string }): Promise<string> {
    this.isProcessing = true;
    eventBus.emit("IMAGE_STARTED", { operation: "TEXT_TO_IMAGE", prompt });

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          aspectRatio: options?.aspectRatio || "1:1"
        })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Server responded with HTTP ${res.status}`);
      }

      const data = await res.json();
      const imageUrl = data.imageUrl || data.image || data.url;
      if (!imageUrl) {
        throw new Error("No image output returned from generation engine.");
      }

      this.originalImage = imageUrl;
      this.activeImage = imageUrl;
      await this.recordHistory("TEXT_TO_IMAGE", imageUrl, prompt);

      eventBus.emit("IMAGE_COMPLETED", { operation: "TEXT_TO_IMAGE", imageUrl });
      return imageUrl;
    } catch (err: any) {
      eventBus.emit("IMAGE_FAILED", { operation: "TEXT_TO_IMAGE", error: err?.message || String(err) });
      throw err;
    } finally {
      this.isProcessing = false;
    }
  }

  /**
   * Dispatches image edit / modify request to backend
   */
  public async editImage(operation: ImageStudioOperation, prompt: string, baseImage?: string): Promise<string> {
    const inputImage = baseImage || this.activeImage || this.originalImage;
    if (!inputImage) {
      throw new Error("No base image selected for editing.");
    }

    this.isProcessing = true;
    eventBus.emit("IMAGE_STARTED", { operation, prompt });

    try {
      let endpoint = "/api/edit-image";
      let payload: any = {
        prompt,
        image: inputImage,
        operation
      };

      if (operation === "IMAGE_TO_HD") {
        endpoint = "/api/image/upscale";
      } else if (operation === "IMAGE_VARIATIONS") {
        endpoint = "/api/image/variations";
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Image processing failed with status ${res.status}`);
      }

      const data = await res.json();
      const resultingUrl = data.imageUrl || data.image || data.url;
      if (!resultingUrl) {
        throw new Error("Image editor returned empty image result.");
      }

      this.activeImage = resultingUrl;
      await this.recordHistory(operation, resultingUrl, prompt);

      eventBus.emit("IMAGE_COMPLETED", { operation, imageUrl: resultingUrl });
      return resultingUrl;
    } catch (err: any) {
      eventBus.emit("IMAGE_FAILED", { operation, error: err?.message || String(err) });
      throw err;
    } finally {
      this.isProcessing = false;
    }
  }

  private async recordHistory(operation: ImageStudioOperation, url: string, prompt: string): Promise<void> {
    const record: ImageHistoryRecord = {
      id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      url,
      operation,
      prompt,
      timestamp: new Date().toISOString()
    };

    this.editedImageHistory.unshift(record);
    if (this.editedImageHistory.length > 25) {
      this.editedImageHistory.pop();
    }

    // Persist full resolution payload to IndexedDB
    try {
      await jsjIndexedDB.saveImage(record.id, url, { prompt, operation });
    } catch (e) {
      console.warn("[ImageStudio] Failed to store image to IndexedDB:", e);
    }
  }
}

export const imageStudio = ImageStudio.getInstance();
