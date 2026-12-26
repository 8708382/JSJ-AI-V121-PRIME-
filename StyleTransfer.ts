export type AestheticStyle = 'neo-cyberpunk' | 'vancouver-editorial' | 'oil-on-canvas' | 'pencil-sketch' | 'renaissance-vintage';

export class StyleTransfer {
  applyStyle(imageUrl: string, style: AestheticStyle, blendStrength: number = 0.85): { styledUrl: string; layerBlendLog: string } {
    const logs = `[StyleTransfer] Blending aesthetic ${style} with intensity ratio ${blendStrength * 100}% on visual layer.`;
    
    // Choose dynamic unsplash style overrides for mock visual representation
    let styledUrl = imageUrl;
    switch (style) {
      case 'neo-cyberpunk':
        styledUrl = 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=850&auto=format&fit=crop&q=80';
        break;
      case 'oil-on-canvas':
        styledUrl = 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=850&auto=format&fit=crop&q=80';
        break;
      case 'pencil-sketch':
        styledUrl = 'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=850&auto=format&fit=crop&q=80';
        break;
      case 'vancouver-editorial':
        styledUrl = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=850&auto=format&fit=crop&q=80';
        break;
      case 'renaissance-vintage':
        styledUrl = 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=850&auto=format&fit=crop&q=80';
        break;
    }

    return {
      styledUrl,
      layerBlendLog: logs
    };
  }
}
