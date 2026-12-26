import React, { useState, useEffect } from "react";
import { 
  Key, ShieldCheck, Check, AlertCircle, RefreshCw, 
  Trash2, Globe, Cpu, Zap, Eye, EyeOff, Plus, 
  Server, Sparkles, CheckCircle2, XCircle, ArrowRight
} from "lucide-react";
import { ClientProviderView, ProviderType } from "../../types";

interface AIProvidersSectionProps {
  theme: "dark" | "light";
  onProviderChange?: () => void;
}

const PRESET_CUSTOM_PROVIDERS = [
  {
    name: "DeepSeek AI",
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
    icon: "🐋"
  },
  {
    name: "Groq Cloud (Llama 3.3)",
    baseUrl: "https://api.groq.com/openai/v1",
    model: "llama-3.3-70b-versatile",
    icon: "⚡"
  },
  {
    name: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    model: "anthropic/claude-3.5-sonnet",
    icon: "🌐"
  },
  {
    name: "Together AI",
    baseUrl: "https://api.together.xyz/v1",
    model: "meta-llama/Llama-3-70b-chat-hf",
    icon: "🤝"
  },
  {
    name: "Local Ollama / LM Studio",
    baseUrl: "http://localhost:11434/v1",
    model: "llama3",
    icon: "💻"
  }
];

const GEMINI_MODELS = [
  { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash (Recommended - Fastest)" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro (Deep Reasoning)" },
  { id: "gemini-2.0-flash", name: "Gemini 2.0 Flash" },
  { id: "gemini-1.5-pro", name: "Gemini 1.5 Pro" }
];

const OPENAI_MODELS = [
  { id: "gpt-4o-mini", name: "GPT-4o Mini (Fast & Cost Efficient)" },
  { id: "gpt-4o", name: "GPT-4o (Flagship Omni Model)" },
  { id: "o1-mini", name: "o1 Mini (STEM Reasoning)" },
  { id: "o3-mini", name: "o3 Mini (High-Speed Reasoning)" },
  { id: "gpt-4-turbo", name: "GPT-4 Turbo" }
];

export default function AIProvidersSection({ theme, onProviderChange }: AIProvidersSectionProps) {
  const [providers, setProviders] = useState<ClientProviderView[]>([]);
  const [activeProviderId, setActiveProviderId] = useState<string>("gemini-default");
  const [serverDefaults, setServerDefaults] = useState<{ hasServerGemini: boolean; hasServerOpenAI: boolean }>({
    hasServerGemini: true,
    hasServerOpenAI: false
  });
  const [loading, setLoading] = useState(true);

  // Active edit/selection tab for providers
  const [selectedProviderType, setSelectedProviderType] = useState<ProviderType>("gemini");
  const [activeEditingProviderId, setActiveEditingProviderId] = useState<string>("gemini-default");

  // Form states for provider editing
  const [formName, setFormName] = useState("");
  const [formApiKey, setFormApiKey] = useState("");
  const [formBaseUrl, setFormBaseUrl] = useState("");
  const [formModel, setFormModel] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Testing status
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success?: boolean;
    message?: string;
    latencyMs?: number;
    modelUsed?: string;
    error?: string;
  } | null>(null);

  // Saving status
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Load providers from backend
  const fetchProviders = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/providers");
      if (!res.ok) throw new Error("Failed to fetch providers");
      const data = await res.json();
      setProviders(data.providers || []);
      setActiveProviderId(data.activeProviderId || "gemini-default");
      if (data.serverDefaults) {
        setServerDefaults(data.serverDefaults);
      }

      // Populate initial form from active provider
      const active = data.providers?.find((p: ClientProviderView) => p.id === (data.activeProviderId || "gemini-default")) || data.providers?.[0];
      if (active) {
        loadProviderIntoForm(active);
      }
    } catch (err: any) {
      console.error("[AIProvidersSection] Load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const loadProviderIntoForm = (provider: ClientProviderView) => {
    setActiveEditingProviderId(provider.id);
    setSelectedProviderType(provider.provider);
    setFormName(provider.name);
    setFormApiKey(""); // Keep input empty for security, masked key shown in placeholder/badge
    setFormBaseUrl(provider.baseUrl || "");
    setFormModel(provider.model);
    setTestResult(null);
    setSaveMessage(null);
    setShowPassword(false);
  };

  const handleSelectProviderType = (type: ProviderType) => {
    setSelectedProviderType(type);
    setTestResult(null);
    setSaveMessage(null);

    // Look for an existing provider of this type
    const existing = providers.find(p => p.provider === type);
    if (existing) {
      loadProviderIntoForm(existing);
    } else {
      // Setup new custom provider form
      setActiveEditingProviderId(`custom-${Date.now()}`);
      if (type === "gemini") {
        setFormName("Google Gemini");
        setFormModel("gemini-2.5-flash");
        setFormBaseUrl("");
      } else if (type === "openai") {
        setFormName("OpenAI Official");
        setFormModel("gpt-4o-mini");
        setFormBaseUrl("https://api.openai.com/v1");
      } else {
        setFormName("Custom OpenAI Provider");
        setFormModel("deepseek-chat");
        setFormBaseUrl("https://api.deepseek.com/v1");
      }
      setFormApiKey("");
    }
  };

  // Test Connection handler
  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/providers/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: selectedProviderType,
          providerId: activeEditingProviderId,
          apiKey: formApiKey.trim() || undefined,
          baseUrl: formBaseUrl.trim() || undefined,
          model: formModel.trim() || undefined
        })
      });

      const data = await res.json();
      setTestResult(data);
      // Refresh provider status
      fetchProviders();
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || "Connection test failed",
        error: err.message
      });
    } finally {
      setIsTesting(false);
    }
  };

  // Save Provider handler
  const handleSaveProvider = async (setAsDefault = false) => {
    setIsSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch("/api/providers/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: activeEditingProviderId,
          provider: selectedProviderType,
          name: formName.trim() || `${selectedProviderType.toUpperCase()} Engine`,
          apiKey: formApiKey.trim() || undefined,
          baseUrl: formBaseUrl.trim() || undefined,
          model: formModel.trim(),
          isDefault: setAsDefault || activeProviderId === activeEditingProviderId
        })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Save failed");
      }

      const data = await res.json();
      setSaveMessage("Provider configuration securely stored in server vault!");
      setFormApiKey(""); // clear raw key input after saving

      await fetchProviders();
      if (onProviderChange) onProviderChange();
      setTimeout(() => setSaveMessage(null), 3000);
    } catch (err: any) {
      alert("Failed to save provider: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Set as Active Default Provider
  const handleSetActiveDefault = async (id: string) => {
    try {
      const res = await fetch("/api/providers/select", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        setActiveProviderId(id);
        await fetchProviders();
        if (onProviderChange) onProviderChange();
      }
    } catch (e) {
      console.error("Failed to set active provider:", e);
    }
  };

  // Delete Custom Provider
  const handleDeleteProvider = async (id: string) => {
    if (!confirm("Are you sure you want to remove this provider configuration?")) return;
    try {
      const res = await fetch(`/api/providers/${id}`, { method: "DELETE" });
      if (res.ok) {
        await fetchProviders();
        if (onProviderChange) onProviderChange();
      }
    } catch (e) {
      console.error("Failed to delete provider:", e);
    }
  };

  const currentProviderConfig = providers.find(p => p.id === activeEditingProviderId);

  return (
    <div className="space-y-5 animate-fadeIn text-left">
      {/* Top Banner: Security Vault Badge */}
      <div className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
        theme === "dark"
          ? "bg-[#121A24] border-cyan-500/30 text-cyan-200"
          : "bg-cyan-50/80 border-cyan-200 text-cyan-900"
      }`}>
        <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="space-y-0.5 text-xs">
          <h4 className="font-extrabold text-sm tracking-tight flex items-center gap-1.5 text-cyan-400">
            <span>Autonomous AI Provider & Key Vault</span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 border border-cyan-500/40 uppercase">
              AES-256
            </span>
          </h4>
          <p className="text-[11px] leading-relaxed opacity-90">
            API keys are encrypted in the server-side vault and never exposed in client-side code. Saved keys are masked (e.g. <code className="font-mono bg-black/20 px-1 rounded">sk-••••••••ABCD</code>).
          </p>
        </div>
      </div>

      {/* 1. Provider Selection Tabs */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#00D4FF]" />
            1. Select AI Provider Platform
          </span>
          <span className="text-[10px] text-cyan-400 font-mono font-normal">
            Active Default: {providers.find(p => p.id === activeProviderId)?.name || "Gemini"}
          </span>
        </label>

        <div className="grid grid-cols-3 gap-2">
          {/* Google Gemini */}
          <button
            type="button"
            onClick={() => handleSelectProviderType("gemini")}
            className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer text-center ${
              selectedProviderType === "gemini"
                ? "bg-[#00D4FF]/15 border-[#00D4FF] text-white shadow-lg shadow-cyan-500/10 ring-1 ring-[#00D4FF]/40"
                : theme === "dark"
                  ? "bg-[#151B23] border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  : "bg-zinc-100 border-zinc-200 text-slate-600 hover:border-zinc-300"
            }`}
          >
            <div className="w-7 h-7 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-black text-xs">
              ✨
            </div>
            <span className="font-extrabold text-xs">Google Gemini</span>
            <span className="text-[9px] text-slate-400">Flash & Pro</span>
          </button>

          {/* OpenAI */}
          <button
            type="button"
            onClick={() => handleSelectProviderType("openai")}
            className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer text-center ${
              selectedProviderType === "openai"
                ? "bg-[#00D4FF]/15 border-[#00D4FF] text-white shadow-lg shadow-cyan-500/10 ring-1 ring-[#00D4FF]/40"
                : theme === "dark"
                  ? "bg-[#151B23] border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  : "bg-zinc-100 border-zinc-200 text-slate-600 hover:border-zinc-300"
            }`}
          >
            <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-xs">
              🟢
            </div>
            <span className="font-extrabold text-xs">OpenAI</span>
            <span className="text-[9px] text-slate-400">GPT-4o & o1</span>
          </button>

          {/* Custom OpenAI-Compatible */}
          <button
            type="button"
            onClick={() => handleSelectProviderType("custom")}
            className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer text-center ${
              selectedProviderType === "custom"
                ? "bg-[#00D4FF]/15 border-[#00D4FF] text-white shadow-lg shadow-cyan-500/10 ring-1 ring-[#00D4FF]/40"
                : theme === "dark"
                  ? "bg-[#151B23] border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  : "bg-zinc-100 border-zinc-200 text-slate-600 hover:border-zinc-300"
            }`}
          >
            <div className="w-7 h-7 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-black text-xs">
              ⚡
            </div>
            <span className="font-extrabold text-xs">Custom Provider</span>
            <span className="text-[9px] text-slate-400">DeepSeek / Groq / Ollama</span>
          </button>
        </div>
      </div>

      {/* 2. Provider Quick Switcher & List */}
      {providers.length > 0 && (
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Saved Configured Instances
          </span>
          <div className="flex flex-wrap gap-2">
            {providers.map((p) => {
              const isActiveDefault = p.id === activeProviderId;
              const isSelectedForEdit = p.id === activeEditingProviderId;
              return (
                <div
                  key={p.id}
                  onClick={() => loadProviderIntoForm(p)}
                  className={`px-3 py-2 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                    isSelectedForEdit
                      ? "bg-[#00D4FF]/20 border-[#00D4FF] text-white ring-1 ring-[#00D4FF]"
                      : theme === "dark"
                        ? "bg-[#151B23] border-slate-800 text-slate-300 hover:border-slate-700"
                        : "bg-zinc-50 border-zinc-200 text-slate-800"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${
                    p.status === "connected"
                      ? "bg-emerald-400 shadow-xs shadow-emerald-400"
                      : p.status === "failed"
                        ? "bg-rose-400"
                        : "bg-amber-400"
                  }`} />
                  <div className="text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs">{p.name}</span>
                      {isActiveDefault && (
                        <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-[#00D4FF]/20 text-[#00D4FF] uppercase border border-[#00D4FF]/30">
                          Active
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] text-slate-400 font-mono block">
                      {p.model} {p.latencyMs ? `• ${p.latencyMs}ms` : ""}
                    </span>
                  </div>

                  {p.id.startsWith("custom-") && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteProvider(p.id);
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition ml-1"
                      title="Delete this custom provider"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Provider Configuration Form */}
      <div className={`p-4 rounded-3xl border space-y-4 ${
        theme === "dark" ? "bg-[#11161D] border-slate-800" : "bg-zinc-50 border-zinc-200"
      }`}>
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-2.5">
          <div>
            <h3 className="font-extrabold text-sm tracking-tight text-white flex items-center gap-1.5">
              <span>Configure {selectedProviderType.toUpperCase()} Engine</span>
            </h3>
            <p className="text-[10px] text-slate-400">
              Provide credentials, model endpoints, and test connectivity.
            </p>
          </div>

          {currentProviderConfig && activeProviderId !== currentProviderConfig.id && (
            <button
              type="button"
              onClick={() => handleSetActiveDefault(currentProviderConfig.id)}
              className="px-2.5 py-1 rounded-lg bg-[#00D4FF]/15 hover:bg-[#00D4FF]/25 border border-[#00D4FF]/30 text-[#00D4FF] text-[10px] font-bold uppercase tracking-wider transition"
            >
              ⭐ Set as Default
            </button>
          )}
        </div>

        {/* Quick presets for Custom Provider */}
        {selectedProviderType === "custom" && (
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              ⚡ Quick-Fill Preset Template
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_CUSTOM_PROVIDERS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setFormName(preset.name);
                    setFormBaseUrl(preset.baseUrl);
                    setFormModel(preset.model);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[10px] font-bold border transition flex items-center gap-1 ${
                    formBaseUrl === preset.baseUrl
                      ? "bg-[#00D4FF]/20 border-[#00D4FF] text-[#00D4FF]"
                      : theme === "dark"
                        ? "bg-[#151B23] border-slate-800 text-slate-300 hover:border-slate-700"
                        : "bg-white border-zinc-200 text-slate-700"
                  }`}
                >
                  <span>{preset.icon}</span>
                  <span>{preset.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form Field: Provider Name */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Provider Display Name
          </label>
          <input
            type="text"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="e.g. DeepSeek AI / Groq Cloud / Google Gemini"
            className={`w-full px-3.5 py-2 rounded-xl text-xs outline-none border transition-colors ${
              theme === "dark"
                ? "bg-[#151B23] border-slate-800 text-white focus:border-[#00D4FF]"
                : "bg-white border-zinc-300 text-slate-900 focus:border-cyan-500"
            }`}
          />
        </div>

        {/* Form Field: Base URL (For Custom & OpenAI) */}
        {(selectedProviderType === "custom" || selectedProviderType === "openai") && (
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Globe className="w-3 h-3 text-[#00D4FF]" />
                Base URL / API Endpoint
              </span>
              <span className="text-[9px] text-slate-500 font-mono">OpenAI Compatible</span>
            </label>
            <input
              type="text"
              value={formBaseUrl}
              onChange={(e) => setFormBaseUrl(e.target.value)}
              placeholder={selectedProviderType === "openai" ? "https://api.openai.com/v1" : "https://api.deepseek.com/v1"}
              className={`w-full px-3.5 py-2 rounded-xl text-xs font-mono outline-none border transition-colors ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800 text-cyan-300 focus:border-[#00D4FF]"
                  : "bg-white border-zinc-300 text-cyan-700 focus:border-cyan-500"
              }`}
            />
          </div>
        )}

        {/* Form Field: Model Selector / Name */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#00D4FF]" />
              Model Name / Selector
            </span>
          </label>

          {selectedProviderType === "gemini" ? (
            <select
              value={formModel}
              onChange={(e) => setFormModel(e.target.value)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs outline-none border transition-colors ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800 text-white focus:border-[#00D4FF]"
                  : "bg-white border-zinc-300 text-slate-900 focus:border-cyan-500"
              }`}
            >
              {GEMINI_MODELS.map((m) => (
                <option key={m.id} value={m.id} className="bg-[#151B23] text-white">
                  {m.name}
                </option>
              ))}
            </select>
          ) : selectedProviderType === "openai" ? (
            <select
              value={formModel}
              onChange={(e) => setFormModel(e.target.value)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs outline-none border transition-colors ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800 text-white focus:border-[#00D4FF]"
                  : "bg-white border-zinc-300 text-slate-900 focus:border-cyan-500"
              }`}
            >
              {OPENAI_MODELS.map((m) => (
                <option key={m.id} value={m.id} className="bg-[#151B23] text-white">
                  {m.name}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={formModel}
              onChange={(e) => setFormModel(e.target.value)}
              placeholder="e.g. deepseek-chat, llama-3.3-70b-versatile, claude-3-5-sonnet"
              className={`w-full px-3.5 py-2 rounded-xl text-xs font-mono outline-none border transition-colors ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800 text-white focus:border-[#00D4FF]"
                  : "bg-white border-zinc-300 text-slate-900 focus:border-cyan-500"
              }`}
            />
          )}
        </div>

        {/* Form Field: API Key (Password style with Eye toggle) */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Key className="w-3 h-3 text-[#00D4FF]" />
              API Key (Masked & Encrypted)
            </label>
            {currentProviderConfig?.maskedKey && (
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Vault: {currentProviderConfig.maskedKey}
              </span>
            )}
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={formApiKey}
              onChange={(e) => setFormApiKey(e.target.value)}
              placeholder={
                currentProviderConfig?.maskedKey 
                  ? `Enter new key to replace (${currentProviderConfig.maskedKey})` 
                  : selectedProviderType === "gemini" 
                    ? "AIzaSy... (or leave blank to use server environment default)"
                    : "sk-... API Secret Key"
              }
              className={`w-full pl-3.5 pr-10 py-2 rounded-xl text-xs font-mono outline-none border transition-colors ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800 text-indigo-300 focus:border-[#00D4FF]"
                  : "bg-white border-zinc-300 text-indigo-700 focus:border-cyan-500"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
              title={showPassword ? "Hide API Key" : "Show API Key"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[10px] text-slate-500">
            Keys are encrypted using server-side AES-256 before persisting to storage.
          </p>
        </div>

        {/* Live Test Diagnostic Output */}
        {testResult && (
          <div className={`p-3 rounded-2xl border flex items-start gap-2.5 text-xs animate-fadeIn ${
            testResult.success
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-rose-500/10 border-rose-500/30 text-rose-300"
          }`}>
            {testResult.success ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <div className="space-y-0.5 flex-1">
              <span className="font-extrabold block">
                {testResult.success ? "Connection Verified!" : "Connection Failed"}
              </span>
              <p className="text-[11px] leading-relaxed">{testResult.message}</p>
              {testResult.latencyMs && (
                <span className="text-[10px] font-mono opacity-80 block">
                  Measured Latency: <strong>{testResult.latencyMs}ms</strong>
                </span>
              )}
            </div>
          </div>
        )}

        {saveMessage && (
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2 animate-fadeIn">
            <Check className="w-4 h-4" />
            <span>{saveMessage}</span>
          </div>
        )}

        {/* Action Buttons: Test Connection & Save */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 pt-2 border-t border-slate-800/60">
          <button
            type="button"
            onClick={handleTestConnection}
            disabled={isTesting}
            className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition cursor-pointer ${
              theme === "dark"
                ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-white"
                : "bg-zinc-200 hover:bg-zinc-300 border-zinc-300 text-slate-900"
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isTesting ? "animate-spin" : ""}`} />
            <span>{isTesting ? "Testing Ping..." : "🧪 Test Connection"}</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => handleSaveProvider(true)}
              disabled={isSaving}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-[#00D4FF] hover:bg-cyan-400 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 active:scale-95 transition cursor-pointer flex items-center justify-center gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isSaving ? "Saving..." : "Save & Set Default"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
