/**
 * JSJ AI V121 — THEME V21 "SOVEREIGN BLUE" DESIGN TOKENS
 * Dark futuristic premium UI with deep navy background, electric blue primary glow,
 * cyan secondary glow, subtle purple highlights, glassmorphism cards, and thin luminous borders.
 */

export const THEME_V21 = {
  meta: {
    themeId: "THEME_V21_SOVEREIGN_BLUE",
    displayName: "Theme V21 Sovereign Blue",
    version: "V121",
    subsystem: "Sovereign Intelligence Architecture",
    description: "Deep navy glassmorphism with electric blue, cyan holographic rings, and subtle purple highlights"
  },
  colors: {
    // Backgrounds: Deep navy / near-black
    bgCanvas: "#030712",
    bgDeep: "#040817",
    bgNavy: "#060D24",
    bgNavyAlt: "#0A1332",
    bgSurface: "#0B1536",
    bgGlass: "rgba(10, 20, 52, 0.72)",
    bgGlassSubtle: "rgba(12, 24, 60, 0.50)",
    bgGlassElevated: "rgba(16, 32, 80, 0.85)",

    // Primary Electric Blue & Glows
    primaryBlue: "#2563EB",
    electricBlue: "#3B82F6",
    electricBlueBright: "#60A5FA",
    electricBlueDark: "#1D4ED8",
    electricBlueGlow: "rgba(59, 130, 246, 0.45)",

    // Cyan Secondary Glow & Highlights
    cyan: "#00E5FF",
    cyanGlow: "#06B6D4",
    cyanSoft: "#22D3EE",
    cyanSubtle: "rgba(0, 229, 255, 0.25)",

    // Subtle Purple Highlights
    purpleAccent: "#8B5CF6",
    purpleGlow: "rgba(139, 92, 246, 0.35)",
    purpleMuted: "rgba(124, 58, 237, 0.20)",

    // Emergency Red / Killswitch
    emergencyRed: "#EF4444",
    emergencyRedDark: "#DC2626",
    emergencyRedGlow: "rgba(239, 68, 68, 0.6)",
    emergencyBg: "rgba(239, 68, 68, 0.15)",

    // Semantic Status
    success: "#10B981",
    warning: "#F59E0B",
    info: "#38BDF8",

    // Typography & Neutrals
    textPrimary: "#F8FAFC",
    textSecondary: "#94A3B8",
    textMuted: "#64748B",
    textCyan: "#22D3EE",
    textBlue: "#93C5FD",

    // Borders & Dividers
    borderSubtle: "rgba(59, 130, 246, 0.22)",
    borderCyan: "rgba(0, 229, 255, 0.35)",
    borderElectric: "rgba(59, 130, 246, 0.45)",
    borderGlass: "rgba(255, 255, 255, 0.08)",
  },

  radii: {
    xs: "rounded-md",
    sm: "rounded-lg",
    md: "rounded-xl",
    lg: "rounded-2xl",
    xl: "rounded-3xl",
    full: "rounded-full",
  },

  shadows: {
    blueGlow: "shadow-[0_0_25px_rgba(59,130,246,0.35)]",
    cyanGlow: "shadow-[0_0_25px_rgba(0,229,255,0.35)]",
    emergencyGlow: "shadow-[0_0_30px_rgba(239,68,68,0.55)]",
    glassCard: "shadow-[0_8px_32px_0_rgba(0,0,0,0.45)]",
    orbEnergy: "shadow-[0_0_40px_rgba(0,229,255,0.5)]",
  },

  // Centralized CSS class utility presets for uniform Theme V21 components
  classes: {
    canvas: "bg-[#030712] text-slate-100 min-h-screen font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200",
    card: "bg-[#0A1332]/75 backdrop-blur-md border border-blue-500/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)] rounded-2xl",
    cardInteractive: "bg-[#0A1332]/75 hover:bg-[#0E1A45]/85 backdrop-blur-md border border-blue-500/25 hover:border-cyan-400/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)] hover:shadow-[0_0_25px_rgba(0,229,255,0.18)] transition-all duration-300 rounded-2xl",
    cardElevated: "bg-gradient-to-b from-[#0E1B48]/90 via-[#0A1332]/85 to-[#060D24]/95 backdrop-blur-xl border border-cyan-500/30 shadow-[0_0_30px_rgba(37,99,235,0.22)] rounded-2xl",
    cardGlassPurple: "bg-gradient-to-br from-[#0F1B44]/80 via-[#0A1332]/75 to-[#160E36]/80 backdrop-blur-md border border-purple-500/25 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)] rounded-2xl",
    glowOrbOuter: "bg-gradient-to-tr from-blue-600/30 via-cyan-500/25 to-purple-600/20 blur-2xl",
    buttonPrimary: "bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold shadow-[0_0_20px_rgba(59,130,246,0.35)] rounded-xl transition-all active:scale-[0.98]",
    buttonSecondary: "bg-[#08102B] hover:bg-[#0F1E4F] border border-blue-500/30 hover:border-cyan-400/60 text-cyan-300 font-semibold rounded-xl transition-all active:scale-[0.98]",
    buttonGhost: "bg-transparent hover:bg-blue-950/40 text-slate-300 hover:text-white rounded-xl transition-all",
    buttonEmergency: "bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white font-black shadow-[0_0_30px_rgba(239,68,68,0.55)] rounded-xl transition-all active:scale-[0.98]",
    inputBox: "bg-[#050B1F]/90 border border-blue-500/25 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 text-white placeholder-slate-500 rounded-xl transition-all outline-none",
    badgeCyan: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-cyan-500/10 border border-cyan-400/30 text-cyan-400",
    badgeBlue: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-blue-500/10 border border-blue-400/30 text-blue-300",
    badgePurple: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-purple-500/10 border border-purple-400/30 text-purple-300",
    badgeEmergency: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black tracking-wider uppercase bg-red-500/15 border border-red-500/40 text-red-400 animate-pulse",
  }
};

export default THEME_V21;
