export interface AffectiveSentiment {
  emotion: "calm" | "optimistic" | "excited" | "assertive" | "apprehensive";
  confidence: number; // 0-100
  pitchVariancePercent: number;
}

export class EmotionDetector {
  public detectEmotion(text: string): AffectiveSentiment {
    const input = text.toLowerCase();
    
    if (input.includes("excellent") || input.includes("great") || input.includes("sohil")) {
      return { emotion: "excited", confidence: 94, pitchVariancePercent: 12.5 };
    }
    if (input.includes("warn") || input.includes("alert") || input.includes("threat")) {
      return { emotion: "apprehensive", confidence: 85, pitchVariancePercent: 18.2 };
    }
    return { emotion: "calm", confidence: 99, pitchVariancePercent: 4.1 };
  }
}
