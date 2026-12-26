import React, { useState, useRef, useEffect } from "react";
import { 
  Paperclip, Mic, Send, X, Image as ImageIcon, FileText, 
  Globe, Sparkles, MicOff, AlertCircle, Square
} from "lucide-react";

interface ChatInputBarProps {
  theme: "dark" | "light";
  onSendMessage: (text: string, options?: { attachedImage?: string | null; attachedDoc?: { name: string; content: string } | null; webSearch?: boolean }) => void;
  disabled?: boolean;
  onOpenImageModal?: () => void;
  onStopGenerating?: () => void;
  isAiResponding?: boolean;
}

export default function ChatInputBar({
  theme,
  onSendMessage,
  disabled = false,
  onOpenImageModal,
  onStopGenerating,
  isAiResponding = false
}: ChatInputBarProps) {
  const [inputText, setInputText] = useState("");
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [attachedDoc, setAttachedDoc] = useState<{ name: string; content: string } | null>(null);
  const [webSearchEnabled, setWebSearchEnabled] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const silenceTimeoutRef = useRef<any>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [inputText]);

  const micVerifiedRef = useRef<boolean>(false);

  // Speech Recognition setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript) {
          setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
          
          // Speech timeout: auto-finalize after 7 seconds of inactivity
          if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
          silenceTimeoutRef.current = setTimeout(() => {
            try { recognition.stop(); } catch {}
            setIsRecording(false);
          }, 7000);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn("Voice input error:", event.error);
        setIsRecording(false);
        if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);

        const inIframe = (() => {
          try {
            return window.self !== window.top;
          } catch {
            return true;
          }
        })();

        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          if (micVerifiedRef.current) {
            setVoiceError(
              inIframe
                ? `Browser mic is Allowed, but Chrome Web Speech recognition (${event.error}) is restricted by the preview iframe host. Open in a standalone tab or type below.`
                : `Browser mic is Allowed, but Chrome SpeechRecognition (${event.error}) is unavailable.`
            );
          } else {
            setVoiceError(
              inIframe
                ? "Microphone blocked by preview iframe policy or browser site settings. Open in a standalone tab or type below."
                : "Microphone permission denied. Allow microphone in Chrome site settings and tap again."
            );
          }
        } else if (event.error === "no-speech") {
          // No speech detected - recovered gracefully
          setVoiceError(null);
        } else if (event.error === "audio-capture") {
          setVoiceError("Microphone not detected or busy in another app. Please verify audio input.");
        } else {
          setVoiceError(`Voice input issue (${event.error}). Retrying available.`);
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
        if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleVoiceRecording = async () => {
    if (!recognitionRef.current) {
      setVoiceError("Voice recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    if (isRecording) {
      if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      setVoiceError(null);
      if (typeof window !== "undefined" && !window.isSecureContext) {
        setVoiceError("Microphone access requires HTTPS (secure context).");
        return;
      }

      const inIframe = typeof window !== "undefined" && (() => {
        try {
          return window.self !== window.top;
        } catch {
          return true;
        }
      })();

      micVerifiedRef.current = false;
      if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach(t => t.stop());
          micVerifiedRef.current = true;
        } catch (err: any) {
          const name = err?.name || "";
          if (name === "NotFoundError" || name === "DevicesNotFoundError") {
            setVoiceError("No microphone device detected.");
            return;
          }
          if (name === "NotReadableError" || name === "TrackStartError") {
            setVoiceError("Microphone is busy in another tab or application.");
            return;
          }
          setVoiceError(
            inIframe && name === "SecurityError"
              ? "Microphone blocked by parent preview iframe Permissions-Policy. Open in a standalone tab."
              : "Microphone permission denied. Allow microphone in Chrome site settings and try again."
          );
          return;
        }
      }

      try {
        recognitionRef.current.start();
        setIsRecording(true);
        // Initial timeout if user doesn't speak within 10s
        if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
        silenceTimeoutRef.current = setTimeout(() => {
          try { recognitionRef.current.stop(); } catch {}
          setIsRecording(false);
        }, 10000);
      } catch (err: any) {
        setIsRecording(false);
        setVoiceError(err?.message || "Failed to start SpeechRecognition.");
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAttachedImage(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAttachedDoc({
          name: file.name,
          content: (ev.target?.result as string) || ""
        });
      };
      reader.readAsText(file);
    }
    // reset input
    e.target.value = "";
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed && !attachedImage && !attachedDoc) return;

    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }

    onSendMessage(trimmed, {
      attachedImage,
      attachedDoc,
      webSearch: webSearchEnabled
    });

    // Reset inputs
    setInputText("");
    setAttachedImage(null);
    setAttachedDoc(null);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSubmit = (inputText.trim().length > 0 || !!attachedImage || !!attachedDoc) && !disabled;

  return (
    <div className={`p-3 sm:p-4 border-t transition-colors ${
      theme === "dark" 
        ? "bg-[#0B0F14]/95 border-slate-800/80" 
        : "bg-white/95 border-zinc-200"
    }`}>
      <div className="max-w-3xl mx-auto space-y-2">
        {/* Attachment Previews */}
        {(attachedImage || attachedDoc) && (
          <div className="flex items-center gap-2 pb-1 overflow-x-auto">
            {attachedImage && (
              <div className="relative group w-16 h-16 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shrink-0">
                <img
                  src={attachedImage}
                  alt="Attachment"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setAttachedImage(null)}
                  className="absolute top-1 right-1 p-0.5 rounded-full bg-black/80 hover:bg-black text-white text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {attachedDoc && (
              <div className={`p-2.5 rounded-xl border flex items-center gap-2 text-xs font-semibold shrink-0 ${
                theme === "dark" 
                  ? "bg-[#151B23] border-slate-700 text-[#00D4FF]" 
                  : "bg-zinc-100 border-zinc-300 text-cyan-800"
              }`}>
                <FileText className="w-4 h-4" />
                <span className="truncate max-w-[160px]">{attachedDoc.name}</span>
                <button
                  type="button"
                  onClick={() => setAttachedDoc(null)}
                  className="text-slate-400 hover:text-rose-400 ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Voice error notice if any */}
        {voiceError && (
          <div className="text-[11px] text-rose-400 flex items-center gap-1.5 px-2">
            <AlertCircle className="w-3 h-3" />
            <span>{voiceError}</span>
          </div>
        )}

        {/* Main Rounded Input Box Container */}
        <div className={`relative flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-2xl sm:rounded-full border transition-all ${
          theme === "dark"
            ? "bg-[#151B23] border-slate-800/90 focus-within:border-[#00D4FF]/70 focus-within:shadow-[0_0_20px_rgba(0,212,255,0.15)]"
            : "bg-zinc-100 border-zinc-300 focus-within:border-cyan-500 focus-within:shadow-[0_0_15px_rgba(6,182,212,0.12)]"
        }`}>
          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept="image/*,.pdf,.txt,.json,.js,.ts,.csv"
            className="hidden"
          />

          {/* 📎 Attachment Button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={`p-2 rounded-full transition-all cursor-pointer ${
              theme === "dark"
                ? "text-slate-400 hover:text-[#00D4FF] hover:bg-slate-800"
                : "text-slate-500 hover:text-cyan-600 hover:bg-zinc-200"
            }`}
            title="Attach Image or Document (📎)"
          >
            <Paperclip className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Textarea Input */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask JSJ anything..."
            disabled={disabled}
            className={`flex-1 max-h-36 py-2 px-1 text-xs sm:text-sm bg-transparent outline-none resize-none scrollbar-none leading-relaxed ${
              theme === "dark" 
                ? "text-[#F5F7FA] placeholder-slate-500" 
                : "text-slate-900 placeholder-zinc-400"
            }`}
          />

          {/* 🎤 Voice Input Button */}
          <button
            type="button"
            onClick={toggleVoiceRecording}
            className={`p-2 rounded-full transition-all cursor-pointer relative ${
              isRecording
                ? "bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/30"
                : theme === "dark"
                  ? "text-slate-400 hover:text-[#00D4FF] hover:bg-slate-800"
                  : "text-slate-500 hover:text-cyan-600 hover:bg-zinc-200"
            }`}
            title={isRecording ? "Listening... (Click to stop)" : "Start Voice Input (🎤)"}
          >
            {isRecording ? <MicOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Mic className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>

          {/* Stop / Send Button */}
          {isAiResponding && onStopGenerating ? (
            <button
              type="button"
              onClick={onStopGenerating}
              className="px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-rose-950/30 active:scale-95 cursor-pointer text-xs"
              title="Stop AI Generation"
            >
              <Square className="w-3 h-3 fill-current" />
              <span className="hidden sm:inline">Stop</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSubmit()}
              disabled={!canSubmit}
              className={`p-2 sm:p-2.5 rounded-full transition-all flex items-center justify-center cursor-pointer ${
                canSubmit
                  ? "bg-gradient-to-r from-[#00D4FF] to-cyan-400 text-slate-950 shadow-md shadow-cyan-500/25 hover:scale-105 active:scale-95"
                  : "bg-slate-800 text-slate-500 opacity-40 cursor-not-allowed"
              }`}
              title="Send Message (Enter)"
            >
              <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
            </button>
          )}
        </div>

        {/* Quick Option Pills Bar */}
        <div className="flex items-center justify-between px-2 text-[10px] text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setWebSearchEnabled(!webSearchEnabled)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                webSearchEnabled
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400 font-bold"
                  : "border-slate-800/80 hover:border-slate-700 text-slate-400"
              }`}
            >
              <Globe className="w-3 h-3 text-emerald-400" />
              <span>Web Search</span>
            </button>

            {onOpenImageModal && (
              <button
                type="button"
                onClick={onOpenImageModal}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-800/80 hover:border-purple-500/40 hover:text-purple-300 text-slate-400 transition-all cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span>Image Studio</span>
              </button>
            )}
          </div>

          <span className="hidden sm:inline font-mono opacity-60">
            Shift + Enter for new line
          </span>
        </div>
      </div>
    </div>
  );
}
