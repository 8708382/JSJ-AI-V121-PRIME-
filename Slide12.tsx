/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export interface Slide12Feature {
  icon: string;
  text: string;
}

export interface Slide12Props {
  title?: string;
  subtitle?: string;
  badge?: string;
  description?: string;
  features?: Slide12Feature[];
}

const DEFAULT_FEATURES: Slide12Feature[] = [
  { icon: "🎤", text: "Voice Assistant Support" },
  { icon: "🤖", text: "Real-time AI Chat" },
  { icon: "🎨", text: "AI Image Generation" },
  { icon: "🌐", text: "Multi-language Support" },
  { icon: "📱", text: "Mobile App Integration" },
  { icon: "🔊", text: "Text-to-Speech" },
  { icon: "🗣️", text: "Speech-to-Text" },
  { icon: "⚡", text: "Fast AI Responses" },
];

export default function Slide12({
  title = "JSJ Presentation",
  subtitle = "Future Features",
  badge = "Conclusion & Roadmap",
  description = "Establishing the vanguard of digital companions. Empowering users with on-demand local processing, high-fidelity voice execution, multi-lingual contextual memory, and next-generation real-time image synthesis natively inside a modular, reliable framework.",
  features = DEFAULT_FEATURES,
}: Slide12Props = {}) {
  return (
    <div
      id="slide-12-container"
      className="flex flex-col items-center justify-center min-h-[480px] p-8 text-center rounded-3xl border border-indigo-500/20 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-indigo-500/40"
      style={{
        padding: "56px 40px",
        textAlign: "center",
        borderRadius: "28px",
        background: "radial-gradient(circle at top center, #070f24 0%, #020612 80%, #000000 100%)",
        borderColor: "rgba(99, 102, 241, 0.35)",
        borderWidth: "1px",
        borderStyle: "solid",
        boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.8), 0 0 60px rgba(99, 102, 241, 0.15)",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Background visual accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {badge && (
        <span
          id="slide-12-badge"
          className="px-3.5 py-1.5 text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-950/40 border border-indigo-500/30 rounded-full mb-4 inline-block"
        >
          {badge}
        </span>
      )}

      <h1
        id="slide-12-title"
        className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-indigo-300 bg-clip-text text-transparent mb-3"
        style={{
          fontSize: "2.85rem",
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: "1.2",
          marginBottom: "16px",
          textShadow: "0 2px 20px rgba(99, 102, 241, 0.25)",
          color: "#ffffff"
        }}
      >
        {title}
      </h1>

      {description && (
        <p
          id="slide-12-description"
          className="text-sm md:text-base text-slate-350 max-w-lg mx-auto leading-relaxed mb-6"
          style={{
            fontSize: "14.5px",
            color: "#cbd5e1",
            maxWidth: "520px",
            margin: "0 auto 28px auto",
            lineHeight: "1.75",
            letterSpacing: "0.01em",
          }}
        >
          {description}
        </p>
      )}
      
      {subtitle && (
        <h2
          id="slide-12-subtitle"
          className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-6"
        >
          {subtitle}
        </h2>
      )}

      {features && features.length > 0 && (
        <ul
          id="slide-12-feature-list"
          className="space-y-2 text-left w-full max-w-lg mx-auto bg-slate-900/40 p-6 rounded-xl border border-slate-800/60 backdrop-blur-sm shadow-inner transition-transform"
          style={{
            textAlign: "left",
            maxWidth: "600px",
            margin: "20px auto",
            fontSize: "20px",
            lineHeight: "1.8",
          }}
        >
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors py-0.5 group">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-indigo-950/40 border border-slate-800 rounded-lg shadow-sm group-hover:scale-105 transition-transform">
                {feature.icon}
              </span>
              <span className="font-medium">{feature.text}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
