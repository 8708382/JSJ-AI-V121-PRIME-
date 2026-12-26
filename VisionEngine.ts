export interface VisionAnalysisResult {
  description: string;
  detectedObjects: string[];
  suggestedActions: string[];
  dominantColors: string[];
  dimensions?: { width: number; height: number };
  timestamp: number;
}

export class VisionEngine {
  private static instance: VisionEngine;

  private constructor() {}

  public static getInstance(): VisionEngine {
    if (!VisionEngine.instance) {
      VisionEngine.instance = new VisionEngine();
    }
    return VisionEngine.instance;
  }

  /**
   * Evaluates if a user prompt is requesting image analysis or vision editing
   */
  public isVisionCommand(text: string): boolean {
    const lower = text.toLowerCase();
    return (
      lower.includes("photo") ||
      lower.includes("image") ||
      lower.includes("tasveer") ||
      lower.includes("pic") ||
      lower.includes("kya hai") ||
      lower.includes("description") ||
      lower.includes("describe") ||
      lower.includes("background change") ||
      lower.includes("hd karo") ||
      lower.includes("enhance")
    );
  }

  /**
   * Prepares vision context prompt to attach with user message
   */
  public buildVisionContext(imageDataUrl: string, userPrompt: string): { promptWithVision: string; imageAttached: boolean } {
    if (!imageDataUrl) {
      return { promptWithVision: userPrompt, imageAttached: false };
    }

    const enhancedPrompt = `${userPrompt.trim()}\n\n[Attached Image Context: Base64 image payload attached for visual inspection.]`;
    return {
      promptWithVision: enhancedPrompt,
      imageAttached: true
    };
  }

  /**
   * Inspects image dimensions and metadata in the browser
   */
  public async inspectImage(dataUrl: string): Promise<{ width: number; height: number; approximateSizeKb: number }> {
    if (typeof window === "undefined") {
      return { width: 0, height: 0, approximateSizeKb: 0 };
    }

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const approxBytes = Math.round(dataUrl.length * (3 / 4));
        resolve({
          width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height,
          approximateSizeKb: Math.round(approxBytes / 1024)
        });
      };
      img.onerror = () => {
        resolve({ width: 0, height: 0, approximateSizeKb: 0 });
      };
      img.src = dataUrl;
    });
  }
}

export const visionEngine = VisionEngine.getInstance();
