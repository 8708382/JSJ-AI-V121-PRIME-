import React, { useState, useRef } from 'react';
import { 
  Send, Sparkles, RefreshCw, Lock, 
  Settings, Sliders, MessageCircle, Globe, Image as ImageIcon,
  Download, Mic, AlertCircle, Play, Pause, Database, Cpu, Check, Trash2, Eye, Mail, FileText
} from 'lucide-react';

// Import newly created JSJ AI v37 Subsystems
import { OmniRouter } from '../omni/OmniRouter';
import { IntentEngine } from '../brain/IntentEngine';
import { MemoryFusion } from '../brain/MemoryFusion';
import { KnowledgeVault } from '../brain/KnowledgeVault';
import { DecisionCore } from '../brain/DecisionCore';
import { WorkflowBuilder, CustomWorkflow } from '../automation/WorkflowBuilder';
import { TaskScheduler } from '../automation/TaskScheduler';
import { CRMManager, LeadItem } from '../business/CRMManager';
import { InvoiceGenerator, InvoicePayload } from '../business/InvoiceGenerator';
import { LeadTracker } from '../business/LeadTracker';
import { AnalyticsDashboard } from '../business/AnalyticsDashboard';
import { ImageGenerator } from '../media/ImageGenerator';
import { VideoCreator } from '../media/VideoCreator';
import { VoiceCloner } from '../media/VoiceCloner';
import { AvatarEngine } from '../media/AvatarEngine';
import { QuantumVault } from '../security/QuantumVault';
import { ThreatMonitor } from '../security/ThreatMonitor';
import { SecureAudit } from '../security/SecureAudit';
import { ZeroTrustEngine } from '../security/ZeroTrustEngine';

interface V37OmniConnectSuiteProps {
  theme: 'dark' | 'light';
  profile: any;
}

export default function V37OmniConnectSuite({ theme, profile }: V37OmniConnectSuiteProps) {
  // Initialize standard classes
  const omniRouter = useRef<any>(new OmniRouter()).current;
  const intentEngine = useRef<any>(new IntentEngine()).current;
  const memoryFusion = useRef<any>(new MemoryFusion()).current;
  const knowledgeVault = useRef<any>(new KnowledgeVault()).current;
  const decisionCore = useRef<any>(new DecisionCore()).current;
  const workflowBuilder = useRef<any>(new WorkflowBuilder()).current;
  const taskScheduler = useRef<any>(new TaskScheduler()).current;
  const crmManager = useRef<any>(new CRMManager()).current;
  const invoiceGenerator = useRef<any>(new InvoiceGenerator()).current;
  const leadTracker = useRef<any>(new LeadTracker()).current;
  const analyticsDashboard = useRef<any>(new AnalyticsDashboard()).current;
  const imageGen = useRef<any>(new ImageGenerator()).current;
  const videoCreator = useRef<any>(new VideoCreator()).current;
  const voiceCloner = useRef<any>(new VoiceCloner()).current;
  const avatarEngine = useRef<any>(new AvatarEngine()).current;
  const quantumVault = useRef<any>(new QuantumVault()).current;
  const threatMonitor = useRef<any>(new ThreatMonitor()).current;
  const secureAudit = useRef<any>(new SecureAudit()).current;
  const zeroTrustEngine = useRef<any>(new ZeroTrustEngine()).current;

  // Active v37 subtab
  const [v37ActiveTab, setV37ActiveTab] = useState<'omniInbox' | 'smartAutomation' | 'businessCenter' | 'mediaStudio' | 'quantumSecurity'>('omniInbox');

  // ================= STATE DECLARATIONS =================

  // A. Omni Inbox State
  const [activeOmniChannel, setActiveOmniChannel] = useState<'whatsapp' | 'telegram' | 'email' | 'webchat'>('whatsapp');
  const [omniRecipient, setOmniRecipient] = useState<string>("+91 99887 76655");
  const [omniMessageText, setOmniMessageText] = useState<string>("Sohil Bhai, message routing automated trial is ready!");
  const [omniInboxMessages, setOmniInboxMessages] = useState<any[]>([
    { id: 'm1', source: 'whatsapp', sender: '+91 98765 43210', content: 'Sohil Bhai, client signup automated trigger working!', timestamp: '2 mins ago', status: 'pending' },
    { id: 'm2', source: 'telegram', sender: '@QuantumCore', content: 'Alert: threat monitor audited Port 3000.', timestamp: '15 mins ago', status: 'routed' },
    { id: 'm3', source: 'email', sender: 'lead@v37enterprise.com', content: 'Request schema for React generator layout files.', timestamp: '1 hour ago', status: 'replied' },
    { id: 'm4', source: 'webchat', sender: 'Guest_2901', content: 'Hello, need quick pricing details.', timestamp: '3 hours ago', status: 'pending' }
  ]);
  const [routingLog, setRoutingLog] = useState<string[]>(["[OMNI_ROUTER]: Online. Standing by at Port 3000."]);
  const [isSendingOmni, setIsSendingOmni] = useState<boolean>(false);

  // Incoming webhook simulate state
  const [incomingSimulatedMsg, setIncomingSimulatedMsg] = useState<string>("I want to subscribe to v37 Premium plan");
  const [webhookLogs, setWebhookLogs] = useState<string[]>([]);

  // B. Automation & Workflow States
  const [workflowsList, setWorkflowsList] = useState<any[]>(() => workflowBuilder.getWorkflows());
  const [scheduledTasks, setScheduledTasks] = useState<any[]>(() => taskScheduler.getScheduledTasks());
  const [newWfName, setNewWfName] = useState<string>("Lead Whatsapp Greeting");
  const [newWfTrigger, setNewWfTrigger] = useState<string>("client_signup");
  const [newWfChannel, setNewWfChannel] = useState<'whatsapp' | 'telegram' | 'email' | 'webchat'>('whatsapp');
  const [newWfTemplate, setNewWfTemplate] = useState<string>("Thank you for registering with v37 Ultimate!");

  // C. CRM & Invoice States
  const [leadsList, setLeadsList] = useState<LeadItem[]>(() => crmManager.getLeads());
  const [activeLeadId, setActiveLeadId] = useState<string>('l1');
  const [analyticsMetrics, setAnalyticsMetrics] = useState<any>(() => analyticsDashboard.getMetrics());
  
  // Invoice Inputs
  const [invoiceClientName, setInvoiceClientName] = useState<string>("Kunal Sharma");
  const [invoiceItemDesc, setInvoiceItemDesc] = useState<string>("JSJ AI v37 Enterprise Setup Consultation");
  const [invoiceItemRate, setInvoiceItemRate] = useState<number>(150);
  const [invoiceItemHours, setInvoiceItemHours] = useState<number>(35);
  const [invoiceTaxRate, setInvoiceTaxRate] = useState<number>(18); // GST
  const [generatedInvoiceText, setGeneratedInvoiceText] = useState<string>("");

  // D. AI Media Studio States
  const [mediaPrompt, setMediaPrompt] = useState<string>("Futuristic server base styled with glowing green grids and indigo cables, top quality rendering");
  const [mediaResolution, setMediaResolution] = useState<string>("1920x1080");
  const [isMediaGenerating, setIsMediaGenerating] = useState<boolean>(false);
  const [generatedMediaImage, setGeneratedMediaImage] = useState<string>("");
  
  const [videoPrompt, setVideoPrompt] = useState<string>("Holographic cybernetic brain floating in high tech data room loop.");
  const [isCreatingVideo, setIsCreatingVideo] = useState<boolean>(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string>("");

  const [voiceSampleUrl, setVoiceSampleUrl] = useState<string>("https://sample-voice.mp3");
  const [isCloningVoice, setIsCloningVoice] = useState<boolean>(false);
  const [clonedVoiceId, setClonedVoiceId] = useState<string>("");

  const [avatarEmotion, setAvatarEmotion] = useState<'happy' | 'neutral' | 'focused'>('focused');
  const [renderedAvatarIcon, setRenderedAvatarIcon] = useState<string>("🛡️");

  // E. Quantum Security States
  const [quantumVaultKeys, setQuantumVaultKeys] = useState<Record<string, string>>(() => {
    return {
      GEMINI_API_KEY: "••••••••••••••••••••••••••••",
      WHATSAPP_API_TOKEN: "••••••••••••••••••••••••••••",
      FIREBASE_CONFIG: "••••••••••••••••••••••••••••"
    };
  });
  const [newSecretKeyName, setNewSecretKeyName] = useState<string>("OPENAI_API_KEY");
  const [newSecretKeyValue, setNewSecretKeyValue] = useState<string>("");
  const [secAuditList, setSecAuditList] = useState<any[]>(() => secureAudit.getReport());
  const [liveThreatList, setLiveThreatList] = useState<any[]>(() => threatMonitor.getLiveThreats());
  const [zeroTrustToken, setZeroTrustToken] = useState<string>("JSJ_TRUST_TOKEN_v37_9921_ALPHA");
  const [isZeroTrustValid, setIsZeroTrustValid] = useState<boolean>(true);

  // ================= LOGICAL ROUTINES =================

  // Core messaging deploy route
  const handleSendOmniMessage = () => {
    if (!omniMessageText.trim()) return;
    setIsSendingOmni(true);
    setRoutingLog(prev => [...prev, `[ROUTING]: Preparing payload for ${activeOmniChannel} channel to: ${omniRecipient}`]);

    setTimeout(() => {
      // Execute standard router route action
      const resultObj: any = omniRouter.routeOutbound(activeOmniChannel, omniRecipient, omniMessageText);
      
      setRoutingLog(prev => [
        ...prev,
        `[${activeOmniChannel.toUpperCase()} STATUS]: ${resultObj?.status ? String(resultObj.status).toUpperCase() : 'OK'}`,
        `[GATEWAY_RESPONSE]: Response registered under ID ${resultObj?.gatewayId || 'GW-' + Date.now()}`,
        `[QUANTUM_SEALING]: Sealed outbound parameters.`
      ]);

      // Append live sent message to dynamic feed status list
      setOmniInboxMessages(prev => [
        {
          id: `sent-${Date.now()}`,
          source: activeOmniChannel,
          sender: `To: ${omniRecipient}`,
          content: omniMessageText,
          timestamp: 'Just Now',
          status: 'replied'
        },
        ...prev
      ]);

      setIsSendingOmni(false);
      setOmniMessageText("");
    }, 1100);
  };

  // Simulate incoming webhook payload with smart AI Auto-Replier and classification
  const handleSimulateWebhook = () => {
    if (!incomingSimulatedMsg.trim()) return;
    setWebhookLogs([`[WEBHOOK_RECEIVER]: Received inbound HTTP payload on isolated Port 3000`]);

    setTimeout(() => {
      // 1. Process Intent
      const analysis = intentEngine.analyze(incomingSimulatedMsg);
      // 2. Query Knowledge base if matches FAQ topics
      const FAQTopic = analysis.intent === 'unclassified' ? 'pricing' : analysis.intent;
      const knowledgeResponse = knowledgeVault.lookup(FAQTopic);

      // 3. Consult Decision Engine for reply parameters & priorities
      const decision = decisionCore.evaluateMessage({
        id: `m-${Date.now()}`,
        content: incomingSimulatedMsg,
        sender: '+91 99999 11111',
        source: 'whatsapp',
        timestamp: new Date().toISOString()
      }, analysis);

      // 4. Memory Fusion combining
      const fusionMemory = memoryFusion.fuse(
        ["Sohil Boss prefers dark theme presets", "Port 3000 is isolated"],
        `User payload: "${incomingSimulatedMsg}"`
      );

      setWebhookLogs(prev => [
        ...prev,
        `[CLASSIFIED]: Intent matching found: "${analysis.intent.toUpperCase()}" (Confidence: ${analysis.confidence * 100}%)`,
        `[DECISION_ENGINE]: Priority evaluated: "${decision.priority.toUpperCase()}" (Rule: ${decision.ruleMatched})`,
        `[KNOWLEDGE_VAULT]: FAQ search returned: "${knowledgeResponse.substring(0, 45)}..."`,
        `[MEMORY_FUSION]: Integrated memory tags into session context ledger.`,
        `[ROUTING]: Dispatching instant AutoResponder feedback...`
      ]);

      // Add incoming to inbox list
      setOmniInboxMessages(prev => [
        {
          id: `incoming-${Date.now()}`,
          source: 'whatsapp',
          sender: '+91 99999 11111',
          content: incomingSimulatedMsg,
          timestamp: 'Just Now',
          status: 'routed'
        },
        {
          id: `auto-${Date.now()}`,
          source: 'whatsapp',
          sender: '🤖 Auto Reply',
          content: `Re: ${knowledgeResponse}`,
          timestamp: 'Just Now',
          status: 'replied'
        },
        ...prev
      ]);

      setIncomingSimulatedMsg("");
    }, 1200);
  };

  // Create custom Automation workflow
  const handleCreateWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWfName.trim() || !newWfTemplate.trim()) return;
    
    const count = workflowsList.length + 1;
    const newWf: CustomWorkflow = {
      id: `wf-${count}`,
      name: newWfName,
      triggerEvent: newWfTrigger,
      actionChannel: newWfChannel,
      actionTemplate: newWfTemplate,
      active: true
    };

    workflowBuilder.addWorkflow(newWf);
    setWorkflowsList(workflowBuilder.getWorkflows());
    
    // Trigger live visual log alert
    setRoutingLog(prev => [
      ...prev,
      `[AUTOMATION_REGISTRY]: Successfully deployed custom workflow trigger rule: "${newWfName}"`,
      `[TRIGGER_ENGINE]: Registered hook event for client trigger: "${newWfTrigger}".`
    ]);

    // reset inputs
    setNewWfName("Custom Sync Notification");
    setNewWfTemplate("New server log captured on Port 3000!");
  };

  // Toggle workflow activation flag
  const toggleWorkflowStatus = (id: string) => {
    workflowBuilder.toggleWorkflow(id);
    setWorkflowsList(workflowBuilder.getWorkflows());
  };

  // Compile Invoice PDF text layout using Enterprise Invoice Generator
  const handleCompileInvoice = () => {
    const payload: InvoicePayload = {
      clientName: invoiceClientName,
      items: [
        {
          desc: invoiceItemDesc,
          rate: invoiceItemRate,
          hours: invoiceItemHours
        }
      ],
      taxRate: invoiceTaxRate
    };

    const docStr = invoiceGenerator.generatePDFMock(payload);
    setGeneratedInvoiceText(docStr);
  };

  // Trigger AI Image Scenery Synthesis
  const handleSynthesizeImage = () => {
    if (!mediaPrompt.trim()) return;
    setIsMediaGenerating(true);
    setTimeout(() => {
      const generatedUrl = imageGen.generate(mediaPrompt, mediaResolution);
      setGeneratedMediaImage(generatedUrl);
      setIsMediaGenerating(false);
    }, 1500);
  };

  // Trigger Cinematic Video Synthesis
  const handleSynthesizeVideo = () => {
    if (!videoPrompt.trim()) return;
    setIsCreatingVideo(true);
    setTimeout(() => {
      const vidUrl = videoCreator.create(videoPrompt, "1080p");
      setGeneratedVideoUrl(vidUrl);
      setIsCreatingVideo(false);
    }, 1600);
  };

  // Clone Vocal Tone
  const handleCloneVoice = () => {
    if (!voiceSampleUrl.trim()) return;
    setIsCloningVoice(true);
    setTimeout(() => {
      const vId = voiceCloner.clone(voiceSampleUrl);
      setClonedVoiceId(vId);
      setIsCloningVoice(false);
    }, 1200);
  };

  // Adjust Avatar mood parameters
  const adjustAvatarEmotion = (emotion: 'happy' | 'neutral' | 'focused') => {
    setAvatarEmotion(emotion);
    const badge = avatarEngine.getEmotionIndex(emotion);
    setRenderedAvatarIcon(badge);
  };

  // Register secret credentials inside QuantumVault securely
  const handleRegisterSecret = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSecretKeyName.trim() || !newSecretKeyValue.trim()) return;

    // Encrypt via QuantumVault encryption method
    const encryptedVal = quantumVault.encryptKeys(newSecretKeyValue);

    setQuantumVaultKeys(prev => ({
      ...prev,
      [newSecretKeyName]: encryptedVal.substring(0, 15) + "••••••••••"
    }));

    setRoutingLog(prev => [
      ...prev,
      `[QUANTUM_VAULT]: Encrypted and registered secret credential variable: "${newSecretKeyName}" successfully.`
    ]);

    setNewSecretKeyName("");
    setNewSecretKeyValue("");
  };

  // Run Zero Trust token authenticity checks
  const handleCheckZeroTrust = () => {
    const isValid = zeroTrustEngine.validateUserToken(zeroTrustToken);
    setIsZeroTrustValid(isValid);
  };

  // Get active selected lead context logs
  const getSelectedLeadLogs = () => {
    const activeLeadObj = leadsList.find(l => l.id === activeLeadId);
    if (!activeLeadObj) return [];
    return leadTracker.getHistory(activeLeadObj.name);
  };


  return (
    <div className="space-y-4 animate-fadeIn text-left">
      {/* 🚀 Ultra-Premium Javelin Header Bar */}
      <div className="p-4 bg-gradient-to-r from-slate-950 via-[#0a1835] to-slate-950 border border-indigo-500/30 rounded-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent top-0" />
        <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-1 my-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[8px] tracking-widest bg-cyan-500/20 text-cyan-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase border border-cyan-500/30 animate-pulse">v37 OmniConnect Ultimate Active</span>
            <span className="text-[8.5px] tracking-wider bg-indigo-500/10 text-indigo-400 font-extrabold px-2 py-0.5 rounded-full uppercase border border-indigo-500/20 font-mono">Codename: OmniBrain</span>
          </div>

          <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-1.5 uppercase">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-spin" />
            OMNICONNECT COMMAND STATION
          </h3>
          <p className="text-[10.5px] text-slate-400 leading-normal max-w-xl">Unified Inbox, Smart Multi-Channel Gateways, CRM Actions, Business Invoice Compilers, Synthesized AI Media, and Quantum-Audit Shielding.</p>
        </div>

        {/* Port and Latency Stats Grid */}
        <div className="relative z-10 grid grid-cols-2 bg-black/50 border border-indigo-950/80 p-3 rounded-xl gap-x-5 gap-y-1">
          <div>
            <span className="text-[8px] font-mono text-slate-500 block leading-none">LATENCY:</span>
            <span className="text-xs font-mono font-black text-emerald-400">1ms (v37 Core)</span>
          </div>
          <div>
            <span className="text-[8px] font-mono text-slate-500 block leading-none">LISTEN PORT:</span>
            <span className="text-xs font-mono font-black text-cyan-400">@PORT_3000</span>
          </div>
          <div className="col-span-2 border-t border-slate-900 mt-1.5 pt-1.5 flex justify-between items-center">
            <span className="text-[7.5px] font-mono text-indigo-300 uppercase">Database synchronization</span>
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
          </div>
        </div>
      </div>

      {/* ⚡ v37 Tab Selections Panel */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-1.5 p-1 bg-slate-950 border border-indigo-950/80 rounded-2xl">
        {[
          { id: 'omniInbox', emoji: '💬', label: 'Omni Inbox' },
          { id: 'smartAutomation', emoji: '⚡', label: 'Automation rules' },
          { id: 'businessCenter', emoji: '💼', label: 'Business Suite' },
          { id: 'mediaStudio', emoji: '🎬', label: 'AI Media Studio' },
          { id: 'quantumSecurity', emoji: '🛡', label: 'Quantum Shield' }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setV37ActiveTab(tab.id as any)}
            className={`px-3 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition duration-200 ${
              v37ActiveTab === tab.id
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/20 border border-indigo-500'
                : 'bg-slate-900/50 hover:bg-slate-900 text-slate-400 hover:text-slate-200'
            } ${tab.id === 'quantumSecurity' ? 'col-span-2 md:col-span-1' : ''}`}
          >
            <span>{tab.emoji}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ========================================================== */}
      {/* ======================= TAB CHASSIS ====================== */}
      {/* ========================================================== */}
      <div className="bg-slate-950/30 border border-indigo-950/60 p-4 rounded-3xl min-h-[460px] space-y-4">
        
        {/* =============== A. OMNI INBOX SUB-TAB =============== */}
        {v37ActiveTab === 'omniInbox' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-indigo-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-cyan-400" />
                  Unified Omni-Inbox & Gateway Hub
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5 font-sans">Multi-channel routing pipeline. Sent messages auto-resolve and trigger live responses.</p>
              </div>
              <span className="text-[8px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded uppercase font-black font-mono">ONLINE AT PORT: 3000</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Left Column: Dispatcher Gateways */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Outbound Messaging Console */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-cyan-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Outbound Gateway Sender</span>
                  
                  {/* Mini channel selectors */}
                  <div className="grid grid-cols-4 gap-1">
                    {(['whatsapp', 'telegram', 'email', 'webchat'] as const).map(ch => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => {
                          setActiveOmniChannel(ch);
                          if (ch === 'whatsapp') setOmniRecipient("+91 99887 76655");
                          if (ch === 'telegram') setOmniRecipient("@SohilBoss");
                          if (ch === 'email') setOmniRecipient("admin@jsjai.com");
                          if (ch === 'webchat') setOmniRecipient("PortalUser_88");
                        }}
                        className={`py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider border transition ${
                          activeOmniChannel === ch 
                            ? 'bg-cyan-500/15 border-cyan-400 text-cyan-400' 
                            : 'bg-black/40 border-slate-850 text-slate-500'
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div>
                      <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Recipient Address</span>
                      <input 
                        type="text" 
                        value={omniRecipient}
                        onChange={(e) => setOmniRecipient(e.target.value)}
                        className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl text-xs focus:outline-none focus:border-cyan-500 font-mono"
                      />
                    </div>

                    <div>
                      <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Message parameters</span>
                      <textarea
                        value={omniMessageText}
                        onChange={(e) => setOmniMessageText(e.target.value)}
                        rows={2}
                        className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl text-xs focus:outline-none focus:border-cyan-500 font-sans"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleSendOmniMessage}
                      disabled={isSendingOmni}
                      className="w-full py-2.5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-705 text-white font-extrabold uppercase rounded-xl text-[10px] tracking-wider transition flex items-center justify-center gap-1.5"
                    >
                      {isSendingOmni ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3 h-3" />}
                      <span>Deploy Outbound Message</span>
                    </button>
                  </div>
                </div>

                {/* Simulated Inbound HTTP Webhooks Receiver */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-amber-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Simulate Inbound HTTP Webhook</span>
                  <p className="text-[9.5px] text-slate-500">Inject an inbound message to verify the complete Intent engine parser & automated AutoResponder replies.</p>
                  
                  <div className="space-y-2">
                    <input 
                      type="text" 
                      value={incomingSimulatedMsg}
                      onChange={(e) => setIncomingSimulatedMsg(e.target.value)}
                      placeholder="e.g. What is the enterprise pricing for v37?"
                      className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl text-xs focus:outline-none focus:border-amber-500"
                    />
                    
                    <button
                      type="button"
                      onClick={handleSimulateWebhook}
                      className="w-full py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-black uppercase text-[10px] rounded-xl transition"
                    >
                      ⚡ Trigger Inbound HTTP Post Webhook
                    </button>
                  </div>
                </div>

              </div>

              {/* Right Column: Inbox list & Execution Monitor */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Unified Inbox messages */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1.5">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-wide">Live Unified Message Feed</span>
                    <span className="text-[8.5px] font-mono text-cyan-400">{omniInboxMessages.length} Messages Registered</span>
                  </div>

                  <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                    {omniInboxMessages.map((msg, index) => (
                      <div key={msg.id} className="p-3 bg-black/55 border border-slate-850 rounded-xl flex items-start gap-2.5 hover:border-slate-800 transition">
                        <div className="mt-0.5">
                          {msg.source === 'whatsapp' && <span className="text-emerald-400 text-xs">💬</span>}
                          {msg.source === 'telegram' && <span className="text-blue-400 text-xs text-bold">📢</span>}
                          {msg.source === 'email' && <span className="text-indigo-400 text-xs">✉️</span>}
                          {msg.source === 'webchat' && <span className="text-cyan-400 text-xs">🌐</span>}
                        </div>
                        <div className="flex-grow space-y-0.5">
                          <div className="flex justify-between items-center">
                            <span className="text-[9.5px] font-mono font-bold text-slate-300">{msg.sender}</span>
                            <span className="text-[8px] text-slate-500 font-mono">{msg.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-300">{msg.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gateway Routing Logs console */}
                <div className="p-4 bg-black border border-slate-900 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center border-b border-slate-900 pb-1">
                    <span className="text-[9px] font-mono font-black text-slate-500 uppercase">Live OmniRouter Event Console</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  </div>

                  {/* Logs box */}
                  <div className="p-2.5 bg-black text-cyan-400 font-mono text-[9px] max-h-[105px] overflow-y-auto space-y-1.5 leading-normal rounded">
                    {webhookLogs.length > 0 && (
                      <div className="border-b border-slate-900 pb-1 mb-1 text-amber-400">
                        {webhookLogs.map((l, idx) => <div key={idx}>{l}</div>)}
                      </div>
                    )}
                    {routingLog.map((log, idx) => (
                      <div key={idx} className={log.includes("STATUS") ? "text-emerald-400 font-bold" : "text-cyan-400/90"}>
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* =============== B. SMART AUTOMATION SUB-TAB =============== */}
        {v37ActiveTab === 'smartAutomation' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-indigo-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-emerald-400" />
                  Dynamic Automation Rules & Trigger Engine
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Define trigger conditions based on customer activities to trigger scheduled automated responses.</p>
              </div>
              <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded uppercase font-black font-mono">AUTOMATION_CORE_v37</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Trigger list Left */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Workflows Registry lists */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-emerald-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Deployed Automation Workflows</span>
                  
                  <div className="space-y-2.5">
                    {workflowsList.map((wf) => (
                      <div key={wf.id} className="p-3 bg-black/60 border border-slate-850 rounded-xl flex justify-between items-center">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11.5px] font-bold text-white uppercase">{wf.name}</span>
                            <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 rounded uppercase font-mono">{wf.actionChannel}</span>
                          </div>
                          <p className="text-[10px] text-slate-500 font-mono">Hook Event: <span className="text-cyan-400 font-bold">on_{wf.triggerEvent}</span></p>
                          <p className="text-[10.5px] text-slate-350 italic">"Template: {wf.actionTemplate}"</p>
                        </div>

                        <div>
                          <button
                            type="button"
                            onClick={() => toggleWorkflowStatus(wf.id)}
                            className={`px-3 py-1 text-[8.5px] font-bold rounded-lg border transition ${
                              wf.active 
                                ? 'bg-emerald-500/10 border-emerald-400 text-emerald-400'
                                : 'bg-slate-950/60 border-slate-800 text-slate-600'
                            }`}
                          >
                            {wf.active ? "ACTIVE" : "PAUSED"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Schedulers list */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-indigo-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Active Scheduled Tasks (Cron Engine)</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {scheduledTasks.map((st: any) => (
                      <div key={st.id} className="p-3 bg-black/45 border border-slate-850 rounded-xl space-y-1">
                        <span className="text-[10px] font-bold text-indigo-300 block">{st.taskName}</span>
                        <div className="flex justify-between text-[8px] font-mono text-slate-500">
                          <span>CRON INTERRUPT:</span>
                          <span className="text-cyan-400">{st.cronPattern}</span>
                        </div>
                        <div className="flex justify-between text-[8px] font-mono text-slate-500">
                          <span>LAST EVENT TIME:</span>
                          <span>{st.lastRun}</span>
                        </div>
                        <div className="flex justify-between text-[8px] font-mono text-slate-500">
                          <span>NEXT SYSTEM TICK:</span>
                          <span>{st.nextRun}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Add trigger form Right */}
              <div className="lg:col-span-5 space-y-4">
                
                <form onSubmit={handleCreateWorkflow} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5">
                  <span className="text-[9.5px] font-black text-slate-300 uppercase tracking-widest block border-b border-slate-850 pb-1">Deploy New Trigger Rule</span>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-[8px] font-mono text-slate-400 uppercase">Workflow Rule Name</label>
                      <input 
                        type="text" 
                        value={newWfName}
                        onChange={(e) => setNewWfName(e.target.value)}
                        className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl text-xs focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[8px] font-mono text-slate-400 uppercase">Trigger Hook Event</label>
                        <select 
                          value={newWfTrigger}
                          onChange={(e) => setNewWfTrigger(e.target.value)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl text-xs"
                        >
                          <option value="client_signup">On Client Signup</option>
                          <option value="payment_received">On Payment Received</option>
                          <option value="vulnerability_found">On Threat Alert</option>
                          <option value="quote_requested">On Quote Requested</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[8px] font-mono text-slate-400 uppercase">Delivery Channel</label>
                        <select 
                          value={newWfChannel}
                          onChange={(e) => setNewWfChannel(e.target.value as any)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl text-xs"
                        >
                          <option value="whatsapp">WhatsApp Business</option>
                          <option value="telegram">Telegram Gateway</option>
                          <option value="email">Email AI Agent</option>
                          <option value="webchat">WebChat Widget</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[8px] font-mono text-slate-400 uppercase">Notification Text Template</label>
                      <textarea
                        value={newWfTemplate}
                        onChange={(e) => setNewWfTemplate(e.target.value)}
                        rows={3}
                        className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl text-xs focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-705 text-white font-extrabold uppercase rounded-xl text-[10px] tracking-wider transition"
                    >
                      🚀 Register Dynamic Trigger Rule
                    </button>
                  </div>
                </form>

              </div>
            </div>
          </div>
        )}

        {/* =============== C. BUSINESS COMMAND CENTER SUB-TAB =============== */}
        {v37ActiveTab === 'businessCenter' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-indigo-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-cyan-400" />
                  Business Command Center Dashboard
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Manage customer leads, analyze performance conversions, and generate secure client invoices.</p>
              </div>
              <span className="text-[8px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded uppercase font-black font-mono">CRM_PORTAL_v37_ACTIVE</span>
            </div>

            {/* Quick conversion and stats strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-900 border border-slate-850 p-3 rounded-2xl">
              <div>
                <span className="text-[8.5px] font-mono text-slate-500 uppercase block">Total Pipeline Value:</span>
                <span className="text-xs font-bold text-white font-mono">${analyticsMetrics.pipelineValue.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[8.5px] font-mono text-slate-500 uppercase block">Synced Leads:</span>
                <span className="text-xs font-bold text-emerald-400 font-mono">{analyticsMetrics.totalLeads} Synced</span>
              </div>
              <div>
                <span className="text-[8.5px] font-mono text-slate-500 uppercase block">Message SLA Success:</span>
                <span className="text-xs font-bold text-cyan-400 font-mono">{analyticsMetrics.slaSuccessRate}% SLA</span>
              </div>
              <div>
                <span className="text-[8.5px] font-mono text-slate-500 uppercase block">Database Connection:</span>
                <span className="text-xs font-mono font-bold text-white uppercase">{analyticsMetrics.dbEngine}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Leads & Lead Tracker Left */}
              <div className="lg:col-span-7 space-y-4">
                
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-cyan-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Enterprise Lead Manager</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {leadsList.map((lead) => (
                      <div 
                        key={lead.id} 
                        onClick={() => setActiveLeadId(lead.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition select-none flex flex-col justify-between ${
                          activeLeadId === lead.id 
                            ? 'bg-indigo-950/20 border-indigo-400 text-white' 
                            : 'bg-black/45 border-slate-850 text-slate-400 hover:border-slate-800'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <strong className="text-xs block text-white">{lead.name}</strong>
                          <span className="text-[9px] font-mono text-slate-500 block lowercase">{lead.email}</span>
                        </div>
                        <div className="mt-2.5 flex justify-between items-center text-[8px] font-mono uppercase">
                          <span className="text-cyan-400 font-bold">{(lead as any).dealStage || (lead as any).stage || 'Qualified'}</span>
                          <span className="text-slate-500 font-black">${(lead as any).dealValue || (lead as any).value || 5000}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dynamic Selected Lead Context Tracking logs list */}
                  <div className="p-3 bg-black border border-slate-850 rounded-xl space-y-1.5 mt-3">
                    <span className="text-[9px] font-mono font-black text-slate-400 uppercase block">Lead History Context Log Finder</span>
                    <div className="space-y-1 pr-1 max-h-[105px] overflow-y-auto">
                      {getSelectedLeadLogs().map((log: any, idx: number) => (
                        <div key={idx} className="flex justify-between items-center border-b border-slate-900/60 py-1 text-[10px] text-slate-350">
                          <span>🔹 {log.event || log.action || 'Activity recorded'}</span>
                          <span className="text-[8.5px] font-mono text-slate-500">{log.time || log.timestamp || 'Today'}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* Dynamic Invoice Compiler Right */}
              <div className="lg:col-span-5 space-y-4">
                
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5">
                  <span className="text-[9.5px] font-black text-slate-205 uppercase tracking-widest block border-b border-slate-850 pb-1">JSJ Automated Invoice Generator</span>
                  
                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[8px] font-mono text-slate-550 uppercase">Client Name</label>
                        <input 
                          type="text" 
                          value={invoiceClientName}
                          onChange={(e) => setInvoiceClientName(e.target.value)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-mono text-slate-550 uppercase">Hourly Consulting Rate ($)</label>
                        <input 
                          type="number" 
                          value={invoiceItemRate}
                          onChange={(e) => setInvoiceItemRate(Number(e.target.value))}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[8px] font-mono text-slate-550 uppercase">Hours Audited</label>
                        <input 
                          type="number" 
                          value={invoiceItemHours}
                          onChange={(e) => setInvoiceItemHours(Number(e.target.value))}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-mono text-slate-550 uppercase">GST Tax Rate (%)</label>
                        <input 
                          type="number" 
                          value={invoiceTaxRate}
                          onChange={(e) => setInvoiceTaxRate(Number(e.target.value))}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[8px] font-mono text-slate-550 uppercase">Service Description Line</label>
                      <input 
                        type="text" 
                        value={invoiceItemDesc}
                        onChange={(e) => setInvoiceItemDesc(e.target.value)}
                        className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleCompileInvoice}
                      className="w-full py-2 bg-gradient-to-r from-cyan-600 to-indigo-650 hover:from-cyan-700 hover:to-indigo-705 text-white font-extrabold uppercase rounded-xl text-[10px] tracking-wider transition"
                    >
                      Compile Secure Business Invoice PDF
                    </button>

                    {/* Output Compiler Screen */}
                    {generatedInvoiceText && (
                      <div className="space-y-1.5 pt-1.5 animate-fadeIn">
                        <span className="text-[8px] font-mono text-cyan-400 block uppercase">GENERATED SECURED INVOICE SHEET Layout</span>
                        <div className="p-2.5 bg-black border border-slate-855 rounded-xl font-mono text-[8.5px] text-slate-300 max-h-[110px] overflow-y-auto whitespace-pre leading-relaxed select-all">
                          {generatedInvoiceText}
                        </div>
                      </div>
                    )}

                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* =============== D. AI MEDIA STUDIO SUB-TAB =============== */}
        {v37ActiveTab === 'mediaStudio' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-indigo-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-cyan-400" />
                  AI Media Studio Pro Suite
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Synthesize hyper-graphics, cinematic active video loops, custom voice cloning profiles, and avatar emotions.</p>
              </div>
              <span className="text-[8px] bg-indigo-505/15 border border-indigo-400/40 text-indigo-400 px-2 py-0.5 rounded uppercase font-black font-mono">MEDIA_STUDIO_V37</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Media visualizers left */}
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 text-xs">
                
                {/* Graphics Prompt generator */}
                <div className="space-y-2 border-b border-slate-850 pb-3">
                  <span className="text-[9.5px] font-black text-cyan-400 uppercase tracking-widest block">Text to Cyber Image Synthesis</span>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={mediaPrompt}
                      onChange={(e) => setMediaPrompt(e.target.value)}
                      className="flex-grow p-2.5 bg-black border border-slate-850 text-white rounded-xl font-sans"
                    />
                    <button
                      type="button"
                      onClick={handleSynthesizeImage}
                      disabled={isMediaGenerating}
                      className="px-4 py-2 bg-cyan-600 hover:bg-cyan-705 text-white font-extrabold uppercase rounded-xl transition"
                    >
                      {isMediaGenerating ? "Generating..." : "Generate"}
                    </button>
                  </div>

                  {/* Render graphic outcome mockup */}
                  {generatedMediaImage && (
                    <div className="p-2 bg-black border border-slate-850 rounded-xl animate-fadeIn text-center space-y-1">
                      <img 
                        src={generatedMediaImage} 
                        alt="AI Synthesis" 
                        className="rounded-lg max-h-[175px] mx-auto filter brightness-95" 
                        referrerPolicy="no-referrer"
                      />
                      <span className="text-[8.5px] text-slate-500 font-mono block">Mock generated image representation for prompt keywords</span>
                    </div>
                  )}
                </div>

                {/* Video Scene prompts */}
                <div className="space-y-2">
                  <span className="text-[9.5px] font-black text-indigo-400 uppercase tracking-widest block">Futuristic Cinematic Video Scene</span>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={videoPrompt}
                      onChange={(e) => setVideoPrompt(e.target.value)}
                      className="flex-grow p-2.5 bg-black border border-slate-850 text-white rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={handleSynthesizeVideo}
                      disabled={isCreatingVideo}
                      className="px-4 py-2 bg-indigo-650 hover:bg-indigo-600 text-white font-extrabold uppercase rounded-xl transition"
                    >
                      {isCreatingVideo ? "Synthesizing..." : "Render Video"}
                    </button>
                  </div>

                  {/* Looping HTML5 secure video visualizer representer */}
                  {generatedVideoUrl && (
                    <div className="p-2 bg-black border border-indigo-950 rounded-xl space-y-1.5 animate-fadeIn">
                      <div className="overflow-hidden rounded-lg aspect-video max-h-[180px] bg-slate-950 flex items-center justify-center relative">
                        <video 
                          key={generatedVideoUrl}
                          src={generatedVideoUrl} 
                          className="w-full h-full object-cover"
                          autoPlay 
                          loop 
                          muted 
                          playsInline 
                        />
                        <span className="absolute bottom-2 left-2 text-[7.5px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 px-1 rounded uppercase font-mono">Cinematic Loop</span>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Vocal Synthesis / Avatar emotional tracker right */}
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 text-xs">
                
                {/* Voice Synthesis block */}
                <div className="space-y-2 border-b border-slate-850 pb-3">
                  <span className="text-[9.5px] font-black text-amber-400 uppercase tracking-widest block">Voice tone Clone Platform</span>
                  <label className="text-[8px] font-mono text-slate-500 uppercase">Input Audio sample sound file URL</label>
                  
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={voiceSampleUrl}
                      onChange={(e) => setVoiceSampleUrl(e.target.value)}
                      className="flex-grow p-2.5 bg-black border border-slate-850 text-white rounded-xl font-mono text-[10.5px]"
                    />
                    <button
                      type="button"
                      onClick={handleCloneVoice}
                      disabled={isCloningVoice}
                      className="px-4 py-2 bg-amber-650 hover:bg-amber-600 text-white font-extrabold uppercase rounded-xl transition"
                    >
                      {isCloningVoice ? "Cloning..." : "Clone tone"}
                    </button>
                  </div>

                  {clonedVoiceId && (
                    <div className="p-2.5 bg-black/60 border border-slate-850 rounded-xl animate-fadeIn space-y-0.5">
                      <div className="flex justify-between font-mono text-[8.5px] text-slate-500">
                        <span>CLONED ENVELOPE ID:</span>
                        <span className="text-emerald-400 font-bold">{clonedVoiceId}</span>
                      </div>
                      <p className="text-[10px] text-slate-400">Successfully matched acoustic properties. Ready for billing synthesis.</p>
                    </div>
                  )}
                </div>

                {/* Avatar Emotional Adjuster */}
                <div className="space-y-3">
                  <span className="text-[9.5px] font-black text-rose-450 uppercase tracking-widest block">Avatar Emotional index (Real-time feedback)</span>
                  
                  <div className="flex items-center gap-4 bg-black/50 p-3.5 rounded-2xl border border-slate-855">
                    {/* Visual representative avatar icon based on option */}
                    <div className="w-14 h-14 bg-gradient-to-tr from-cyan-600 to-indigo-700/80 rounded-2xl border-2 border-cyan-400/40 flex items-center justify-center text-3xl shadow-lg shadow-indigo-600/15">
                      {renderedAvatarIcon}
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11.5px] font-black text-white uppercase font-sans">AI assistant state</span>
                      <p className="text-[9.5px] text-slate-400">Current emotional index feedback is evaluated as: <strong className="text-cyan-400 uppercase font-mono">{avatarEmotion}</strong></p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {(['happy', 'neutral', 'focused'] as const).map(emo => (
                      <button
                        key={emo}
                        type="button"
                        onClick={() => adjustAvatarEmotion(emo)}
                        className={`py-1.5 rounded-lg text-[9.5px] font-black uppercase border transition ${
                          avatarEmotion === emo 
                            ? 'bg-gradient-to-r from-cyan-600 to-indigo-650 text-white border-cyan-400' 
                            : 'bg-black/30 border-slate-850 text-slate-550'
                        }`}
                      >
                        {emo}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* =============== E. QUANTUM SECURITY SHIELD SUB-TAB =============== */}
        {v37ActiveTab === 'quantumSecurity' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-indigo-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-emerald-400" />
                  Quantum Security Protection & Cyber Shield
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Encrypt API credentials within QuantumVault, monitor firewall threads, and run Zero Trust checks.</p>
              </div>
              <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded uppercase font-black font-mono">ZERO_TRUST_ENABLED</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Credentials registry form (Quantum Vault) */}
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 text-xs">
                <span className="text-[9.5px] font-black text-slate-350 uppercase tracking-widest block border-b border-slate-850 pb-1">Register Credentials in QuantumVault</span>
                
                <form onSubmit={handleRegisterSecret} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[8px] font-mono text-slate-550 uppercase">Key Label</label>
                      <input 
                        type="text" 
                        value={newSecretKeyName}
                        onChange={(e) => setNewSecretKeyName(e.target.value)}
                        className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="text-[8px] font-mono text-slate-550 uppercase">Secret Value text</label>
                      <input 
                        type="password" 
                        value={newSecretKeyValue}
                        onChange={(e) => setNewSecretKeyValue(e.target.value)}
                        className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-extrabold uppercase rounded-xl tracking-wider hover:from-emerald-700 hover:to-emerald-800 transition"
                  >
                    🔒 Encrypt & Store Secrets in Vault
                  </button>
                </form>

                {/* Secure Vault items list table */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Currently Sealed Vault Keys</span>
                  <div className="bg-black/45 rounded-xl border border-slate-855 overflow-hidden">
                    <table className="w-full text-left border-collapse text-[10px]">
                      <thead>
                        <tr className="bg-slate-950/80 text-[7px] font-mono text-slate-550 border-b border-slate-900 uppercase tracking-widest">
                          <th className="p-2 font-black">Credential Variable Key</th>
                          <th className="p-2 font-black">Cryptographic encrypted string status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-950 font-mono text-slate-400">
                        {Object.entries(quantumVaultKeys).map(([k, val]) => (
                          <tr key={k}>
                            <td className="p-2 text-white font-extrabold">{k}</td>
                            <td className="p-2 text-cyan-400/90 text-[9px] truncate max-w-[170px]">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

              {/* Zero Trust engine & threat monitoring logs */}
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 text-xs">
                
                {/* Zero Trust test validation */}
                <div className="space-y-2 border-b border-slate-850 pb-3">
                  <span className="text-[9.5px] font-black text-rose-450 uppercase tracking-widest block">Zero-Trust Token validation Check</span>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={zeroTrustToken}
                      onChange={(e) => setZeroTrustToken(e.target.value)}
                      className="flex-grow p-2.5 bg-black border border-slate-850 text-white rounded-xl font-mono text-[10px]"
                    />
                    <button
                      type="button"
                      onClick={handleCheckZeroTrust}
                      className="px-4 py-2 bg-gradient-to-r from-rose-600 to-rose-700 text-white font-black uppercase text-[10px] rounded-xl transition"
                    >
                      Audit Token
                    </button>
                  </div>

                  <div className="flex justify-between items-center text-[8.5px] font-mono text-slate-500">
                    <span>ZERO TRUST SECURITY COMPLIANCE STATE:</span>
                    <span className={isZeroTrustValid ? "text-emerald-400 font-bold" : "text-rose-500 font-bold"}>
                      {isZeroTrustValid ? "● STATE PASSED SECURELY" : "❌ INVALID CRITICAL TOKEN EXPIRED"}
                    </span>
                  </div>
                </div>

                {/* Cyber audits reports */}
                <div className="space-y-2">
                  <span className="text-[9.5px] font-black text-cyan-400 uppercase tracking-widest block">Nginx isolated Port 3000 Defensive Audits</span>
                  
                  <div className="space-y-1.5 max-h-[145px] overflow-y-auto pr-1">
                    {secAuditList.map((aud) => (
                      <div key={aud.id} className="p-2 bg-black/60 border border-slate-855 rounded-xl flex justify-between items-center">
                        <div className="space-y-0.5">
                          <strong className="text-white text-[10.5px] block">{aud.scope}</strong>
                          <span className="text-[9px] text-slate-500 leading-normal block">{aud.remarks}</span>
                        </div>
                        <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 rounded uppercase font-black font-mono">
                          {aud.complianceState.toUpperCase()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
