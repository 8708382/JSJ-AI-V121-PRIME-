export interface CompositionSettings {
  focalLength: '18mm' | '35mm' | '50mm' | '85mm' | '135mm';
  sensorSize: '35mm FullFrame' | 'ARRI LF' | 'Super35';
  cameraTrack: 'straight' | 'orbital-clockwise' | 'crane-descending' | 'vibration-handheld';
  particleDensity: 'none' | 'sparkles' | 'rain' | 'ash-embers' | 'digital-rain';
}

export interface CompositionOutput {
  lensDescriptor: string;
  cameraPromptDirective: string;
  effectPromptDirective: string;
  computedNoiseLevel: number;
}

export class SceneComposer {
  compose(settings: CompositionSettings): CompositionOutput {
    const lensDescriptor = `${settings.focalLength} anamorphic prime on a native ${settings.sensorSize} global matrix sensor`;
    
    let cameraPromptDirective = '';
    switch (settings.cameraTrack) {
      case 'straight':
        cameraPromptDirective = 'Linear cinematic dolly track pushing inwards dynamically directly to point of focus, slow pace';
        break;
      case 'orbital-clockwise':
        cameraPromptDirective = '360 degree radial orbital track rotating clockwise, capturing multi-angle perspectives, locked pitch';
        break;
      case 'crane-descending':
        cameraPromptDirective = 'Vertical jib crane descent, revealing structural depth layout from a high-angle overhead viewport';
        break;
      case 'vibration-handheld':
        cameraPromptDirective = 'Urgent high-intensity handheld shake style, adding raw cinematic reality and documentary framing';
        break;
    }

    const effectsMap: Record<string, string> = {
      none: 'No auxiliary digital particle layer',
      sparkles: 'Volumetric glowing light particles and glitter floating slowly in the background depth',
      rain: 'Heavy futuristic neon-lit rain sheets deflecting off solid structural glass surfaces',
      'ash-embers': 'Slow-burning glowing ember ashes floating upward in turbulent thermal air gaps',
      'digital-rain': 'Downward cascades of glowing jade green virtual binary matrix streams'
    };

    return {
      lensDescriptor,
      cameraPromptDirective,
      effectPromptDirective: effectsMap[settings.particleDensity] || 'Clean air parameters',
      computedNoiseLevel: settings.particleDensity === 'none' ? 0.02 : 0.15
    };
  }
}
