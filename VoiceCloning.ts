export interface ClonedVoiceNode {
  voiceId: string;
  speakerName: string;
  timbreShiftIndex: number;
  pitchHz: number;
  acousticEmbedding: number[];
}

export class VoiceCloning {
  private clones: ClonedVoiceNode[] = [
    { voiceId: "v_sohil_sir", speakerName: "Sohil Sir (Cloned)", timbreShiftIndex: 1.15, pitchHz: 125, acousticEmbedding: [0.1, 0.45, 0.88] },
    { voiceId: "v_premium_bot", speakerName: "Kore Premium (Pre-built)", timbreShiftIndex: 1.0, pitchHz: 195, acousticEmbedding: [0.5, 0.22, 0.12] }
  ];

  public getClones(): ClonedVoiceNode[] {
    return this.clones;
  }

  public registerClone(speakerName: string, pitchHz: number = 140): ClonedVoiceNode {
    const voiceId = `v_clone_${Date.now()}`;
    const newNode: ClonedVoiceNode = {
      voiceId,
      speakerName: `${speakerName} (Cloned)`,
      timbreShiftIndex: 1.0 + (Math.random() * 0.3 - 0.15),
      pitchHz,
      acousticEmbedding: [Math.random(), Math.random(), Math.random()]
    };
    this.clones.push(newNode);
    return newNode;
  }
}
