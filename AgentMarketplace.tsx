import React, { useState } from "react";
import { INITIAL_AGENTS, Agent, AgentReview } from "./AgentRegistry";
import { AgentInstaller } from "./AgentInstaller";
import { ShoppingBag, Star, ShieldCheck, CreditCard, Search, ArrowUpRight, HelpCircle, Heart, Check, Sparkles, MessageCircle, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  agents: Agent[];
  setAgents: React.Dispatch<React.SetStateAction<Agent[]>>;
}

export default function AgentMarketplace({ agents, setAgents }: Props) {
  // Query states
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  
  // Custom reviews state
  const [activeReviewAgent, setActiveReviewAgent] = useState<Agent | null>(null);
  const [reviewUser, setReviewUser] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const categories = ["All", "Business & Sales", "Marketing & Design", "Developer Tools", "AI & Research", "Automation"];

  const handleInstallToggle = (agent: Agent) => {
    if (agent.installed) {
      const updated = AgentInstaller.uninstallAgent(agents, agent.id);
      setAgents(updated);
    } else {
      const updated = AgentInstaller.installAgent(agents, agent.id);
      setAgents(updated);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReviewAgent || !reviewUser.trim() || !reviewComment.trim()) return;
    
    const updated = AgentInstaller.addReview(
      agents, 
      activeReviewAgent.id, 
      reviewUser, 
      reviewRating, 
      reviewComment
    );
    setAgents(updated);
    
    // reset review input states
    setReviewUser("");
    setReviewRating(5);
    setReviewComment("");
    
    // Close the review form context modal/section
    const updatedAgent = updated.find(a => a.id === activeReviewAgent.id);
    if (updatedAgent) {
      setActiveReviewAgent(updatedAgent);
    }
  };

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          agent.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "All" || agent.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      
      {/* FILTER & SEARCH ROW */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-2">
        <div className="w-full md:max-w-md relative">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search AI agents library..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00E5FF] transition-all font-mono"
          />
        </div>

        {/* Categories scroll panel */}
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 pr-1 pl-1 scrollbar-thin">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`shrink-0 px-3.5 py-1.5 rounded-xl text-[10.5px] font-bold transition-all ${
                categoryFilter === cat 
                  ? "bg-gradient-to-r from-[#7B61FF] to-[#00E5FF] text-slate-950 font-black"
                  : "bg-slate-950 text-slate-400 border border-slate-900 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* AGENTS CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAgents.map(agent => (
          <div 
            key={agent.id}
            className={`bg-slate-950/40 backdrop-blur-md rounded-3xl border p-5 flex flex-col justify-between transition-all duration-300 relative group min-h-[300px] overflow-hidden ${
              agent.installed 
                ? "border-[#00FF88]/20 bg-gradient-to-b from-slate-950/20 via-[#00FF88]/5 to-slate-950/10"
                : "border-slate-800/80 hover:border-slate-700 hover:bg-slate-950/70"
            }`}
          >
            {agent.featured && (
              <div className="absolute top-3 right-3 bg-indigo-500/10 text-[#7B61FF] border border-indigo-500/20 px-2 py-0.5 rounded-full text-[8.5px] font-black uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-2 h-2 animate-pulse" />
                Featured
              </div>
            )}

            <div>
              {/* Header Info */}
              <div className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800/80 flex items-center justify-center text-2xl relative shrink-0">
                  <span>{agent.avatar}</span>
                  {agent.installed && (
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#00FF88] flex items-center justify-center text-[10px] text-slate-950 font-bold border border-slate-950">
                      ✓
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-extrabold text-sm text-white group-hover:text-[#00E5FF] transition-colors">{agent.name}</h3>
                  <span className="text-[9px] font-bold text-slate-500 font-mono tracking-wider uppercase block">{agent.category}</span>
                </div>
              </div>

              {/* Star rating & cost per hour line */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1 bg-slate-950/80 border border-slate-900 px-2 py-0.5 rounded-lg">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-450" />
                  <span className="text-[10px] font-bold text-white font-mono">{agent.rating}</span>
                  <span className="text-[8.5px] text-slate-500 font-mono">({agent.reviewsCount})</span>
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  <span className="text-[#00E5FF] font-bold">${agent.costPerHour}/hr</span> resource
                </div>
              </div>

              {/* Short Bio */}
              <p className="text-slate-300 text-[11px] mt-3.5 leading-relaxed font-sans">{agent.description}</p>
              
              {/* Capabilities checklist block */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {agent.capabilities.map((cap, idx) => (
                  <span 
                    key={idx} 
                    className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-slate-900/60 border border-slate-850 text-slate-400"
                  >
                    • {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-4 border-t border-slate-900/60 flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleInstallToggle(agent)}
                className={`flex-grow py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition ${
                  agent.installed
                    ? "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30"
                    : "bg-[#00FF88] text-slate-950 hover:bg-[#00DF77]"
                }`}
              >
                {agent.installed ? "Uninstall Agent" : "Install Agent"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveReviewAgent(agent);
                }}
                className="px-3 py-2.5 bg-slate-900 hover:bg-slate-850 rounded-xl border border-slate-800 text-xs text-slate-350 flex items-center justify-center gap-1 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Reviews</span>
              </button>
            </div>

          </div>
        ))}

        {filteredAgents.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-500 bg-slate-950/20 rounded-3xl border border-slate-900">
            No agents match filter query. Switch filters to view all prebuild tools!
          </div>
        )}
      </div>

      {/* AGENT DETAIL REVIEWS SIDE-PANEL / POPUP DIALOG */}
      <AnimatePresence>
        {activeReviewAgent && (
          <div className="fixed inset-0 bg-slate-1000/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 max-w-xl w-full max-h-[85vh] overflow-y-auto space-y-5">
              
              <div className="flex items-start justify-between pb-3 border-b border-slate-900">
                <div className="flex items-center gap-3">
                  <div className="text-3xl p-2 bg-slate-900 rounded-2xl">{activeReviewAgent.avatar}</div>
                  <div>
                    <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">{activeReviewAgent.name} Reviews</h3>
                    <p className="text-[10px] text-slate-500 font-mono font-bold">Category: {activeReviewAgent.category}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReviewAgent(null)}
                  className="p-1 px-2.5 rounded-lg hover:bg-slate-900 text-xs text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Description summary block */}
              <div className="p-3.5 bg-slate-900 rounded-2xl font-sans text-xs text-slate-350 leading-relaxed">
                {activeReviewAgent.longDescription}
              </div>

              {/* Reviews state list */}
              <div className="space-y-3">
                <h4 className="text-[10px] uppercase font-black tracking-widest text-[#7B61FF]">Reviews List ({activeReviewAgent.reviews.length})</h4>
                
                {activeReviewAgent.reviews.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No reviews compiled yet. Be the first to add review in sandbox!</p>
                ) : (
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2">
                    {activeReviewAgent.reviews.map(rev => (
                      <div key={rev.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-900/60 text-left space-y-1">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold text-white">{rev.user}</span>
                          <span className="text-slate-500 font-mono text-[9px]">{rev.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-2.5 h-2.5 ${i < rev.rating ? "text-amber-400 fill-amber-450" : "text-slate-800"}`} 
                            />
                          ))}
                        </div>
                        <p className="text-slate-300 font-sans text-[11px] leading-relaxed italic">
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add feedback sandbox review form */}
              <form onSubmit={handleReviewSubmit} className="space-y-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-900">
                <span className="text-[9px] uppercase font-black tracking-widest text-[#00E5FF] font-mono block">Add Platform Feedback</span>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[8.5px] uppercase font-bold text-slate-500 font-mono mb-1">User handle</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram R."
                      value={reviewUser}
                      onChange={(e) => setReviewUser(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[8.5px] uppercase font-bold text-slate-500 font-mono mb-1">Rating Stars</label>
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg p-1.5 text-xs text-white focus:outline-none"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                      <option value="4">⭐⭐⭐⭐ (4/5)</option>
                      <option value="3">⭐⭐⭐ (3/5)</option>
                      <option value="2">⭐⭐ (2/5)</option>
                      <option value="1">⭐ (1/5)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[8.5px] uppercase font-bold text-slate-500 font-mono mb-1">Feedback review</label>
                  <textarea
                    required
                    placeholder="Describe how agent resources optimized your operations..."
                    rows={2}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-[#7B61FF]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold uppercase transition"
                >
                  Post Feedback Review
                </button>
              </form>

            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
