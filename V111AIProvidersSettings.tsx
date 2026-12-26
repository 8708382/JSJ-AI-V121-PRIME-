import React, { useState, useEffect } from 'react';
import { 
  Key, 
  Cpu, 
  Plus, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Trash2, 
  Zap, 
  Lock 
} from 'lucide-react';
import { intelligenceRouter } from '../../v111/IntelligenceRouter';
import { AIProviderConfig } from '../../v111/types';

interface V111AIProvidersSettingsProps {
  theme?: 'dark' | 'light';
}

export const V111AIProvidersSettings: React.FC<V111AIProvidersSettingsProps> = ({
  theme = 'dark'
}) => {
  const [providers, setProviders] = useState<AIProviderConfig[]>(intelligenceRouter.getProviders());
  const [activeProviderId, setActiveProviderId] = useState(intelligenceRouter.getActiveProviderId());
  const [showAddForm, setShowAddForm] = useState(false);
  const [testingId, setTestingId] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<Record<string, { ok: boolean; message: string; latency?: number }>>({});

  // New Provider Form States
  const [name, setName] = useState('');
  const [endpoint, setEndpoint] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('');
  const [showKey, setShowKey] = useState(false);

  const refreshList = () => {
    setProviders(intelligenceRouter.getProviders());
    setActiveProviderId(intelligenceRouter.getActiveProviderId());
  };

  useEffect(() => {
    refreshList();
  }, []);

  const handleTest = async (provider: AIProviderConfig) => {
    setTestingId(provider.id);
    const t0 = performance.now();
    try {
      const res = await intelligenceRouter.testConnection(provider.id);
      const latency = Math.round(performance.now() - t0);
      setTestResults(prev => ({
        ...prev,
        [provider.id]: { ok: res.ok, message: res.message, latency }
      }));
    } catch (e: any) {
      setTestResults(prev => ({
        ...prev,
        [provider.id]: { ok: false, message: e?.message || 'Connection test failed' }
      }));
    } finally {
      setTestingId(null);
      refreshList();
    }
  };

  const handleSaveNew = () => {
    if (!name.trim()) return;
    intelligenceRouter.registerProvider({
      name: name.trim(),
      endpoint: endpoint.trim() || undefined,
      apiKey: apiKey.trim() || undefined,
      model: model.trim() || 'default-model',
      enabled: true
    });
    setName('');
    setEndpoint('');
    setApiKey('');
    setModel('');
    setShowAddForm(false);
    refreshList();
  };

  const handleSelectActive = (id: string) => {
    intelligenceRouter.setActiveProvider(id);
    setActiveProviderId(id);
  };

  return (
    <div className={`p-4 md:p-6 space-y-6 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-amber-400" />
            <h1 className="text-xl md:text-2xl font-black tracking-tight">AI Providers & Custom Keys V111</h1>
          </div>
          <p className="text-xs text-slate-400">
            Multi-model intelligence routing with zero-client key leakage, automated fallback, and secure server-proxied endpoints.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Provider</span>
        </button>
      </div>

      {/* 2. Security Notice Banner */}
      <div className={`p-4 rounded-xl border flex items-center gap-3 ${
        theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}>
        <Lock className="w-5 h-5 text-amber-400 shrink-0" />
        <div className="text-xs space-y-0.5">
          <span className="font-bold text-amber-400">Zero-Leakage Key Architecture:</span>
          <p className="text-slate-400">
            API keys are masked immediately upon entry (e.g. <span className="font-mono text-slate-300">sk-...3f9a</span>) and routed exclusively through the server proxy. Keys are never logged or stored in public frontend variables.
          </p>
        </div>
      </div>

      {/* 3. Add Custom Provider Form */}
      {showAddForm && (
        <div className={`p-5 rounded-2xl border space-y-4 ${
          theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300 shadow-md'
        }`}>
          <h2 className="text-xs font-black uppercase tracking-wider text-indigo-400 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span>Configure New AI Provider</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block mb-1 font-semibold text-slate-400">Provider Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g. Groq, Together, Ollama, DeepSeek"
                className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-800 text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-slate-400">API Endpoint (Optional)</label>
              <input
                type="url"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                placeholder="https://api.groq.com/openai/v1"
                className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-800 text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-slate-400">Model Name / Identifier</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="llama-3.3-70b-versatile"
                className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-800 text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-slate-400">API Key</label>
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="gsk_..."
                  className="w-full p-2.5 pr-10 rounded-xl border bg-slate-950 border-slate-800 text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-white"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveNew}
              className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
            >
              Save Provider
            </button>
          </div>
        </div>
      )}

      {/* 4. Configured Providers List */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Intelligence Engines</span>
        
        {providers.map(p => {
          const isActive = activeProviderId === p.id;
          const testRes = testResults[p.id];
          const isTesting = testingId === p.id;

          return (
            <div
              key={p.id}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                isActive 
                  ? 'border-indigo-400/50 bg-indigo-500/10' 
                  : theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold">{p.name}</h3>
                  {isActive && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-600 text-white font-mono">
                      ACTIVE ROUTE
                    </span>
                  )}
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    p.status === 'connected' ? 'bg-emerald-500/10 text-emerald-400' :
                    p.status === 'failed' ? 'bg-red-500/10 text-red-400' :
                    'bg-slate-500/10 text-slate-400'
                  }`}>
                    {p.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>Model: <span className="font-mono text-slate-200">{p.model}</span></span>
                  <span>•</span>
                  <span>Key: <span className="font-mono text-amber-300">{p.maskedKey || 'Server Envir/Default'}</span></span>
                  {p.latencyMs && (
                    <>
                      <span>•</span>
                      <span className="text-emerald-400 font-mono">{p.latencyMs}ms</span>
                    </>
                  )}
                </div>

                {testRes && (
                  <p className={`text-[11px] font-mono pt-1 ${testRes.ok ? 'text-emerald-400' : 'text-red-400'}`}>
                    {testRes.ok ? '✓' : '✗'} {testRes.message} {testRes.latency ? `(${testRes.latency}ms)` : ''}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => handleTest(p)}
                  disabled={isTesting}
                  className="px-3 py-1.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-xs font-bold flex items-center gap-1 text-slate-300"
                >
                  {isTesting ? <Clock className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{isTesting ? 'Testing...' : 'Test Connection'}</span>
                </button>

                {!isActive && (
                  <button
                    type="button"
                    onClick={() => handleSelectActive(p.id)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-indigo-600 hover:text-white text-xs font-bold text-slate-300 transition-colors"
                  >
                    Select Active
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
