export interface VoiceProfile {
  id: string;
  name: string;
  gender: "Male" | "Female" | "Quantum";
  pitch: number;
  rate: number;
  vibeText: string;
  avatar: string;
}

export const CLONED_VOICE_PROFILES: VoiceProfile[] = [
  {
    id: "quantum-female",
    name: "Quantum Aura Female",
    gender: "Female",
    pitch: 1.25,
    rate: 1.1,
    vibeText: "Futuristic, rapid energetic, bright synth style response cadence",
    avatar: "🌌"
  },
  {
    id: "baritone-male",
    name: "Deep Baritone Male",
    gender: "Male",
    pitch: 0.75,
    rate: 0.95,
    vibeText: "Steady, authoritative, calm baritone cadence with deep harmonics",
    avatar: "🎙️"
  },
  {
    id: "hinglish-pro",
    name: "Hinglish Fluent Narrator",
    gender: "Quantum",
    pitch: 1.0,
    rate: 1.05,
    vibeText: "Bilinguality-optimized cadence, perfectly balancing Hindi tone structures",
    avatar: "🌍"
  },
  {
    id: "british-premium",
    name: "Classic British Sage",
    gender: "Male",
    pitch: 0.9,
    rate: 1.0,
    vibeText: "Sophisticated editorial voice pack with precise timing anchors",
    avatar: "🎩"
  }
];

export class VoiceCloningStudio {
  private activeProfileId: string = "quantum-female";
  private customPitchValue: number = 1.0;
  private customRateValue: number = 1.0;

  public getProfiles(): VoiceProfile[] {
    return CLONED_VOICE_PROFILES;
  }

  public getActiveProfile(): VoiceProfile {
    const defaultProfile = CLONED_VOICE_PROFILES.find(p => p.id === this.activeProfileId);
    return defaultProfile || CLONED_VOICE_PROFILES[0];
  }

  public setProfile(id: string) {
    this.activeProfileId = id;
    const profile = this.getActiveProfile();
    this.customPitchValue = profile.pitch;
    this.customRateValue = profile.rate;
  }

  public updateParameters(pitch: number, speed: number) {
    this.customPitchValue = pitch;
    this.customRateValue = speed;
  }

  public getSpeechParameters() {
    return {
      pitch: this.customPitchValue,
      rate: this.customRateValue
    };
  }
}
