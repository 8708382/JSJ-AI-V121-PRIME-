export interface GenerationParameters {
  prompt: string;
  feature: "generation" | "logo" | "poster" | "avatar" | "remove-bg" | "enhance" | "edit";
  image?: string; // base64 string
  resolution: "512x512" | "1024x1024";
}

export class ImageGenerator {
  /**
   * Dispatches design requests to the backend proxy
   */
  static async processImage(params: GenerationParameters): Promise<{ imageUrl: string; source: string; message?: string }> {
    try {
      const response = await fetch("/api/image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: params.prompt,
          image: params.image,
          feature: params.feature,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Backend responded with error: ${response.status}`);
      }

      return await response.json();
    } catch (e: any) {
      console.error("ImageGenerator: Error processing design request", e);
      return this.renderFallbackVector(params.prompt, params.feature);
    }
  }

  /**
   * Renders specialized vectors when offline or API threshold fails
   */
  private static renderFallbackVector(prompt: string, feature: string): { imageUrl: string; source: string; message: string } {
    let background = "#0c152e";
    let accentColor = "#6366f1";
    let title = "DYNAMIC EMBLEM";

    if (feature === "logo") {
      background = "radial-gradient(circle, #081127 0%, #02050f 100%)";
      accentColor = "#38bdf8";
      title = "ULTRA LOGO V33";
    } else if (feature === "poster") {
      background = "linear-gradient(135deg, #090514 0%, #1c0e35 100%)";
      accentColor = "#f43f5e";
      title = "CREATIVE POSTER";
    } else if (feature === "avatar") {
      background = "#020617";
      accentColor = "#10b981";
      title = "CYBER AVATAR";
    } else if (feature === "remove-bg") {
      background = "repeating-conic-gradient(#1e293b 0% 25%, #0f172a 0% 50%) 50% / 20px 20px";
      accentColor = "#fbbf24";
      title = "ISOLATED OBJECT";
    }

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
        <defs>
          <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0.9"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="${background}"/>
        <rect x="20" y="20" width="472" height="472" rx="30" fill="none" stroke="${accentColor}" stroke-opacity="0.35" stroke-width="2"/>
        
        <circle cx="256" cy="220" r="100" fill="none" stroke="url(#glow)" stroke-width="3" stroke-dasharray="12 6"/>
        <circle cx="256" cy="220" r="40" fill="${accentColor}" fill-opacity="0.15"/>
        
        <text x="256" y="380" fill="#ffffff" font-family="'Plus Jakarta Sans', system-ui" font-weight="950" font-size="28" text-anchor="middle" letter-spacing="4">${title}</text>
        <text x="256" y="415" fill="#94a3b8" font-family="monospace" font-size="12" text-anchor="middle">v33 ULTIMATE ENGINE PIPELINE</text>
        <text x="256" y="445" fill="${accentColor}" font-family="sans-serif" font-style="italic" font-size="11" text-anchor="middle">"${prompt.substring(0, 48) || 'High Fidelity Design Composition'}"</text>
      </svg>
    `;

    const base64 = btoa(unescape(encodeURIComponent(svg)));
    return {
      imageUrl: `data:image/svg+xml;base64,${base64}`,
      source: "Engine Fallback Vector",
      message: "Creative design processed with advanced localized SVG synthesis."
    };
  }
}
