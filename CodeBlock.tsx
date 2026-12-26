import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeBlockProps {
  language?: string;
  value: string;
  theme?: "dark" | "light";
}

export default function CodeBlock({ language, value, theme = "dark" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const detectedLanguage = (language || "code").replace(/^language-/, "");

  return (
    <div className={`my-3 rounded-xl overflow-hidden border transition-all ${
      theme === "dark" 
        ? "bg-[#0B0F14] border-slate-800/80 shadow-lg" 
        : "bg-slate-900 border-slate-700 shadow-md text-slate-100"
    }`}>
      {/* Header bar */}
      <div className="flex items-center justify-between px-3.5 py-1.5 bg-[#151B23]/90 border-b border-slate-800 text-[11px] font-mono">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Terminal className="w-3.5 h-3.5 text-[#00D4FF]" />
          <span className="uppercase font-semibold tracking-wider text-slate-300">
            {detectedLanguage}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-sans font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          title="Copy code to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-slate-400" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code body */}
      <pre className="p-3.5 text-[12px] font-mono leading-relaxed overflow-x-auto text-slate-100 scrollbar-thin">
        <code>{value}</code>
      </pre>
    </div>
  );
}
