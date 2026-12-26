import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Upload, 
  Wand2, 
  Download, 
  RotateCcw, 
  Maximize2, 
  X, 
  Image as ImageIcon, 
  Sliders, 
  Layers, 
  Eraser, 
  RefreshCw 
} from 'lucide-react';
import { imageStudio } from '../../v111/ImageStudio';
import { ImageHistoryRecord, ImageStudioOperation } from '../../v111/types';
import { performanceManager } from '../../v111/PerformanceManager';

interface V111ImageStudioProps {
  theme?: 'dark' | 'light';
}

export const V111ImageStudio: React.FC<V111ImageStudioProps> = ({
  theme = 'dark'
}) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [selectedOperation, setSelectedOperation] = useState<ImageStudioOperation>('TEXT_TO_IMAGE');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(imageStudio.getActiveImage());
  const [originalImage, setOriginalImage] = useState<string | null>(imageStudio.getOriginalImage());
  const [history, setHistory] = useState<ImageHistoryRecord[]>(imageStudio.getHistory());
  const [fullscreenUrl, setFullscreenUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setActiveImage(imageStudio.getActiveImage());
    setOriginalImage(imageStudio.getOriginalImage());
    setHistory(imageStudio.getHistory());
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim() || isProcessing) return;
    setIsProcessing(true);
    setStatusMessage('Synthesizing image with Imagen 3.0...');

    try {
      const url = await imageStudio.generateImage(prompt.trim(), { aspectRatio });
      setActiveImage(url);
      setOriginalImage(url);
      setHistory(imageStudio.getHistory());
      setStatusMessage('Generation completed successfully.');
    } catch (err: any) {
      setStatusMessage(`Error: ${err?.message || 'Failed to generate image'}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApplyEdit = async (op: ImageStudioOperation, customPrompt?: string) => {
    if (!activeImage || isProcessing) return;
    setIsProcessing(true);
    setStatusMessage(`Applying ${op.replace(/_/g, ' ')}...`);

    try {
      const promptToUse = customPrompt || prompt || 'Refine and enhance image';
      const resultingUrl = await imageStudio.editImage(op, promptToUse, activeImage);
      setActiveImage(resultingUrl);
      setHistory(imageStudio.getHistory());
      setStatusMessage('Edit completed.');
    } catch (err: any) {
      setStatusMessage(`Edit Error: ${err?.message || 'Processing failed'}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await performanceManager.compressImage(file, 1024, 1024, 0.85);
      imageStudio.setOriginalImage(base64);
      setActiveImage(base64);
      setOriginalImage(base64);
      setHistory(imageStudio.getHistory());
      setStatusMessage('Image uploaded and set as original canvas.');
    }
  };

  const handleResetToOriginal = () => {
    const orig = imageStudio.resetToOriginal();
    setActiveImage(orig);
    setStatusMessage('Reverted canvas to original image.');
  };

  const handleDownload = () => {
    if (!activeImage) return;
    const a = document.createElement('a');
    a.href = activeImage;
    a.download = `jsj_ai_image_${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className={`p-4 md:p-6 space-y-6 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
      
      {/* 1. Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h1 className="text-xl md:text-2xl font-black tracking-tight">JSJ Image Studio V111</h1>
          </div>
          <p className="text-xs text-slate-400">
            High-fidelity neural image generation, HD upscaling, background removal, and non-destructive historical editing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleUploadImage} 
            accept="image/*" 
            className="hidden" 
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors ${
              theme === 'dark' ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-300 hover:bg-slate-100 shadow-sm'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Base Image</span>
          </button>
        </div>
      </div>

      {/* 2. Main Studio Canvas & Control Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Generation & Transform Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Prompt Box */}
          <div className={`p-4 rounded-2xl border space-y-3 ${
            theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Wand2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Prompt & Creative Direction</span>
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to generate or how you want to modify the current image..."
              rows={3}
              className={`w-full p-3 rounded-xl text-xs sm:text-sm border resize-none focus:outline-none transition-all ${
                theme === 'dark' 
                  ? 'bg-slate-950 border-slate-800 focus:border-amber-400 text-slate-100' 
                  : 'bg-slate-50 border-slate-300 focus:border-amber-400 text-slate-900'
              }`}
            />

            {/* Aspect Ratio Selector */}
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-400 font-semibold">Aspect Ratio:</span>
              <div className="flex gap-1.5">
                {['1:1', '16:9', '9:16', '4:3'].map(ratio => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`px-2.5 py-1 rounded-lg font-mono font-bold transition-all ${
                      aspectRatio === ratio 
                        ? 'bg-amber-400 text-slate-950 shadow-sm' 
                        : theme === 'dark' ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={!prompt.trim() || isProcessing}
              className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                !prompt.trim() || isProcessing 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 hover:scale-102 shadow-lg shadow-amber-500/20'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{isProcessing ? 'Generating Image...' : 'Generate New Image'}</span>
            </button>
          </div>

          {/* Transform & Modification Studio Actions */}
          {activeImage && (
            <div className={`p-4 rounded-2xl border space-y-3 ${
              theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                <span>Image Modifications (V111 Studio)</span>
              </span>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleApplyEdit('IMAGE_TO_HD')}
                  disabled={isProcessing}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    theme === 'dark' 
                      ? 'bg-slate-800/80 border-slate-700 hover:bg-indigo-950/60 hover:border-indigo-400' 
                      : 'bg-slate-50 border-slate-200 hover:bg-indigo-50 hover:border-indigo-400'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>HD Upscale</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleApplyEdit('BACKGROUND_REMOVE', 'Isolate subject on a clean transparent or solid background')}
                  disabled={isProcessing}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    theme === 'dark' 
                      ? 'bg-slate-800/80 border-slate-700 hover:bg-teal-950/60 hover:border-teal-400' 
                      : 'bg-slate-50 border-slate-200 hover:bg-teal-50 hover:border-teal-400'
                  }`}
                >
                  <Eraser className="w-3.5 h-3.5 text-teal-400" />
                  <span>Remove BG</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleApplyEdit('IMAGE_VARIATIONS')}
                  disabled={isProcessing}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    theme === 'dark' 
                      ? 'bg-slate-800/80 border-slate-700 hover:bg-amber-950/60 hover:border-amber-400' 
                      : 'bg-slate-50 border-slate-200 hover:bg-amber-50 hover:border-amber-400'
                  }`}
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                  <span>Variations</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleApplyEdit('STYLE_CHANGE', prompt || 'Cinematic anime style')}
                  disabled={isProcessing}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    theme === 'dark' 
                      ? 'bg-slate-800/80 border-slate-700 hover:bg-purple-950/60 hover:border-purple-400' 
                      : 'bg-slate-50 border-slate-200 hover:bg-purple-50 hover:border-purple-400'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-purple-400" />
                  <span>Change Style</span>
                </button>
              </div>

              {originalImage && originalImage !== activeImage && (
                <button
                  type="button"
                  onClick={handleResetToOriginal}
                  className="w-full py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white flex items-center justify-center gap-1.5 border border-slate-800 hover:bg-slate-800 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Original Base Image</span>
                </button>
              )}
            </div>
          )}

          {statusMessage && (
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 font-mono">
              {statusMessage}
            </div>
          )}
        </div>

        {/* Right Column: Active Canvas Preview & History (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Main Canvas Card */}
          <div className={`rounded-2xl border p-4 flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden ${
            theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            {activeImage ? (
              <div className="relative group max-w-full">
                <img 
                  src={activeImage} 
                  alt="Active Studio Canvas" 
                  className="max-h-[420px] w-auto object-contain rounded-xl shadow-2xl border border-slate-800"
                />

                {/* Floating Toolbar on Canvas */}
                <div className="absolute top-3 right-3 flex gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => setFullscreenUrl(activeImage)}
                    className="p-2 rounded-lg bg-black/60 backdrop-blur-md text-white hover:bg-black/80"
                    title="Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="p-2 rounded-lg bg-black/60 backdrop-blur-md text-white hover:bg-black/80"
                    title="Download Image"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-3 p-6 text-slate-500">
                <ImageIcon className="w-12 h-12 mx-auto text-slate-600" />
                <p className="text-xs max-w-xs">No active image in canvas. Generate with a prompt or upload an existing photo to start editing.</p>
              </div>
            )}
          </div>

          {/* Image History Filmstrip */}
          {history.length > 0 && (
            <div className={`p-4 rounded-2xl border space-y-2 ${
              theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Studio History ({history.length} iterations)
              </span>
              <div className="flex gap-2 overflow-x-auto pb-1 pt-1">
                {history.map(item => (
                  <div
                    key={item.id}
                    onClick={() => setActiveImage(item.url)}
                    className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all hover:scale-105 ${
                      activeImage === item.url ? 'border-amber-400 scale-102' : 'border-slate-700 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={item.url} alt={item.prompt} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Fullscreen Modal */}
      {fullscreenUrl && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setFullscreenUrl(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-white hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
          <img src={fullscreenUrl} alt="Fullscreen View" className="max-w-full max-h-[90vh] object-contain rounded-xl" />
        </div>
      )}

    </div>
  );
};
