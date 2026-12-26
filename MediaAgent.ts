export interface MediaOutput {
  conceptPrompt: string;
  suggestedAspectRatio: "1:1" | "16:9" | "9:16";
  imageStyle: string;
  estimatedFrames: number;
  syntheticDownloadUrl: string;
}

export class MediaAgent {
  public readonly name = "MediaAgent";
  public readonly role = "Cinematic asset generation & Visual formatting";
  public readonly icon = "🎬";

  public async execute(creativeGoal: string): Promise<MediaOutput> {
    const goalLower = creativeGoal.toLowerCase();
    
    let prompt = "";
    let aspectRatio: MediaOutput["suggestedAspectRatio"] = "16:9";
    let style = "Hyperrealistic Cinematic 3D, warm lighting, volumetric smoke";
    let frames = 210; // ~7 seconds at 30 fps

    if (goalLower.includes("avatar")) {
      prompt = "Futuristic AI talking avatar entrepreneur profile, Indian origin face, professional blazer, neon cyan circuitry on backdrop, cinematic rim-lighting";
      aspectRatio = "1:1";
      style = "Cyberpunk digital photography, perfect detail rendering";
      frames = 120;
    } else if (goalLower.includes("logo") || goalLower.includes("graphic")) {
      prompt = "Luxurious minimalist vector logo, glowing copper-bronze orbits, centered on absolute deep obsidian black canvas";
      aspectRatio = "1:1";
      style = "Flat graphics, vector precision illustration";
      frames = 1;
    } else {
      prompt = `Cinematic rendering of ${creativeGoal}, heavy atmosphere, camera slowly tracking forward, 8k resolution details`;
      aspectRatio = "16:9";
      style = "Sleek production scale 3D CGI animation";
      frames = 150;
    }

    return {
      conceptPrompt: prompt,
      suggestedAspectRatio: aspectRatio,
      imageStyle: style,
      estimatedFrames: frames,
      syntheticDownloadUrl: `/api/assets/synth_asset_${Math.random().toString(36).substr(2, 5)}.mp4`
    };
  }
}
