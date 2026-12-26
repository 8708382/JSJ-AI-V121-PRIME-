export type EmotionType = 'happy' | 'suspicious' | 'focused' | 'excited' | 'neutral';

export interface FacialNodeBlend {
  muscleGroup: string;
  intensity: number;
}

export class EmotionEngine {
  getFacialBlends(emotion: EmotionType): FacialNodeBlend[] {
    switch (emotion) {
      case 'happy':
        return [
          { muscleGroup: 'Zygomaticus Major (Smile)', intensity: 0.90 },
          { muscleGroup: 'Orbicularis Oculi (Eye crinkle)', intensity: 0.65 },
          { muscleGroup: 'Corrugator Supercilii (Brow relax)', intensity: 0.05 }
        ];
      case 'suspicious':
        return [
          { muscleGroup: 'Zygomaticus Major', intensity: 0.10 },
          { muscleGroup: 'Orbicularis Oculi (Squint)', intensity: 0.85 },
          { muscleGroup: 'Corrugator Supercilii (Brow contraction)', intensity: 0.70 }
        ];
      case 'focused':
        return [
          { muscleGroup: 'Zygomaticus Major', intensity: 0.20 },
          { muscleGroup: 'Orbicularis Oculi (Squint)', intensity: 0.40 },
          { muscleGroup: 'Corrugator Supercilii (Brow concentrate)', intensity: 0.60 }
        ];
      case 'excited':
        return [
          { muscleGroup: 'Zygomaticus Major (Smile)', intensity: 0.95 },
          { muscleGroup: 'Orbicularis Oculi (Wide open)', intensity: 0.80 },
          { muscleGroup: 'Corrugator Supercilii (Lifted brow)', intensity: 0.85 }
        ];
      case 'neutral':
      default:
        return [
          { muscleGroup: 'Zygomaticus Major', intensity: 0.25 },
          { muscleGroup: 'Orbicularis Oculi', intensity: 0.25 },
          { muscleGroup: 'Corrugator Supercilii', intensity: 0.25 }
        ];
    }
  }
}
