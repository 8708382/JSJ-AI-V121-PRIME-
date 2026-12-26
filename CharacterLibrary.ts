export interface CharacterPreset {
  id: string;
  name: string;
  role: string;
  avatarIcon: string;
  voiceGender: 'male' | 'female' | 'non-binary';
  avatarImageUrl: string;
  summary: string;
}

export class CharacterLibrary {
  getPresets(): CharacterPreset[] {
    return [
      {
        id: 'sohil-ai',
        name: 'Sohil AI Guide',
        role: 'Autonomous Growth Guide',
        avatarIcon: '👔',
        voiceGender: 'male',
        avatarImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
        summary: 'Sohil is designed for high-impact decision coaching, automated enterprise pipelines, and rapid growth blueprints.'
      },
      {
        id: 'kunal-tech',
        name: 'Kunal Tech Strategist',
        role: 'Quantum Core Engineer',
        avatarIcon: '🧬',
        voiceGender: 'male',
        avatarImageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
        summary: 'Kunal specializes in Port 3000 isolation, database multi-tenancy, and cloud infrastructure optimization.'
      },
      {
        id: 'ria-marketing',
        name: 'Ria AI Marketer',
        role: 'Brand Storyteller',
        avatarIcon: '🎭',
        voiceGender: 'female',
        avatarImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
        summary: 'Ria crafts narrative scripts, coordinates storyboards, and manages style transplants across enterprise assets.'
      },
      {
        id: 'quantum-defender',
        name: 'Quantum Defender',
        role: 'Zero Trust Security Liaison',
        avatarIcon: '🛡️',
        voiceGender: 'non-binary',
        avatarImageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
        summary: 'An autonomous firewall assistant auditing system security rules, vulnerabilities, and credential registers.'
      }
    ];
  }
}
