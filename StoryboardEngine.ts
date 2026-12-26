export interface StoryboardScene {
  shotNumber: number;
  description: string;
  cameraSetup: 'wide-pan' | 'dolly-zoom' | 'close-up-tilt' | 'static-isometric';
  duration: number;
  moodLighting: string;
}

export class StoryboardEngine {
  generateStoryboard(concept: string): StoryboardScene[] {
    const defaultScenes: StoryboardScene[] = [
      {
        shotNumber: 1,
        description: 'Establishing shot of a glowing monolithic database server pulsing with indigo and green power grids.',
        cameraSetup: 'wide-pan',
        duration: 4,
        moodLighting: 'Hyper-dim neon cyberpunk keys with deep violet volumetric fog'
      },
      {
        shotNumber: 2,
        description: 'Tracking shot following glowing light packets traversing physical optical-fibre pathways inside the quantum core.',
        cameraSetup: 'dolly-zoom',
        duration: 3,
        moodLighting: 'Emerald green self-illuminating grid nodes'
      },
      {
        shotNumber: 3,
        description: 'Extreme close up of a cybercloned talking avatar speaking in synced mechanical rhythm, with eyes glowing softly.',
        cameraSetup: 'close-up-tilt',
        duration: 5,
        moodLighting: 'High-contrast cyan rim-light with shadow-filled sockets'
      },
      {
        shotNumber: 4,
        description: 'A structural overview of the database platform nodes bursting into a cascade of glowing particles as the cloud auto-scales.',
        cameraSetup: 'static-isometric',
        duration: 4,
        moodLighting: 'Bright warm orange laser highlights and sparkles'
      }
    ];

    // Slightly customize scenes based on search query
    return defaultScenes.map(scene => ({
      ...scene,
      description: scene.description.replace('monolithic database server', concept || 'cybernetic system core')
    }));
  }
}
