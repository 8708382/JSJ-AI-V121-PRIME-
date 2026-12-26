import React, { useState } from 'react';
import { 
  Sparkles, 
  Home, 
  MessageSquare, 
  Image as ImageIcon, 
  Mic, 
  Database, 
  ListTodo, 
  Smartphone, 
  Cpu, 
  Activity,
  ArrowLeft
} from 'lucide-react';

import { V111CommandCenter } from './V111CommandCenter';
import { V111ChatExperience } from './V111ChatExperience';
import { V111ImageStudio } from './V111ImageStudio';
import { V111MemoryBrainPanel } from './V111MemoryBrainPanel';
import { V111TaskOrchestratorPanel } from './V111TaskOrchestratorPanel';
import { V111DeviceBridgePanel } from './V111DeviceBridgePanel';
import { V111AIProvidersSettings } from './V111AIProvidersSettings';
import { V111DiagnosticsPanel } from './V111DiagnosticsPanel';
import VoiceAssistant from '../VoiceAssistant';
import { voiceEngine } from '../../v111/VoiceEngine';
import { intelligenceRouter } from '../../v111/IntelligenceRouter';

export type V111SubView = 
  | 'command' 
  | 'chat' 
  | 'image' 
  | 'voice' 
  | 'memory' 
  | 'tasks' 
  | 'device' 
  | 'providers' 
  | 'diagnostics';

interface V111EvolutionOSProps {
  theme?: 'dark' | 'light';
  profile?: any;
  onScreenNavigate?: (screen: string) => void;
}

export const V111EvolutionOS: React.FC<V111EvolutionOSProps> = ({
  theme = 'dark',
  profile,
  onScreenNavigate
}) => {
  const [activeSubView, setActiveSubView] = useState<V111SubView>('command');
  const [initialPrompt, setInitialPrompt] = useState<string>('');

  const handleNavigate = (tab: string, prompt?: string) => {
    if (prompt) setInitialPrompt(prompt);
    else setInitialPrompt('');
    setActiveSubView(tab as V111SubView);
  };

  const navItems = [
    { id: 'command', label: 'Command Center', icon: Home },
    { id: 'chat', label: 'AI Chat', icon: MessageSquare },
    { id: 'image', label: 'Image Studio', icon: ImageIcon },
    { id: 'voice', label: 'Voice Mode', icon: Mic },
    { id: 'memory', label: 'Memory Brain', icon: Database },
    { id: 'tasks', label: 'Task Pipelines', icon: ListTodo },
    { id: 'device', label: 'Device Bridge', icon: Smartphone },
    { id: 'providers', label: 'AI Providers', icon: Cpu },
    { id: 'diagnostics', label: 'Diagnostics', icon: Activity },
  ];

  return (
    <div className={`w-full min-h-screen rounded-2xl border flex flex-col transition-colors ${
      theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'
    }`}>
      
      {/* Top Evolutionary Navigation Header */}
      <header className={`px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
        theme === 'dark' ? 'bg-slate-900/80 border-slate-800 backdrop-blur-md' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-3">
          {onScreenNavigate && (
            <button
              type="button"
              onClick={() => onScreenNavigate('v110SovereignAIOS')}
              className={`p-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 transition-colors ${
                theme === 'dark' ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
              title="Return to V110 Suite"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">V110 Suite</span>
            </button>
          )}

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 via-orange-500 to-indigo-600 flex items-center justify-center shadow-md shadow-amber-500/20">
              <Sparkles className="w-4 h-4 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black tracking-tight">JSJ AI V111</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 font-mono">
                  EVOLUTION
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block -mt-0.5">Sovereign OS & Unified Intelligence</span>
            </div>
          </div>
        </div>

        {/* Horizontal Navigation Pills */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1 max-w-full">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeSubView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-md shadow-amber-500/20 scale-102'
                    : theme === 'dark'
                    ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                    : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Dynamic View Content */}
      <main className="flex-1 overflow-y-auto">
        {activeSubView === 'command' && (
          <V111CommandCenter theme={theme} onNavigateTab={handleNavigate} />
        )}

        {activeSubView === 'chat' && (
          <div className="p-4 md:p-6">
            <V111ChatExperience theme={theme} initialPrompt={initialPrompt} />
          </div>
        )}

        {activeSubView === 'image' && (
          <V111ImageStudio theme={theme} />
        )}

        {activeSubView === 'voice' && (
          <div className="p-4 md:p-6 max-w-4xl mx-auto">
            <VoiceAssistant 
              lang="hi"
              onSpeakText={(text) => voiceEngine.speak(text)}
              onNewUserSpeech={async (speech) => {
                const res = await intelligenceRouter.chat({ message: speech });
                return res.reply;
              }}
            />
          </div>
        )}

        {activeSubView === 'memory' && (
          <V111MemoryBrainPanel theme={theme} />
        )}

        {activeSubView === 'tasks' && (
          <V111TaskOrchestratorPanel theme={theme} />
        )}

        {activeSubView === 'device' && (
          <V111DeviceBridgePanel theme={theme} />
        )}

        {activeSubView === 'providers' && (
          <V111AIProvidersSettings theme={theme} />
        )}

        {activeSubView === 'diagnostics' && (
          <V111DiagnosticsPanel theme={theme} />
        )}
      </main>

    </div>
  );
};
