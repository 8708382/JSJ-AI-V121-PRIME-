import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  MicOff, 
  Paperclip, 
  StopCircle, 
  RotateCcw, 
  Copy, 
  Check, 
  Edit3, 
  Sparkles, 
  X, 
  Maximize2, 
  Bot, 
  User, 
  ChevronDown,
  Cpu
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { intelligenceRouter } from '../../v111/IntelligenceRouter';
import { voiceEngine } from '../../v111/VoiceEngine';
import { performanceManager } from '../../v111/PerformanceManager';
import { memoryBrain } from '../../v111/MemoryBrain';
import { safeSetLocalStorage, safeGetLocalStorage } from '../../services/safeStorage';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  model?: string;
  imageUrl?: string;
  taskCard?: {
    title: string;
    progress: number;
    status: string;
  };
}

interface V111ChatExperienceProps {
  theme?: 'dark' | 'light';
  initialPrompt?: string;
}

export const V111ChatExperience: React.FC<V111ChatExperienceProps> = ({
  theme = 'dark',
  initialPrompt
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    return safeGetLocalStorage<ChatMessage[]>('jsj_v111_chat_messages', [
      {
        id: 'msg_welcome',
        role: 'assistant',
        content: 'Namaste Sohil Sir! Main JSJ AI V111 — Evolution hoon. Aapka multi-model intelligence router, memory brain, aur Android OS layer poori tarah active hai. Main aapki kya sahayata kar sakta hoon?',
        timestamp: Date.now(),
        model: 'Gemini 2.5 Flash'
      }
    ]);
  });

  const [input, setInput] = useState(initialPrompt || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeAbortRef = useRef<string | null>(null);

  const availableModels = [
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', provider: 'Google', badge: 'Fast & Grounded' },
    { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', provider: 'Google', badge: 'Advanced Reasoning' },
    { id: 'gpt-4o-mini', name: 'GPT-4o Mini', provider: 'OpenAI', badge: 'Fast Versatile' },
    { id: 'deepseek-chat', name: 'DeepSeek Chat', provider: 'DeepSeek', badge: 'High Performance' },
    { id: 'deepseek-reasoner', name: 'DeepSeek Reasoner', provider: 'DeepSeek', badge: 'Deep Logic' }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    safeSetLocalStorage('jsj_v111_chat_messages', messages.slice(-40));
  }, [messages]);

  useEffect(() => {
    if (initialPrompt) {
      setInput(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSend = async (overridePrompt?: string) => {
    const textToSend = overridePrompt !== undefined ? overridePrompt : input;
    if ((!textToSend.trim() && !attachedImage) || isGenerating) return;

    const userMessageId = `usr_${Date.now()}`;
    const newUserMsg: ChatMessage = {
      id: userMessageId,
      role: 'user',
      content: textToSend.trim(),
      timestamp: Date.now(),
      imageUrl: attachedImage || undefined
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInput('');
    const currentImg = attachedImage;
    setAttachedImage(null);
    setIsGenerating(true);

    const botMessageId = `bot_${Date.now()}`;
    const placeholderBotMsg: ChatMessage = {
      id: botMessageId,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      model: availableModels.find(m => m.id === selectedModel)?.name || selectedModel
    };

    setMessages(prev => [...prev, placeholderBotMsg]);

    try {
      const requestId = `req_${Date.now()}`;
      activeAbortRef.current = requestId;

      const providerId = selectedModel.includes('gpt') ? 'openai' : selectedModel.includes('deepseek') ? 'deepseek' : 'gemini';

      const res = await intelligenceRouter.chat({
        message: textToSend.trim(),
        model: selectedModel,
        provider: providerId,
        attachedImage: currentImg || undefined
      });

      setMessages(prev => prev.map(msg => {
        if (msg.id === botMessageId) {
          return {
            ...msg,
            content: res.reply,
            model: res.model
          };
        }
        return msg;
      }));

      // Store memory fact automatically
      memoryBrain.summarizeAndStoreDialogue(textToSend.trim(), res.reply);
    } catch (err: any) {
      setMessages(prev => prev.map(msg => {
        if (msg.id === botMessageId) {
          return {
            ...msg,
            content: `⚠️ Note: ${err?.message || 'The AI service encountered a temporary error. Safe fallback active.'}`
          };
        }
        return msg;
      }));
    } finally {
      setIsGenerating(false);
      activeAbortRef.current = null;
    }
  };

  const handleStopGeneration = () => {
    if (activeAbortRef.current) {
      performanceManager.cancelRequest(activeAbortRef.current);
    }
    setIsGenerating(false);
  };

  const handleRegenerate = (index: number) => {
    const prevUserMsg = messages.slice(0, index).reverse().find(m => m.role === 'user');
    if (prevUserMsg) {
      handleSend(prevUserMsg.content);
    }
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleToggleVoice = () => {
    if (isListening) {
      voiceEngine.stopListening();
      setIsListening(false);
    } else {
      const ok = voiceEngine.startListening(
        (transcript, isFinal) => {
          setInput(transcript);
          if (isFinal) {
            setIsListening(false);
          }
        },
        (err) => {
          setIsListening(false);
          console.warn('[Chat Voice Error]:', err);
        }
      );
      setIsListening(ok);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const compressed = await performanceManager.compressImage(file);
      setAttachedImage(compressed);
    }
  };

  return (
    <div className={`flex flex-col h-[calc(100vh-140px)] min-h-[500px] rounded-2xl border overflow-hidden ${
      theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      
      {/* 1. Chat Header with Model Selector & Status */}
      <div className={`px-4 py-3 border-b flex items-center justify-between gap-3 ${
        theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="relative">
          <button
            type="button"
            onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
            className={`px-3 py-1.5 rounded-xl border flex items-center gap-2 text-xs font-bold transition-all ${
              theme === 'dark' 
                ? 'bg-slate-800/80 border-slate-700 hover:bg-slate-800 text-slate-100' 
                : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800 shadow-sm'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
            <span>{availableModels.find(m => m.id === selectedModel)?.name || selectedModel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {modelDropdownOpen && (
            <div className={`absolute top-full left-0 mt-1.5 w-64 rounded-xl border shadow-xl z-50 p-1.5 space-y-1 ${
              theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
            }`}>
              {availableModels.map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setSelectedModel(m.id);
                    setModelDropdownOpen(false);
                  }}
                  className={`w-full text-left p-2 rounded-lg text-xs flex flex-col gap-0.5 transition-colors ${
                    selectedModel === m.id 
                      ? 'bg-indigo-600 text-white font-bold' 
                      : theme === 'dark' ? 'hover:bg-slate-800 text-slate-200' : 'hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{m.name}</span>
                    <span className="text-[9px] opacity-75">{m.provider}</span>
                  </div>
                  <span className="text-[10px] opacity-70">{m.badge}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="hidden sm:inline">V111 Router Online</span>
        </div>
      </div>

      {/* 2. Chat Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div 
            key={msg.id} 
            className={`flex gap-3 max-w-3xl ${msg.role === 'user' ? 'ml-auto justify-end' : 'mr-auto justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Bot className="w-4 h-4 text-slate-950" />
              </div>
            )}

            <div className={`space-y-2 max-w-[85%] sm:max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              
              {/* Attached Image Preview */}
              {msg.imageUrl && (
                <div className="relative rounded-xl overflow-hidden border border-slate-700 max-w-xs group cursor-pointer">
                  <img 
                    src={msg.imageUrl} 
                    alt="Attached" 
                    className="w-full h-auto object-cover max-h-48"
                    onClick={() => setFullscreenImage(msg.imageUrl || null)}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              )}

              {/* Message Bubble */}
              <div className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-tr-sm shadow-md'
                  : theme === 'dark'
                  ? 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-sm shadow-sm'
                  : 'bg-slate-100 text-slate-900 rounded-tl-sm shadow-sm'
              }`}>
                {editingId === msg.id ? (
                  <div className="space-y-2">
                    <textarea
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      className="w-full p-2 text-xs rounded bg-slate-800 text-white border border-slate-700 focus:outline-none"
                      rows={3}
                    />
                    <div className="flex gap-2 justify-end">
                      <button 
                        type="button" 
                        onClick={() => setEditingId(null)}
                        className="px-2 py-1 text-xs text-slate-400 hover:text-white"
                      >
                        Cancel
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, content: editingText } : m));
                          setEditingId(null);
                        }}
                        className="px-3 py-1 text-xs bg-indigo-500 text-white rounded font-bold"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-invert prose-xs max-w-none break-words">
                    <ReactMarkdown
                      components={{
                        code({ inline, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || '');
                          const codeText = String(children).replace(/\n$/, '');
                          return !inline ? (
                            <div className="relative my-2 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden font-mono text-[11px]">
                              <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 text-slate-400 text-[10px] font-bold uppercase border-b border-slate-800">
                                <span>{match ? match[1] : 'code'}</span>
                                <button
                                  type="button"
                                  onClick={() => handleCopyCode(codeText, msg.id)}
                                  className="flex items-center gap-1 hover:text-white"
                                >
                                  {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                  <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                                </button>
                              </div>
                              <pre className="p-3 overflow-x-auto text-amber-200">
                                <code {...props}>{children}</code>
                              </pre>
                            </div>
                          ) : (
                            <code className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-[11px]" {...props}>
                              {children}
                            </code>
                          );
                        }
                      }}
                    >
                      {msg.content || (isGenerating && index === messages.length - 1 ? 'Thinking...' : '')}
                    </ReactMarkdown>
                  </div>
                )}
              </div>

              {/* Message Actions & Meta */}
              <div className="flex items-center gap-2 text-[10px] text-slate-500 px-1">
                {msg.model && <span>{msg.model}</span>}
                <span>•</span>
                <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>

                {msg.role === 'user' && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(msg.id);
                      setEditingText(msg.content);
                    }}
                    className="hover:text-slate-300 ml-1"
                    title="Edit Message"
                  >
                    <Edit3 className="w-3 h-3" />
                  </button>
                )}

                {msg.role === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => handleRegenerate(index)}
                    className="hover:text-slate-300 ml-1 flex items-center gap-1"
                    title="Regenerate"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span className="hidden sm:inline">Retry</span>
                  </button>
                )}
              </div>

            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-4 h-4 text-slate-300" />
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* 3. Input Toolbar & Composition Bar */}
      <div className={`p-3 border-t space-y-2 ${
        theme === 'dark' ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}>
        
        {/* Attached image chip */}
        {attachedImage && (
          <div className="flex items-center gap-2 p-1.5 bg-slate-800/60 rounded-xl border border-slate-700 w-fit">
            <img src={attachedImage} alt="Attachment" className="w-8 h-8 rounded-lg object-cover" />
            <span className="text-xs text-slate-300 font-medium">Image attached</span>
            <button 
              type="button" 
              onClick={() => setAttachedImage(null)}
              className="p-1 hover:text-red-400 text-slate-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex items-end gap-2">
          {/* File attachment button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={`p-2.5 rounded-xl border transition-colors shrink-0 ${
              theme === 'dark' 
                ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300' 
                : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700'
            }`}
            title="Attach Image"
          >
            <Paperclip className="w-4 h-4" />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            className="hidden" 
          />

          {/* Voice push-to-talk button */}
          <button
            type="button"
            onClick={handleToggleVoice}
            className={`p-2.5 rounded-xl border transition-all shrink-0 ${
              isListening
                ? 'bg-red-500 text-white border-red-400 animate-pulse'
                : theme === 'dark'
                ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300'
                : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700'
            }`}
            title={isListening ? "Listening... Click to stop" : "Voice push-to-talk"}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          {/* Main textarea */}
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask JSJ AI anything (e.g., coding, reasoning, image prompts, device actions)..."
              rows={1}
              className={`w-full p-2.5 max-h-32 rounded-xl text-xs sm:text-sm border resize-none focus:outline-none transition-all ${
                theme === 'dark' 
                  ? 'bg-slate-950 border-slate-800 focus:border-indigo-500 text-slate-100' 
                  : 'bg-white border-slate-300 focus:border-indigo-500 text-slate-900'
              }`}
            />
          </div>

          {/* Send or Stop button */}
          {isGenerating ? (
            <button
              type="button"
              onClick={handleStopGeneration}
              className="p-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white shrink-0 font-bold transition-colors"
              title="Stop Generation"
            >
              <StopCircle className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={!input.trim() && !attachedImage}
              className={`p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shrink-0 font-bold transition-all ${
                (!input.trim() && !attachedImage) ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
              }`}
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Fullscreen Image Preview Modal */}
      {fullscreenImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setFullscreenImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-white hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
          <img src={fullscreenImage} alt="Fullscreen" className="max-w-full max-h-[90vh] object-contain rounded-xl" />
        </div>
      )}

    </div>
  );
};
