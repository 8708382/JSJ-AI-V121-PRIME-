import React, { useState } from "react";
import { 
  Code, FileCode, Terminal, Download, Copy, Check, 
  Sparkles, Layers, ShieldCheck, Search, RefreshCw, Eye
} from "lucide-react";
import { ANDROID_V110_FILES } from "../../data/v110AndroidCode";
import { AndroidProjectFile } from "../../types/v110";

interface DeveloperExplorerProps {
  theme: "light" | "dark";
  onShowToast: (msg: string) => void;
}

export default function DeveloperExplorer({
  theme,
  onShowToast
}: DeveloperExplorerProps) {
  const [selectedFile, setSelectedFile] = useState<AndroidProjectFile>(ANDROID_V110_FILES[0]);
  const [copiedFile, setCopiedFile] = useState(false);
  const [logFilter, setLogFilter] = useState<string>("ALL");
  const [runtimeLogs, setRuntimeLogs] = useState<{
    id: string;
    level: "INFO" | "DEBUG" | "WARN" | "INTENT";
    tag: string;
    message: string;
    time: string;
  }[]>([
    { id: "l1", level: "INFO", tag: "JSJ_BOOT", message: "Sovereign AI OS v110 core engine initialized (Pid: 3479).", time: "01:23:01.102" },
    { id: "l2", level: "DEBUG", tag: "WAKE_WORD", message: "WakeWordService started with confidence threshold: 0.85.", time: "01:23:01.240" },
    { id: "l3", level: "INTENT", tag: "ROUTER_2.0", message: "SmartAIRouter compiled 14 intent rules & 6 agent workers.", time: "01:23:01.310" },
    { id: "l4", level: "INFO", tag: "MEMORY_VAULT", message: "MasterKey AES256_GCM encrypted keystore mounted (4 blocks).", time: "01:23:01.390" },
    { id: "l5", level: "INFO", tag: "TELECOM_SERVICE", message: "Direct Calling Intent Bridge registered with telecom manager.", time: "01:23:01.450" }
  ]);

  const handleExportAllZip = () => {
    const bundle = ANDROID_V110_FILES.map((f) => `// ================= ${f.name} (${f.path}) =================\n${f.code}\n\n`).join("\n");
    const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(bundle);
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "JSJ_AI_v110_Android_Studio_Source_Bundle.kt");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onShowToast("Android Kotlin source bundle exported!");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" 
          ? "bg-slate-900/90 border-slate-800 text-slate-100" 
          : "bg-white border-zinc-200 text-zinc-900 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 font-black shadow-md">
              <Code className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">Developer Module Explorer</h3>
                <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Android Studio Ready
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Inspect native Kotlin services, Android manifest, intent routers, and live debug logs.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportAllZip}
              className="px-3.5 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 flex items-center gap-1.5 shadow"
            >
              <Download className="w-4 h-4" />
              <span>Export Android Modules</span>
            </button>
          </div>
        </div>
      </div>

      {/* Code Inspector & File List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Files Explorer Navigation */}
        <div className={`p-4 rounded-2xl border ${
          theme === "dark" ? "bg-slate-900/60 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Project Files ({ANDROID_V110_FILES.length})</span>
            <span className="text-[10px] font-mono text-amber-400">Kotlin 2.0 / Compose</span>
          </div>

          <div className="space-y-1.5">
            {ANDROID_V110_FILES.map((file) => {
              const isSelected = selectedFile.name === file.name;
              return (
                <div
                  key={file.name}
                  onClick={() => setSelectedFile(file)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? "bg-slate-900 border-amber-400 text-slate-100 shadow-md"
                      : "bg-slate-950/40 hover:bg-slate-900 border-slate-850 text-slate-400"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs flex items-center gap-1.5">
                      <FileCode className={`w-3.5 h-3.5 ${isSelected ? "text-amber-400" : "text-slate-500"}`} />
                      {file.name}
                    </span>
                    <span className="text-[9px] font-mono px-1 rounded bg-slate-800 text-slate-400">
                      {file.language.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{file.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Code Viewer */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 rounded-t-2xl border-t border-x border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-mono text-slate-300">{selectedFile.path}</span>
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText(selectedFile.code);
                setCopiedFile(true);
                setTimeout(() => setCopiedFile(false), 2000);
                onShowToast(`${selectedFile.name} copied!`);
              }}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200"
            >
              {copiedFile ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedFile ? "Copied" : "Copy Code"}</span>
            </button>
          </div>

          <div className="p-4 bg-slate-950/90 rounded-b-2xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto max-h-[420px] overflow-y-auto whitespace-pre leading-relaxed">
            {selectedFile.code}
          </div>
        </div>
      </div>

      {/* Live LogCat & Debug Terminal */}
      <div className={`p-4 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/60 border-slate-800" : "bg-white border-zinc-200"
      }`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Live OS Telemetry & LogCat Console</span>
          </div>

          <div className="flex gap-1.5">
            {["ALL", "INFO", "DEBUG", "INTENT"].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLogFilter(lvl)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  logFilter === lvl ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-400"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1 bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[11px] max-h-40 overflow-y-auto">
          {runtimeLogs
            .filter((l) => logFilter === "ALL" || l.level === logFilter)
            .map((log) => (
              <div key={log.id} className="flex items-start gap-2 text-slate-300">
                <span className="text-slate-500">{log.time}</span>
                <span className={`font-bold px-1 rounded text-[9px] ${
                  log.level === "INTENT" ? "bg-amber-500/20 text-amber-300" :
                  log.level === "DEBUG" ? "bg-cyan-500/20 text-cyan-300" : "bg-emerald-500/20 text-emerald-300"
                }`}>
                  [{log.level}]
                </span>
                <span className="text-slate-400">[{log.tag}]:</span>
                <span>{log.message}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
