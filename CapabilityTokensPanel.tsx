import React, { useState, useEffect } from "react";
import { 
  Key, ShieldCheck, Clock, AlertTriangle, Trash2, Plus, 
  RefreshCw, CheckCircle2, Lock, Sparkles, Terminal
} from "lucide-react";
import { CapabilityToken, CapabilityScope } from "../../shared/types/jsj";
import { capabilityService } from "../../services/v110_2_Service";

interface CapabilityTokensPanelProps {
  theme: "light" | "dark";
}

export default function CapabilityTokensPanel({ theme }: CapabilityTokensPanelProps) {
  const [tokens, setTokens] = useState<CapabilityToken[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState("coding");
  const [selectedTaskId, setSelectedTaskId] = useState("TASK-11042");
  const [selectedScopes, setSelectedScopes] = useState<CapabilityScope[]>([
    "task.execute",
    "memory.read"
  ]);
  const [ttlMinutes, setTtlMinutes] = useState(5);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const availableScopes: CapabilityScope[] = [
    "device.flashlight",
    "device.dial",
    "device.sms",
    "device.settings",
    "memory.read",
    "memory.write",
    "memory.delete",
    "image.generate",
    "image.edit",
    "task.execute",
    "task.plan",
    "task.rollback",
    "system.telemetry"
  ];

  const fetchTokens = async () => {
    setLoading(true);
    try {
      const res = await capabilityService.getTokens();
      if (res.success) {
        setTokens(res.tokens || []);
      }
    } catch (err: any) {
      console.error("Fetch tokens failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTokens();
    const interval = setInterval(fetchTokens, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleIssueToken = async () => {
    try {
      const res = await capabilityService.issueToken({
        agentId: selectedAgent,
        taskId: selectedTaskId,
        scopes: selectedScopes,
        ttlMs: ttlMinutes * 60 * 1000
      });
      if (res.success) {
        setStatusMsg(`Token ${res.token.id} issued successfully with ${res.token.scopes.length} scopes!`);
        fetchTokens();
        setTimeout(() => setStatusMsg(null), 4000);
      }
    } catch (err: any) {
      setStatusMsg(`Error: ${err.message}`);
    }
  };

  const handleRevokeToken = async (tokenId: string) => {
    try {
      const res = await capabilityService.revokeToken(tokenId, "User manually revoked token via UI");
      if (res.success) {
        setStatusMsg(`Token ${tokenId} revoked immediately.`);
        fetchTokens();
        setTimeout(() => setStatusMsg(null), 3000);
      }
    } catch (err: any) {
      setStatusMsg(`Error: ${err.message}`);
    }
  };

  const toggleScope = (scope: CapabilityScope) => {
    if (selectedScopes.includes(scope)) {
      setSelectedScopes(selectedScopes.filter(s => s !== scope));
    } else {
      setSelectedScopes([...selectedScopes, scope]);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-black tracking-tight">Capability Token System</h2>
                <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded bg-emerald-400/20 text-emerald-400 border border-emerald-400/30">
                  Zero Trust
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Temporary, cryptographically scoped capability tokens. Agents must possess an active token to execute sensitive actions.
              </p>
            </div>
          </div>

          <button
            onClick={fetchTokens}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-300" : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>

        {statusMsg && (
          <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Token Generator Card */}
        <div className={`p-5 rounded-2xl border space-y-4 ${
          isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <div className="flex items-center gap-2 text-sm font-black text-amber-400">
            <Plus className="w-4 h-4" />
            <span>Issue Scoped Token</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-bold">Target Agent</label>
              <select
                value={selectedAgent}
                onChange={(e) => setSelectedAgent(e.target.value)}
                className={`w-full p-2.5 rounded-xl border text-xs font-mono ${
                  isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-zinc-50 border-zinc-200 text-zinc-800"
                }`}
              >
                <option value="coding">Coding Specialist Agent</option>
                <option value="research">Research & Strategy Agent</option>
                <option value="image">Vision & Multimodal Agent</option>
                <option value="device">Android Hardware Controller</option>
                <option value="business">Business & Revenue Agent</option>
                <option value="orchestrator">Central Orchestrator Core</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-bold">Task ID</label>
              <input
                type="text"
                value={selectedTaskId}
                onChange={(e) => setSelectedTaskId(e.target.value)}
                className={`w-full p-2.5 rounded-xl border text-xs font-mono ${
                  isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-zinc-50 border-zinc-200 text-zinc-800"
                }`}
                placeholder="TASK-11042"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-bold">TTL Expiration (Minutes)</label>
              <input
                type="number"
                min="1"
                max="60"
                value={ttlMinutes}
                onChange={(e) => setTtlMinutes(parseInt(e.target.value) || 5)}
                className={`w-full p-2.5 rounded-xl border text-xs font-mono ${
                  isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-zinc-50 border-zinc-200 text-zinc-800"
                }`}
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1.5 font-bold">Grant Scopes ({selectedScopes.length} selected)</label>
              <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1">
                {availableScopes.map((scope) => {
                  const isChecked = selectedScopes.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => toggleScope(scope)}
                      className={`p-2 rounded-lg text-[11px] font-mono text-left truncate border transition ${
                        isChecked
                          ? "bg-amber-500/20 border-amber-500/40 text-amber-300 font-bold"
                          : isDark
                          ? "bg-slate-950/60 border-slate-800/80 text-slate-400 hover:text-slate-200"
                          : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-zinc-900"
                      }`}
                    >
                      {isChecked ? "✓ " : "+ "}{scope}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleIssueToken}
              className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Issue Scoped Token</span>
            </button>
          </div>
        </div>

        {/* Active Tokens List */}
        <div className={`lg:col-span-2 p-5 rounded-2xl border space-y-4 ${
          isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-black">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Active Scoped Capability Tokens ({tokens.length})</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Enforced by PermissionEngine</span>
          </div>

          {tokens.length === 0 ? (
            <div className="text-center py-12 text-slate-500 space-y-2">
              <Key className="w-8 h-8 mx-auto opacity-40 text-amber-400" />
              <p className="text-xs">No active capability tokens.</p>
              <p className="text-[11px] text-slate-400">Tokens are automatically generated on-demand when tasks or actions execute.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {tokens.map((token) => {
                const timeLeftSec = Math.max(0, Math.round((token.expiresAt - Date.now()) / 1000));
                const mins = Math.floor(timeLeftSec / 60);
                const secs = timeLeftSec % 60;

                return (
                  <div
                    key={token.id}
                    className={`p-4 rounded-xl border transition ${
                      isDark ? "bg-slate-950/70 border-slate-800 hover:border-slate-700" : "bg-zinc-50 border-zinc-200 hover:border-zinc-300"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-amber-400">{token.id}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300">
                          Agent: {token.agentId}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300">
                          Task: {token.taskId}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-[11px] font-mono text-cyan-400">
                          <Clock className="w-3 h-3" />
                          <span>{mins}:{secs < 10 ? `0${secs}` : secs} left</span>
                        </div>

                        <button
                          onClick={() => handleRevokeToken(token.id)}
                          className="px-2 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[10px] font-bold border border-rose-500/20 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Revoke</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {token.scopes.map((scope) => (
                        <span
                          key={scope}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                        >
                          {scope}
                        </span>
                      ))}
                    </div>

                    <div className="text-[10px] font-mono text-slate-500 truncate">
                      Signature: {token.signature}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
