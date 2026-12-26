export type TransitionStyle = 'crossfade' | 'dipToBlack' | 'whipPan' | 'morph-warp' | 'cyber-glitch';

export interface TransitionDescriptor {
  style: TransitionStyle;
  durationMs: number;
  easingCurve: string;
  compiledOverlayShader: string;
}

export class TransitionBuilder {
  build(style: TransitionStyle, durationMs: number = 800): TransitionDescriptor {
    let easingCurve = 'cubic-bezier(0.42, 0, 0.58, 1)'; // standard ease-in-out
    let compiledOverlayShader = '';

    switch (style) {
      case 'crossfade':
        compiledOverlayShader = `
          uniform float progress;
          void main() {
            vec4 colA = texture2D(u_sceneA, uv);
            vec4 colB = texture2D(u_sceneB, uv);
            gl_FragColor = mix(colA, colB, progress);
          }
        `.trim();
        break;
      case 'dipToBlack':
        easingCurve = 'cubic-bezier(0.25, 0.1, 0.25, 1)';
        compiledOverlayShader = `
          uniform float progress;
          void main() {
            vec4 colA = texture2D(u_sceneA, uv);
            vec4 colB = texture2D(u_sceneB, uv);
            float intensity = 1.0 - abs(progress - 0.5) * 2.0;
            gl_FragColor = mix(mix(colA, colB, step(0.5, progress)), vec4(0.0,0.0,0.0,1.0), intensity);
          }
        `.trim();
        break;
      case 'whipPan':
        easingCurve = 'cubic-bezier(0.15, 0.85, 0.35, 1)';
        compiledOverlayShader = `
          uniform float progress;
          void main() {
            float offset = progress * u_screenWidth;
            gl_FragColor = texture2D(progress < 0.5 ? u_sceneA : u_sceneB, uv + vec2(offset, 0.0));
          }
        `.trim();
        break;
      case 'morph-warp':
        compiledOverlayShader = `
          uniform float progress;
          void main() {
            vec2 displacement = texture2D(u_noiseMap, uv).rg * 0.1 * sin(progress * 3.14);
            gl_FragColor = mix(texture2D(u_sceneA, uv + displacement), texture2D(u_sceneB, uv - displacement), progress);
          }
        `.trim();
        break;
      case 'cyber-glitch':
        easingCurve = 'steps(10)';
        compiledOverlayShader = `
          uniform float progress;
          void main() {
            float glitchLine = step(0.98, sin(uv.y * 30.0 + progress * 100.0));
            vec4 col = mix(texture2D(u_sceneA, uv), texture2D(u_sceneB, uv), progress);
            gl_FragColor = col + vec4(glitchLine * 0.5, 0.0, glitchLine * 0.2, 0.0);
          }
        `.trim();
        break;
    }

    return {
      style,
      durationMs,
      easingCurve,
      compiledOverlayShader
    };
  }
}
