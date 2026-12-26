import React, { useState } from "react";
import { X, Sparkles, RefreshCw, Palette, Image as ImageIcon, Download } from "lucide-react";
import { jsjFetch } from "../../utils/api";

interface ChatImageStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onImageGenerated: (imageUrl: string, prompt: string) => void;
}

export default function ChatImageStudioModal({
  isOpen,
  onClose,
  theme,
  onImageGenerated
}: ChatImageStudioModalProps) {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("photorealistic 8K UHD, hyper-detailed");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);

    try {
      const fullPrompt = `${prompt.trim()}, ${style}, cinematic lighting, masterpiece`;
      const res = await jsjFetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: fullPrompt,
          aspectRatio
        })
      });

      const data = await res.json();
      if (data.imageUrl) {
        onImageGenerated(data.imageUrl, prompt.trim());
        onClose();
      } else {
        setError(data.error || "Failed to generate image. Please try again.");
      }
    } catch (err: any) {
      setError(err.message || "Network error generating image");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className={`w-full max-w-md rounded-3xl border p-5 shadow-2xl space-y-4 ${
        theme === "dark" ? "bg-[#0B0F14] border-slate-800 text-[#F5F7FA]" : "bg-white border-zinc-200 text-slate-900"
      }`}>
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-black">
              <Palette className="w-4 h-4" />
            </div>
            <h3 className="font-extrabold text-sm tracking-tight">AI Image Creator</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="text-slate-400 font-bold block mb-1">Image Prompt (विवरण लिखें):</label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Royal sovereign palace in neon electric cyan lighting, ultra realistic..."
              className={`w-full p-2.5 rounded-xl border outline-none text-xs ${
                theme === "dark" ? "bg-[#151B23] border-slate-800 text-white focus:border-[#00D4FF]" : "bg-zinc-100 border-zinc-300 text-slate-900"
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-slate-400 font-bold block mb-1">Style Preset:</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className={`w-full p-2 rounded-xl border outline-none text-xs ${
                  theme === "dark" ? "bg-[#151B23] border-slate-800 text-white" : "bg-zinc-100 border-zinc-300 text-slate-900"
                }`}
              >
                <option value="photorealistic 8K UHD, hyper-detailed">Realistic 8K Photo</option>
                <option value="futuristic cyberpunk neon, high-tech">Cyberpunk Neon</option>
                <option value="minimalist modern vector logo design">Minimalist Vector Logo</option>
                <option value="cinematic fantasy digital oil painting">Cinematic Fantasy</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 font-bold block mb-1">Aspect Ratio:</label>
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className={`w-full p-2 rounded-xl border outline-none text-xs ${
                  theme === "dark" ? "bg-[#151B23] border-slate-800 text-white" : "bg-zinc-100 border-zinc-300 text-slate-900"
                }`}
              >
                <option value="1:1">1:1 Square</option>
                <option value="16:9">16:9 Landscape</option>
                <option value="9:16">9:16 Portrait</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="text-rose-400 text-[11px] font-mono">{error}</p>
          )}

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-[#00D4FF] text-slate-950 font-black text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md shadow-cyan-500/20 active:scale-98"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Generating Artwork...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Generate Image Now</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
