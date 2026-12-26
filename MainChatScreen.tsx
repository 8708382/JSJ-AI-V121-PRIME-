import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChatSession, Message } from "../types";
import ChatSidebar from "./chat/ChatSidebar";
import ChatHeader, { AVAILABLE_MODELS } from "./chat/ChatHeader";
import ChatMessagesList from "./chat/ChatMessagesList";
import ChatInputBar from "./chat/ChatInputBar";
import MobileBottomSheet from "./chat/MobileBottomSheet";
import ChatSettingsModal from "./chat/ChatSettingsModal";
import ChatImageStudioModal from "./chat/ChatImageStudioModal";
import { jsjFetch } from "../utils/api";
import { askV110, detectIntent, cleanImagePrompt, generateImageV110, editImageV110 } from "../services/AIService";
import { safeSetLocalStorage, safeGetLocalStorage } from "../services/safeStorage";
import { X, Download, Eye } from "lucide-react";

interface MainChatScreenProps {
  initialSessions?: ChatSession[];
  onSessionsChange?: (sessions: ChatSession[]) => void;
  currentLanguage?: "en" | "hi" | "ur";
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  onNavigateTab?: (tab: "chat" | "image" | "suite" | "history" | "settings") => void;
}

const DEFAULT_SESSION_ID = "session-jsj-main";

export default function MainChatScreen({
  initialSessions,
  onSessionsChange,
  theme: propTheme,
  onToggleTheme: propToggleTheme,
  onNavigateTab
}: MainChatScreenProps) {
  // Theme state: dark / light
  const [internalTheme, setInternalTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("jsj_theme") as "dark" | "light") || "dark";
  });
  const theme = propTheme || internalTheme;
  const toggleTheme = () => {
    if (propToggleTheme) {
      propToggleTheme();
    } else {
      const next = theme === "dark" ? "light" : "dark";
      setInternalTheme(next);
      safeSetLocalStorage("jsj_theme", next);
    }
  };

  // User Profile
  const [userName, setUserName] = useState<string>(() => {
    return safeGetLocalStorage("jsj_user_name", "Sohil");
  });

  const handleUpdateUserName = (newName: string) => {
    setUserName(newName);
    safeSetLocalStorage("jsj_user_name", newName);
  };

  // Sessions state
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    if (initialSessions && initialSessions.length > 0) return initialSessions;
    try {
      const saved = safeGetLocalStorage<ChatSession[] | null>("jsj_sessions", null) || 
                    safeGetLocalStorage<ChatSession[] | null>("jsj_main_chat_sessions", null);
      if (saved && Array.isArray(saved) && saved.length > 0) return saved;
    } catch (e) {
      console.warn("Could not load sessions from safe storage", e);
    }

    return [
      {
        id: DEFAULT_SESSION_ID,
        title: "Welcome to JSJ AI",
        createdAt: new Date().toISOString(),
        activeLanguage: "en",
        messages: []
      }
    ];
  });

  const [currentSessionId, setCurrentSessionId] = useState<string>(() => {
    return sessions[0]?.id || DEFAULT_SESSION_ID;
  });

  // Persist sessions
  useEffect(() => {
    try {
      if (onSessionsChange) onSessionsChange(sessions);
    } catch (e) {
      console.error(e);
    }
  }, [sessions, onSessionsChange]);

  const currentSession = sessions.find((s) => s.id === currentSessionId) || sessions[0];

  // Selected AI Model
  const [selectedModelId, setSelectedModelId] = useState<string>(() => {
    return safeGetLocalStorage("jsj_selected_model", "gemini-flash");
  });

  const handleSelectModel = (modelId: string) => {
    setSelectedModelId(modelId);
    safeSetLocalStorage("jsj_selected_model", modelId);
  };

  // UI state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [fullscreenImageUrl, setFullscreenImageUrl] = useState<string | null>(null);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  // Response generation states
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [thinkingDuration, setThinkingDuration] = useState(0);
  const timerRef = useRef<any>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const handleStopGenerating = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsAiResponding(false);
    setStreamingText("");
  };

  // Keyboard shortcut ⌘K or Ctrl+K for New Chat
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        handleNewChat();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // New Chat
  const handleNewChat = () => {
    const newId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: "New Conversation",
      createdAt: new Date().toISOString(),
      activeLanguage: "en",
      messages: []
    };
    setSessions((prev) => [newSession, ...prev]);
    setCurrentSessionId(newId);
  };

  // Delete Session
  const handleDeleteSession = (id: string) => {
    setSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== id);
      if (filtered.length === 0) {
        const fresh: ChatSession = {
          id: `session-${Date.now()}`,
          title: "New Conversation",
          createdAt: new Date().toISOString(),
          activeLanguage: "en",
          messages: []
        };
        setCurrentSessionId(fresh.id);
        return [fresh];
      }
      if (currentSessionId === id) {
        setCurrentSessionId(filtered[0].id);
      }
      return filtered;
    });
  };

  // Rename Session
  const handleRenameSession = (id: string, newTitle: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, title: newTitle } : s))
    );
  };

  // Clear current chat
  const handleClearChat = () => {
    if (!currentSession) return;
    setSessions((prev) =>
      prev.map((s) => (s.id === currentSessionId ? { ...s, messages: [] } : s))
    );
  };

  // Clear all chats
  const handleClearAllChats = () => {
    const fresh: ChatSession = {
      id: `session-${Date.now()}`,
      title: "New Conversation",
      createdAt: new Date().toISOString(),
      activeLanguage: "en",
      messages: []
    };
    setSessions([fresh]);
    setCurrentSessionId(fresh.id);
  };

  // Export current chat
  const handleExportChat = () => {
    if (!currentSession) return;
    const formatted = currentSession.messages
      .map((m) => `[${new Date(m.timestamp).toLocaleString()}] ${m.sender === "user" ? userName : "JSJ AI"}:\n${m.text}\n`)
      .join("\n----------------------------------------\n\n");

    const blob = new Blob([formatted], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jsj-ai-chat-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Text-to-Speech playback
  const handleSpeak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[*#_`~[\]]/g, "").substring(0, 350);
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.rate = 1.05;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Smooth streaming animation effect
  const streamTextSmoothly = (fullText: string, onComplete: () => void) => {
    setStreamingText("");
    const words = fullText.split(" ");
    let currentIndex = 0;
    const delay = Math.max(12, Math.min(30, Math.floor(1800 / words.length)));

    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex <= words.length) {
        setStreamingText(words.slice(0, currentIndex).join(" "));
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setStreamingText("");
          onComplete();
        }, 100);
      }
    }, delay);
  };

  // Send message and get AI response
  const handleSendMessage = async (
    text: string,
    options?: {
      attachedImage?: string | null;
      attachedDoc?: { name: string; content: string } | null;
      webSearch?: boolean;
    }
  ) => {
    if (abortControllerRef.current) {
      try { abortControllerRef.current.abort(); } catch {}
    }
    abortControllerRef.current = new AbortController();

    const userMsgId = `msg-${Date.now()}`;
    const userMessage: Message = {
      id: userMsgId,
      sender: "user",
      text,
      timestamp: new Date().toISOString(),
      containsImage: options?.attachedImage || undefined,
      attachedDocName: options?.attachedDoc?.name || undefined,
      status: "sending"
    };

    // Append user message
    const updatedMessages = [...currentSession.messages, userMessage];
    
    // Auto-update session title if it's the first message
    const updatedTitle = currentSession.messages.length === 0 
      ? text.slice(0, 28) + (text.length > 28 ? "..." : "")
      : currentSession.title;

    setSessions((prev) =>
      prev.map((s) =>
        s.id === currentSessionId
          ? { ...s, title: updatedTitle, messages: updatedMessages }
          : s
      )
    );

    // AI thinking state
    setIsAiResponding(true);
    setStreamingText("");
    setThinkingDuration(0);
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      setThinkingDuration((Date.now() - startTime) / 1000);
    }, 100);

    try {
      // Check if offline mode engine is chosen
      if (selectedModelId === "offline-engine") {
        clearInterval(timerRef.current);
        const offlineReply = `[JSJ Offline Engine v110]\nProcessed on-device locally:\n- Query: "${text}"\n- Status: OK (0ms Internet)\n- Memory cache active. Connect to Sovereign Flash for cloud search & multimodal vision.`;
        
        streamTextSmoothly(offlineReply, () => {
          const botMessage: Message = {
            id: `msg-${Date.now()}`,
            sender: "bot",
            text: offlineReply,
            timestamp: new Date().toISOString()
          };
          setSessions((prev) =>
            prev.map((s) =>
              s.id === currentSessionId
                ? { ...s, messages: [...updatedMessages, botMessage] }
                : s
            )
          );
          setIsAiResponding(false);
          if (isVoiceActive) handleSpeak(offlineReply);
        });
        return;
      }

      // === AI TOOL ROUTER (V110 Engine) ===
      const attachedImg = options?.attachedImage;
      if (attachedImg) {
        setActiveImage(attachedImg);
      }
      const targetEditImage = attachedImg || activeImage;
      const intent = detectIntent(text, !!targetEditImage);

      // Helper function to immutably update a specific message
      const updateMessage = (msgId: string, updates: Partial<Message>) => {
        setSessions((prev) =>
          prev.map((s) =>
            s.id === currentSessionId
              ? {
                  ...s,
                  messages: s.messages.map((m) =>
                    m.id === msgId ? { ...m, ...updates } : m
                  )
                }
              : s
          )
        );
      };

      // 1. IMAGE GENERATE ROUTE
      if (intent === "IMAGE_GENERATE") {
        const cleanPrompt = cleanImagePrompt(text);
        const botMessageId = `msg-img-${Date.now()}`;

        // Step 1: Create placeholder with loading: true
        const loadingMessage: Message = {
          id: botMessageId,
          sender: "bot",
          text: `Creating artwork for **"${cleanPrompt}"**...`,
          timestamp: new Date().toISOString(),
          type: "image",
          loading: true,
          prompt: cleanPrompt,
          originalImagePrompt: cleanPrompt
        };

        setSessions((prev) =>
          prev.map((s) =>
            s.id === currentSessionId
              ? { ...s, messages: [...updatedMessages, loadingMessage] }
              : s
          )
        );
        setIsAiResponding(false);

        // Step 2 & 3: Call Image API and update SAME message ID
        try {
          const imgResult = await generateImageV110(cleanPrompt);
          clearInterval(timerRef.current);

          if (imgResult.success && imgResult.imageUrl) {
            setActiveImage(imgResult.imageUrl);
            updateMessage(botMessageId, {
              type: "image",
              loading: false,
              imageUrl: imgResult.imageUrl,
              containsImage: imgResult.imageUrl,
              prompt: cleanPrompt,
              text: `Here is your generated image for **"${cleanPrompt}"**:`,
              error: null
            });
            if (isVoiceActive) handleSpeak(`I have generated your image for ${cleanPrompt}.`);
          } else {
            updateMessage(botMessageId, {
              type: "image",
              loading: false,
              error: imgResult.error || "Failed to generate image"
            });
          }
        } catch (genError: any) {
          clearInterval(timerRef.current);
          console.error("IMAGE GENERATION ERROR:", genError);
          updateMessage(botMessageId, {
            type: "image",
            loading: false,
            error: genError.message || "Failed to generate image"
          });
        }
        return;
      }

      // 2. IMAGE EDIT ROUTE
      if (intent === "IMAGE_EDIT") {
        if (!targetEditImage) {
          clearInterval(timerRef.current);
          const warnMsg: Message = {
            id: `msg-warn-${Date.now()}`,
            sender: "bot",
            text: "Please upload or select an image first before asking to edit.",
            timestamp: new Date().toISOString()
          };
          setSessions((prev) =>
            prev.map((s) =>
              s.id === currentSessionId
                ? { ...s, messages: [...updatedMessages, warnMsg] }
                : s
            )
          );
          setIsAiResponding(false);
          return;
        }

        let feature = "edit";
        const lower = text.toLowerCase();
        if (lower.includes("remove") || lower.includes("bg")) feature = "remove-bg";
        else if (lower.includes("enhance") || lower.includes("hd") || lower.includes("upscale")) feature = "enhance";
        else if (lower.includes("avatar") || lower.includes("anime") || lower.includes("cartoon")) feature = "avatar";

        const botMessageId = `msg-edit-${Date.now()}`;

        // Step 1: Create placeholder with loading: true
        const loadingMessage: Message = {
          id: botMessageId,
          sender: "bot",
          text: `Editing your image...`,
          timestamp: new Date().toISOString(),
          type: "image",
          loading: true,
          prompt: text,
          originalImagePrompt: text
        };

        setSessions((prev) =>
          prev.map((s) =>
            s.id === currentSessionId
              ? { ...s, messages: [...updatedMessages, loadingMessage] }
              : s
          )
        );
        setIsAiResponding(false);

        // Step 2 & 3: Call Vision Studio & /api/edit-image API and update SAME message ID
        try {
          const editResult = await editImageV110(targetEditImage, text, feature);
          clearInterval(timerRef.current);

          if (editResult.success && editResult.imageUrl) {
            setActiveImage(editResult.imageUrl);
            updateMessage(botMessageId, {
              type: "image",
              loading: false,
              imageUrl: editResult.imageUrl,
              containsImage: editResult.imageUrl,
              prompt: text,
              text: `Here is your edited image:`,
              error: null
            });
            if (isVoiceActive) handleSpeak("Image edited successfully.");
          } else {
            updateMessage(botMessageId, {
              type: "image",
              loading: false,
              error: editResult.error || "Failed to edit image"
            });
          }
        } catch (editErr: any) {
          clearInterval(timerRef.current);
          console.error("IMAGE EDIT ERROR:", editErr);
          updateMessage(botMessageId, {
            type: "image",
            loading: false,
            error: editErr.message || "Failed to edit image"
          });
        }
        return;
      }

      // 3. STANDARD CHAT ROUTE (V110 AI Core)
      // Prepare history
      const historyPayload = currentSession.messages.slice(-8).map((m) => ({
        role: m.sender === "user" ? "user" : "model",
        content: m.text
      }));

      const v110Options: any = {
        mode: isVoiceActive ? "voice" : "chat",
        history: historyPayload,
        webSearchEnabled: options?.webSearch || false,
        model: selectedModelId,
        userName,
        attachedImage: options?.attachedImage || undefined,
        attachedDoc: options?.attachedDoc || undefined
      };

      const data = await askV110(text, v110Options);

      clearInterval(timerRef.current);

      if (!data.success && data.error) {
        throw new Error(data.error);
      }

      let aiReply = data.reply || data.response || "No response received from AI.";

      // Check if the LLM returned an IMAGE_GENERATE action directive
      const actionMatch = aiReply.match(/(?:action|ACTION):\s*IMAGE_GENERATE\s*(?:\[prompt:\s*([\s\S]*?)\]|[\n\r]+prompt:\s*([^\n\r]+)|[:\s]+(.*))/i);
      if (actionMatch) {
        const rawActionPrompt = (actionMatch[1] || actionMatch[2] || actionMatch[3] || text).trim();
        const cleanActionPrompt = cleanImagePrompt(rawActionPrompt);
        const botMessageId = `msg-action-img-${Date.now()}`;

        // 1. Instantly render loading placeholder in chat
        const loadingMessage: Message = {
          id: botMessageId,
          sender: "bot",
          text: `Creating artwork for **"${cleanActionPrompt}"**...`,
          timestamp: new Date().toISOString(),
          type: "image",
          loading: true,
          prompt: cleanActionPrompt,
          originalImagePrompt: cleanActionPrompt
        };

        setSessions((prev) =>
          prev.map((s) =>
            s.id === currentSessionId
              ? { ...s, messages: [...updatedMessages, loadingMessage] }
              : s
          )
        );
        setIsAiResponding(false);

        // 2. Generate image
        const actionImg = await generateImageV110(cleanActionPrompt);

        // 3. Replace loading placeholder with generated image
        setSessions((prev) =>
          prev.map((s) =>
            s.id === currentSessionId
              ? {
                  ...s,
                  messages: s.messages.map((m) =>
                    m.id === botMessageId
                      ? {
                          ...m,
                          type: "image",
                          loading: false,
                          imageUrl: actionImg.imageUrl,
                          containsImage: actionImg.imageUrl,
                          text: `Here is your generated image for **"${cleanActionPrompt}"**:`
                        }
                      : m
                  )
                }
              : s
          )
        );

        if (isVoiceActive) handleSpeak(`Generated your picture for ${cleanActionPrompt}`);
        return;
      }
      
      // If fallback was automatically triggered, log for debugging
      if (data.fallbackTriggered && data.fallbackReason) {
        console.log(`[AI Fallback Active]: ${data.fallbackReason}`);
      }

      const searchSources = data.citations || data.searchSources;

      // Handle V115 Image Artifacts
      if (data.image) {
        setActiveImage(data.image);
      }

      // Stream the response smoothly
      streamTextSmoothly(aiReply, () => {
        const botMessage: Message = {
          id: `msg-${Date.now()}`,
          sender: "bot",
          text: aiReply,
          timestamp: new Date().toISOString(),
          searchSources,
          type: data.image ? "image" : "text",
          imageUrl: data.image || undefined,
          containsImage: data.image || undefined,
          task: data.taskId
            ? {
                id: data.taskId,
                title: `TaskGraph V4 DAG (${data.agent || "PLANNING_AGENT"})`,
                status: "IN_PROGRESS",
                progress: data.taskProgress || 35
              }
            : data.task,
          actions: data.requiresApproval && data.approvalRequest
            ? [
                ...(data.actions || []),
                {
                  id: data.approvalRequest.id,
                  action: data.approvalRequest.action,
                  reason: data.approvalRequest.why,
                  risk: data.approvalRequest.risk,
                  expectedResult: data.approvalRequest.whatWillHappen,
                  status: "PENDING_APPROVAL"
                }
              ]
            : data.actions,
          copilotPlan: data.copilotPlan,
          changeSet: (data as any).changeSet,
          routeUsed: data.routeUsed || data.agent,
          targetDevice: data.targetDevice,
          checkpointId: data.checkpointId,
          offlineQueued: data.offlineQueued,
          meshContext: data.context
        };

        // Mark user message delivered
        const finalizedUserMessages = updatedMessages.map(m => m.id === userMsgId ? { ...m, status: "delivered" as const } : m);

        setSessions((prev) =>
          prev.map((s) =>
            s.id === currentSessionId
              ? { ...s, messages: [...finalizedUserMessages, botMessage] }
              : s
          )
        );
        setIsAiResponding(false);

        if (isVoiceActive) {
          handleSpeak(aiReply);
        }
      });

    } catch (err: any) {
      clearInterval(timerRef.current);
      console.error("Chat error:", err);
      // Mark user message failed
      const failedUserMessages = updatedMessages.map(m => m.id === userMsgId ? { ...m, status: "failed" as const } : m);
      const errorMessage: Message = {
        id: `msg-${Date.now()}`,
        sender: "bot",
        text: `⚠️ **Connection Error:** ${err.message || "Failed to contact JSJ AI server."}\n\n*Tips:* Check your internet connection or verify your API key in Settings.`,
        timestamp: new Date().toISOString()
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentSessionId
            ? { ...s, messages: [...failedUserMessages, errorMessage] }
            : s
        )
      );
      setIsAiResponding(false);
    }
  };

  // Quick Action cards handler
  const handleQuickAction = (actionType: "image" | "ask" | "voice" | "file") => {
    if (actionType === "image") {
      setImageModalOpen(true);
    } else if (actionType === "ask") {
      handleSendMessage("Explain quantum computing and neural network transformers in simple Hindi and English with everyday examples.");
    } else if (actionType === "voice") {
      setIsVoiceActive(true);
      handleSendMessage("Hello JSJ AI! Tell me about yourself and what you can do for me.");
    } else if (actionType === "file") {
      // Simulate click or provide sample code to analyze
      handleSendMessage("Please analyze this TypeScript architecture pattern:\n```typescript\ninterface SovereignCore {\n  modelId: string;\n  offline: boolean;\n  route(task: string): Promise<string>;\n}\n```\nHow can we optimize its resilience and latency?");
    }
  };

  // Inline Image Generated callback
  const handleImageGenerated = (imageUrl: string, prompt: string) => {
    const userMsg: Message = {
      id: `msg-${Date.now()}-u`,
      sender: "user",
      text: `Create an image: ${prompt}`,
      timestamp: new Date().toISOString()
    };
    const botMsg: Message = {
      id: `msg-${Date.now()}-b`,
      sender: "bot",
      text: `Here is your generated creation for **"${prompt}"**:`,
      timestamp: new Date().toISOString(),
      containsImage: imageUrl,
      originalImagePrompt: prompt
    };

    setSessions((prev) =>
      prev.map((s) =>
        s.id === currentSessionId
          ? { ...s, messages: [...s.messages, userMsg, botMsg] }
          : s
      )
    );
  };

  const activeModelObj = AVAILABLE_MODELS.find((m) => m.id === selectedModelId) || AVAILABLE_MODELS[0];

  return (
    <div className={`flex h-full w-full overflow-hidden transition-colors ${
      theme === "dark" ? "bg-[#0B0F14] text-[#F5F7FA]" : "bg-[#F8FAFC] text-slate-900"
    }`}>
      {/* 1. Sidebar */}
      <ChatSidebar
        theme={theme}
        onToggleTheme={toggleTheme}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={(id) => setCurrentSessionId(id)}
        onNewChat={handleNewChat}
        onDeleteSession={handleDeleteSession}
        onRenameSession={handleRenameSession}
        onOpenSettings={() => setSettingsModalOpen(true)}
        onNavigateTab={onNavigateTab}
        userName={userName}
        activeModelName={activeModelObj.name}
      />

      {/* 2. Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* Header (☰ JSJ AI ⋮) */}
        <ChatHeader
          theme={theme}
          onToggleSidebar={() => {
            if (window.innerWidth < 1024) {
              setMobileSheetOpen(true);
            } else {
              setSidebarOpen(!sidebarOpen);
            }
          }}
          onToggleTheme={toggleTheme}
          selectedModelId={selectedModelId}
          onSelectModel={handleSelectModel}
          onClearChat={handleClearChat}
          onExportChat={handleExportChat}
          onOpenSettings={() => setSettingsModalOpen(true)}
          onToggleVoice={() => setIsVoiceActive(!isVoiceActive)}
          isVoiceActive={isVoiceActive}
        />

        {/* Messages Stream */}
        <ChatMessagesList
          theme={theme}
          messages={currentSession.messages}
          userName={userName}
          isAiResponding={isAiResponding}
          streamingText={streamingText}
          thinkingDuration={thinkingDuration}
          onQuickAction={handleQuickAction}
          onRegenerate={(prompt) => handleSendMessage(prompt)}
          onSpeak={handleSpeak}
          onImageClick={(url) => setFullscreenImageUrl(url)}
          onRetry={(msg) => handleSendMessage(msg.text, { attachedImage: msg.containsImage })}
        />

        {/* Chat Input Bar (📎 Ask JSJ anything... 🎤 ➤) */}
        <ChatInputBar
          theme={theme}
          onSendMessage={handleSendMessage}
          disabled={isAiResponding}
          onOpenImageModal={() => setImageModalOpen(true)}
          isAiResponding={isAiResponding}
          onStopGenerating={handleStopGenerating}
        />
      </main>

      {/* 3. Mobile Bottom Sheet */}
      <MobileBottomSheet
        isOpen={mobileSheetOpen}
        onClose={() => setMobileSheetOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewChat={handleNewChat}
        onOpenSettings={() => setSettingsModalOpen(true)}
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={(id) => setCurrentSessionId(id)}
      />

      {/* 4. Settings Modal */}
      <ChatSettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        userName={userName}
        onUpdateUserName={handleUpdateUserName}
        selectedModelId={selectedModelId}
        onSelectModel={handleSelectModel}
        onClearAllChats={handleClearAllChats}
      />

      {/* 5. Image Creation Studio Modal */}
      <ChatImageStudioModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        theme={theme}
        onImageGenerated={handleImageGenerated}
      />

      {/* 6. Fullscreen Image Modal Preview */}
      {fullscreenImageUrl && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setFullscreenImageUrl(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-black">
            <img
              src={fullscreenImageUrl}
              alt="Fullscreen Preview"
              className="w-full h-full object-contain"
            />
            <div className="absolute top-3 right-3 flex items-center gap-2">
              <a
                href={fullscreenImageUrl}
                download={`jsj-image-${Date.now()}.png`}
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-xl bg-black/80 hover:bg-black text-white border border-slate-700 transition"
                title="Download image"
              >
                <Download className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setFullscreenImageUrl(null)}
                className="p-2 rounded-xl bg-black/80 hover:bg-black text-white border border-slate-700 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
