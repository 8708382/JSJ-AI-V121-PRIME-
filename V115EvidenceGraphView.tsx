/**
 * JSJ AI V115 — Evidence / Claim Graph View
 * Visualizes claim decomposition into Fact, Inference, Opinion, and Uncertainty
 * along with authoritative source reliability scores.
 */

import React, { useState } from "react";
import { EvidenceGraphData, ClaimClassification } from "../../v115/types";
import { EvidenceGraph } from "../../v115/Evidence/EvidenceGraph";
import {
  FileText,
  CheckCircle2,
  HelpCircle,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Search
} from "lucide-react";

export const V115EvidenceGraphView: React.FC = () => {
  const [topic, setTopic] = useState("Quantum Key Distribution Security Proofs");
  const [sampleText, setSampleText] = useState(
    "Quantum key distribution uses quantum mechanical properties to perform cryptographic tasks. The BB84 protocol was developed in 1984. Photons might undergo depolarization during fiber optic transmission. In our view, post-quantum lattice cryptography is arguably superior for high-volume terrestrial links. However, the exact scalability of satellite-to-ground repeaters remains uncertain."
  );
  const [graphData, setGraphData] = useState<EvidenceGraphData | null>(() =>
    EvidenceGraph.buildGraph("Quantum Key Distribution", sampleText, [
      {
        title: "Physical Review Letters - Quantum Cryptography",
        url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.68.557",
        snippet: "Security of quantum key distribution against arbitrary individual attacks."
      },
      {
        title: "arXiv:2203.01234 - Quantum Repeaters Review",
        url: "https://arxiv.org/abs/2203.01234",
        snippet: "Empirical bounds on photon transmission efficiency across global distances."
      }
    ])
  );

  const [activeTab, setActiveTab] = useState<ClaimClassification | "ALL">("ALL");

  const handleGenerate = () => {
    const res = EvidenceGraph.buildGraph(topic, sampleText, [
      {
        title: "Authoritative Reference Docs",
        url: "https://docs.jsj.ai/security-whitepaper",
        snippet: "Primary architectural verification guidelines."
      }
    ]);
    setGraphData(res);
  };

  const filteredClaims = graphData?.claims.filter(c =>
    activeTab === "ALL" ? true : c.classification === activeTab
  ) || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-cyan-400" />
            Evidence &amp; Claim Graph
          </h2>
          <p className="text-sm text-slate-400">
            Automated claim decomposition into Fact, Inference, Opinion, and Uncertainty with real citation provenance.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold hover:bg-cyan-500/30"
        >
          <Search className="w-3.5 h-3.5" /> Re-Analyze Evidence
        </button>
      </div>

      {graphData && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div
            onClick={() => setActiveTab("FACT")}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              activeTab === "FACT" ? "bg-emerald-950/40 border-emerald-500/60" : "bg-slate-900/70 border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-400">Verified Facts</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-xl font-bold text-white font-mono">{graphData.facts.length}</div>
          </div>

          <div
            onClick={() => setActiveTab("INFERENCE")}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              activeTab === "INFERENCE" ? "bg-cyan-950/40 border-cyan-500/60" : "bg-slate-900/70 border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-400">Inferences</span>
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-xl font-bold text-white font-mono">{graphData.inferences.length}</div>
          </div>

          <div
            onClick={() => setActiveTab("OPINION")}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              activeTab === "OPINION" ? "bg-purple-950/40 border-purple-500/60" : "bg-slate-900/70 border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-400">Opinions</span>
              <HelpCircle className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-xl font-bold text-white font-mono">{graphData.opinions.length}</div>
          </div>

          <div
            onClick={() => setActiveTab("UNCERTAINTY")}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              activeTab === "UNCERTAINTY" ? "bg-amber-950/40 border-amber-500/60" : "bg-slate-900/70 border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-400">Uncertainties</span>
              <AlertCircle className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-xl font-bold text-white font-mono">{graphData.uncertainties.length}</div>
          </div>
        </div>
      )}

      {/* Claim Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-mono uppercase text-slate-400 font-bold">
            Decomposed Claims ({filteredClaims.length})
          </h4>
          <button
            onClick={() => setActiveTab("ALL")}
            className={`text-xs px-2.5 py-1 rounded-lg ${
              activeTab === "ALL" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Show All
          </button>
        </div>

        {filteredClaims.map((claim) => {
          const isFact = claim.classification === "FACT";
          const isInference = claim.classification === "INFERENCE";
          const isOpinion = claim.classification === "OPINION";

          return (
            <div
              key={claim.id}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                    isFact
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : isInference
                      ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                      : isOpinion
                      ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                      : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  }`}
                >
                  {claim.classification}
                </span>

                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span>Confidence: <strong>{Math.round(claim.confidence * 100)}%</strong></span>
                  <span className="text-slate-600">|</span>
                  <span className="text-indigo-400">{claim.verificationStatus}</span>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">{claim.text}</p>
            </div>
          );
        })}
      </div>

      {/* Sources Section */}
      {graphData && graphData.sources.length > 0 && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-3">
          <h4 className="text-xs font-mono uppercase text-slate-400 font-bold">
            Authoritative Sources &amp; Reliability Scores
          </h4>
          <div className="space-y-2">
            {graphData.sources.map(src => (
              <div
                key={src.id}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-bold text-white mb-0.5">{src.title}</div>
                  {src.url && (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px]"
                    >
                      {src.url} <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="text-right shrink-0 font-mono">
                  <div className="text-emerald-400 font-bold">{src.authoritativeScore}/100</div>
                  <div className="text-[10px] text-slate-500">{src.domainType}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
