import React, { useState } from 'react';
import { User, Mail, Smile, Power, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface LoginModalProps {
  onLogin: (profile: UserProfile) => void;
  currentProfile: UserProfile;
}

export default function LoginModal({ onLogin, currentProfile }: LoginModalProps) {
  const [name, setName] = useState(currentProfile.name || '');
  const [email, setEmail] = useState(currentProfile.email || 'user@jsjai.com');
  const [avatar, setAvatar] = useState(currentProfile.avatar || '🦁');
  const [lang, setLang] = useState<'en' | 'hi' | 'ur'>(currentProfile.preferences?.defaultLanguage || 'hi');

  const avatars = ['🦁', '🦊', '🐱', '🦄', '🐼', '🤖', '👑', '⭐️'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onLogin({
      name: name.trim(),
      email: email.trim(),
      avatar: avatar,
      isLoggedIn: true,
      preferences: {
        voiceOutput: true,
        autoTranslate: false,
        defaultLanguage: lang,
      }
    });

    // Speak a celebratory welcome in the target language!
    if ('speechSynthesis' in window) {
      const isHindi = lang === 'hi';
      const welcomeText = isHindi 
        ? `Namaste ${name}, JSJ AI mein aapka swagat hai.`
        : `Welcome ${name} to JSJ AI. How can I help you today?`;
      
      const speech = new SpeechSynthesisUtterance(welcomeText);
      speech.lang = isHindi ? 'hi-IN' : 'en-US';
      window.speechSynthesis.speak(speech);
    }
  };

  return (
    <div id="login-modal" className="w-full max-w-md mx-auto bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -z-10" />

      <div className="text-center mb-6 space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-sky-500 text-white text-3xl shadow-lg ring-4 ring-indigo-500/10 animate-pulse">
          {avatar}
        </div>
        <h3 className="text-xl font-extrabold text-slate-100 flex items-center justify-center gap-1.5 font-sans tracking-tight">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          Join JSJ AI Hub
        </h3>
        <p className="text-xs text-slate-400">
          Create a personalized session. Your configuration is secured locally.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name input */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Your Name / ID</label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bejo / Vikram"
              className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
            />
          </div>
        </div>

        {/* Email Input */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@jsjai.com"
              className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
            />
          </div>
        </div>

        {/* Default Language Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Default Language Choice</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition ${
                lang === 'hi'
                  ? 'bg-indigo-600/20 border-indigo-400 text-indigo-300 font-bold'
                  : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="text-sm">🇮🇳</span>
              <span className="text-[10px]">Hindi (हिंदी)</span>
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition ${
                lang === 'en'
                  ? 'bg-indigo-600/20 border-indigo-400 text-indigo-300 font-bold'
                  : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="text-sm">🇺🇸</span>
              <span className="text-[10px]">English</span>
            </button>
          </div>
        </div>

        {/* Avatar select */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Choose Avatar</label>
          <div className="flex gap-1.5 flex-wrap justify-between">
            {avatars.map((av) => (
              <button
                key={av}
                type="button"
                onClick={() => setAvatar(av)}
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg border transition ${
                  avatar === av
                    ? 'bg-indigo-500 text-white border-indigo-400 scale-110 shadow-lg'
                    : 'bg-slate-950/50 border-slate-850 text-slate-400 hover:scale-105'
                }`}
              >
                {av}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-3 bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-600 hover:to-sky-600 text-white font-extrabold text-xs rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 tracking-wider uppercase group"
        >
          <Power className="w-4 h-4 group-hover:scale-110 transition-transform" />
          Initialize Session & Voice
        </button>
      </form>
    </div>
  );
}
