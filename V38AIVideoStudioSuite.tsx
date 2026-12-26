import React, { useState, useRef, useEffect } from 'react';
import { 
  Video, Image as ImageIcon, User, Cpu, Cloud, Send, Sparkles, RefreshCw, Layers, Shield, Clock,
  Eye, Sliders, Play, Volume2, Maximize2, Zap, Database, CheckCircle2, ChevronRight, AlertTriangle, FileText
} from 'lucide-react';

// Import newly created JSJ AI v38 engines
import { TextToVideo, VideoSynthesisConfig, VideoSubtaskResult } from '../video/TextToVideo';
import { StoryboardEngine, StoryboardScene } from '../video/StoryboardEngine';
import { SceneComposer, CompositionSettings } from '../video/SceneComposer';
import { TransitionBuilder, TransitionStyle } from '../video/TransitionBuilder';
import { RenderManager, RenderJob } from '../video/RenderManager';

import { ImageGenerator, AdvancedImageConfig } from '../image/ImageGenerator';
import { ImageEditor, EditingAdjustments } from '../image/ImageEditor';
import { BackgroundRemover } from '../image/BackgroundRemover';
import { Upscaler, UpscaleFactor, UpscaleModel } from '../image/Upscaler';
import { StyleTransfer, AestheticStyle } from '../image/StyleTransfer';

import { AvatarCreator, AvatarLayout, SyntheticCharacterProfile } from '../avatar/AvatarCreator';
import { EmotionEngine, EmotionType, FacialNodeBlend } from '../avatar/EmotionEngine';
import { LipSync, VisemeFrame } from '../avatar/LipSync';
import { MotionController, SkeletalAngles } from '../avatar/MotionController';
import { CharacterLibrary, CharacterPreset } from '../avatar/CharacterLibrary';

import { VisionLanguage, VisionAnalysisResult } from '../multimodal/VisionLanguage';
import { AudioAnalyzer, AudioSpectraReport } from '../multimodal/AudioAnalyzer';
import { VideoAnalyzer, VideoSceneSegment } from '../multimodal/VideoAnalyzer';
import { ContextFusion, FusedContextSummary } from '../multimodal/ContextFusion';
import { ReasoningCore, DecisionConclusion } from '../multimodal/ReasoningCore';

import { DeploymentManager, DeployStatus } from '../cloud/DeploymentManager';
import { BackupEngine, BackupLog } from '../cloud/BackupEngine';
import { MonitoringCenter, SystemDiagnosticMetrics } from '../cloud/MonitoringCenter';
import { UsageAnalytics, UsageData } from '../cloud/UsageAnalytics';
import { ScalingManager, ScalingRecommendation } from '../cloud/ScalingManager';

interface V38AIVideoStudioSuiteProps {
  theme: 'dark' | 'light';
  profile: any;
}

export default function V38AIVideoStudioSuite({ theme, profile }: V38AIVideoStudioSuiteProps) {
  // Instantiations of JSJ AI v38 controllers
  const t2v = useRef(new TextToVideo()).current;
  const storyboard = useRef(new StoryboardEngine()).current;
  const composer = useRef(new SceneComposer()).current;
  const transition = useRef(new TransitionBuilder()).current;
  const renderMgr = useRef(new RenderManager()).current;

  const imageGen = useRef(new ImageGenerator()).current;
  const imageEd = useRef(new ImageEditor()).current;
  const bgRemover = useRef(new BackgroundRemover()).current;
  const upscaler = useRef(new Upscaler()).current;
  const designStyle = useRef(new StyleTransfer()).current;

  const avatarCreator = useRef(new AvatarCreator()).current;
  const emotionEng = useRef(new EmotionEngine()).current;
  const lipSync = useRef(new LipSync()).current;
  const motionCtrl = useRef(new MotionController()).current;
  const charLib = useRef(new CharacterLibrary()).current;

  const visionLang = useRef(new VisionLanguage()).current;
  const audioAn = useRef(new AudioAnalyzer()).current;
  const videoAn = useRef(new VideoAnalyzer()).current;
  const contextFus = useRef(new ContextFusion()).current;
  const reasonCore = useRef(new ReasoningCore()).current;

  const deployMgr = useRef(new DeploymentManager()).current;
  const backupEng = useRef(new BackupEngine()).current;
  const monitorCenter = useRef(new MonitoringCenter()).current;
  const analyticsEng = useRef(new UsageAnalytics()).current;
  const scalingMgr = useRef(new ScalingManager()).current;

  // Active v38 Main Tab Selection
  const [activeTab, setActiveTab] = useState<'videoEngine' | 'imageStudio' | 'avatarStudio' | 'brainCore' | 'productionLayer'>('videoEngine');

  // ==========================================
  // =========== STATE DECLARATIONS ===========
  // ==========================================

  // Time stamp for idle motion controller waves
  const [tickerTime, setTickerTime] = useState<number>(0);
  useEffect(() => {
    const intv = setInterval(() => {
      setTickerTime(prev => prev + 150);
    }, 150);
    return () => clearInterval(intv);
  }, []);

  // 1. Video Generation Engine State variables
  const [videoPrompt, setVideoPrompt] = useState<string>("Slow panning shot of high tech holographic server base pulsing inside deep space capsule");
  const [videoDuration, setVideoDuration] = useState<number>(8);
  const [videoAspect, setVideoAspect] = useState<'16:9' | '9:16' | '1:1' | '21:9'>('16:9');
  const [videoModel, setVideoModel] = useState<'Veo Pro v2' | 'Sora v38' | 'kling-max' | 'runway-gen3'>('Veo Pro v2');
  const [videoVibe, setVideoVibe] = useState<'hyperreal' | 'cyberpunk' | 'cinematic-dream' | 'anime-flat'>('cyberpunk');
  const [videoFPS, setVideoFPS] = useState<24 | 30 | 60>(30);
  
  const [synthesizedResult, setSynthesizedResult] = useState<VideoSubtaskResult | null>(null);
  const [activeRenderJob, setActiveRenderJob] = useState<RenderJob | null>(null);
  const [videoCompLog, setVideoCompLog] = useState<string[]>([]);
  const [storyboardScenes, setStoryboardScenes] = useState<StoryboardScene[]>([]);
  
  // Scene Composer state
  const [lensFocal, setLensFocal] = useState<'18mm' | '35mm' | '50mm' | '85mm' | '135mm'>('35mm');
  const [sensorType, setSensorType] = useState<'35mm FullFrame' | 'ARRI LF' | 'Super35'>('35mm FullFrame');
  const [cameraTrack, setCameraTrack] = useState<'straight' | 'orbital-clockwise' | 'crane-descending' | 'vibration-handheld'>('orbital-clockwise');
  const [particleDensity, setParticleDensity] = useState<'none' | 'sparkles' | 'rain' | 'ash-embers' | 'digital-rain'>('sparkles');
  const [composedOutput, setComposedOutput] = useState<any>(null);

  // Transition builder state
  const [selectedTransition, setSelectedTransition] = useState<TransitionStyle>('cyber-glitch');
  const [transitionDuration, setTransitionDuration] = useState<number>(800);
  const [builtTransition, setBuiltTransition] = useState<any>(null);

  // 2. Advanced Image Studio State variables
  const [imgPrompt, setImgPrompt] = useState<string>("Isometric cyberpunk server base with glowing green grids and indigo cables");
  const [imgDimension, setImgDimension] = useState<'1024x1024' | '1920x1080' | '1080x1920'>('1024x1024');
  const [imgSampler, setImgSampler] = useState<'Euler a' | 'DPM++ 2M Karras' | 'UniPC'>('DPM++ 2M Karras');
  const [imgSteps, setImgSteps] = useState<number>(25);
  const [imgCfg, setImgCfg] = useState<number>(7.0);
  const [editedAdjustments, setEditedAdjustments] = useState<EditingAdjustments>({ brightness: 10, contrast: 15, saturation: 5, tint: 0 });
  const [transferStyle, setTransferStyle] = useState<AestheticStyle>('neo-cyberpunk');
  const [upscaleFactor, setUpscaleFactor] = useState<UpscaleFactor>('4x');
  const [upscaleModel, setUpscaleModel] = useState<UpscaleModel>('StableSR-Extreme');
  
  const [imageStudioResult, setImageStudioResult] = useState<string>('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80');
  const [bgRemovedResult, setBgRemovedResult] = useState<boolean>(false);
  const [upscaledResultReport, setUpscaledResultReport] = useState<any>(null);
  const [appliedEditsLog, setAppliedEditsLog] = useState<string[]>([]);

  // 3. Avatar Studio 2.0 State variables
  const [avatarName, setAvatarName] = useState<string>("Ria Custom Agent");
  const [avatarGender, setAvatarGender] = useState<'male' | 'female' | 'non-binary'>('female');
  const [avatarClothing, setAvatarClothing] = useState<'corporate-suit' | 'cyberpunk-jacket' | 'academic-tweed' | 'futuristic-light-armor'>('cyberpunk-jacket');
  const [avatarAccessory, setAvatarAccessory] = useState<'none' | 'glasses' | 'visor' | 'quantum-earpiece'>('visor');
  const [activePresetCharId, setActivePresetCharId] = useState<string>('ria-marketing');
  const [avatarActiveEmotion, setAvatarActiveEmotion] = useState<EmotionType>('happy');
  const [syncSpeechText, setSyncSpeechText] = useState<string>("Welcome to JSJ AI v38. The video studio is fully autonomous.");
  
  const [createdAvatarProfile, setCreatedAvatarProfile] = useState<SyntheticCharacterProfile | null>(null);
  const [visemeTracks, setVisemeTracks] = useState<VisemeFrame[]>([]);
  const [isPlayingLipSync, setIsPlayingLipSync] = useState<boolean>(false);
  const [currentVisemeIndex, setCurrentVisemeIndex] = useState<number>(0);

  // 4. Multimodal Brain Core State variables
  const [multimodalQuery, setMultimodalQuery] = useState<string>("Examine the quantum database core for Port 3000 safety loops");
  const [ocrTextExtracted, setOcrTextExtracted] = useState<string>("");
  const [visionLabels, setVisionLabels] = useState<any[]>([]);
  const [audioSpectra, setAudioSpectra] = useState<AudioSpectraReport | null>(null);
  const [timelineSnippets, setTimelineSnippets] = useState<VideoSceneSegment[]>([]);
  const [fusedTokenSummary, setFusedTokenSummary] = useState<FusedContextSummary | null>(null);
  const [reasoningConclusion, setReasoningConclusion] = useState<DecisionConclusion | null>(null);
  const [isMultimodalWorking, setIsMultimodalWorking] = useState<boolean>(false);

  // 5. Cloud Production Layer State variables
  const [activeDeployment, setActiveDeployment] = useState<DeployStatus>(() => deployMgr.getActiveDeployment());
  const [backupLogs, setBackupLogs] = useState<BackupLog[]>(() => backupEng.getBackupHistory());
  const [systemMetrics, setSystemMetrics] = useState<SystemDiagnosticMetrics>(() => monitorCenter.getSystemMetrics());
  const [usageReport, setUsageReport] = useState<UsageData>(() => analyticsEng.compileReport());
  const [scaleRec, setScaleRec] = useState<ScalingRecommendation | null>(null);

  // Refresh dynamic metrics on interval
  useEffect(() => {
    if (activeTab === 'productionLayer') {
      const metricInt = setInterval(() => {
        setSystemMetrics(monitorCenter.getSystemMetrics());
      }, 3000);
      return () => clearInterval(metricInt);
    }
  }, [activeTab]);


  // ==========================================
  // =========== LOGICAL ROUTINES ============
  // ==========================================

  // -- Text to Video Synthesis Ticker Simulation
  const handleStartVideoSynthesis = () => {
    setVideoCompLog([`[Renderer] Starting compile pipeline utilizing ${videoModel}`]);
    const config: VideoSynthesisConfig = {
      prompt: videoPrompt,
      duration: videoDuration,
      aspectRatio: videoAspect,
      fps: videoFPS,
      model: videoModel,
      vibe: videoVibe
    };

    // Storyboard first
    const scenes = storyboard.generateStoryboard(videoPrompt);
    setStoryboardScenes(scenes);

    // Create render Job
    const job = renderMgr.createJob(videoDuration, videoFPS);
    setActiveRenderJob(job);

    const intv = setInterval(() => {
      setActiveRenderJob(prevJob => {
        if (!prevJob) return null;
        const tick = renderMgr.tickProgress(prevJob);
        setVideoCompLog(prev => [
          ...prev,
          `[Render Core] Rendered ${tick.renderedFrames}/${tick.totalFrames} frames... GPU Load: ${tick.gpuMemoryUseGb} GB`
        ]);

        if (tick.status === 'concluded') {
          clearInterval(intv);
          // Synthesize final URL video
          const res = t2v.synthesize(config);
          setSynthesizedResult(res);
          setVideoCompLog(prev => [...prev, ...res.generationLog, `[System] Synthesis finalized.`]);
        }
        return tick;
      });
    }, 800);
  };

  // Compose dynamic Camera setups
  const handleComposeScene = () => {
    const settings: CompositionSettings = {
      focalLength: lensFocal,
      sensorSize: sensorType,
      cameraTrack,
      particleDensity
    };
    const out = composer.compose(settings);
    setComposedOutput(out);
  };

  // Compile transition shader overlay
  const handleBuildTransition = () => {
    const desc = transition.build(selectedTransition, transitionDuration);
    setBuiltTransition(desc);
  };


  // -- Advanced Image Studio workflows
  const handleGenerateImage = () => {
    const config: AdvancedImageConfig = {
      prompt: imgPrompt,
      dimension: imgDimension,
      sampler: imgSampler,
      steps: imgSteps,
      cfgScale: imgCfg
    };
    const res = imageGen.generate(config);
    setImageStudioResult(res.imageUrl);
    setAppliedEditsLog([
      `[Image Studio] Synthesized canvas in ${res.latencyMs}ms. Seed: ${res.seeds}`,
      `[Image Studio] Source size set to: ${imgDimension}`
    ]);
  };

  const handleApplyEditorAdjustments = () => {
    const res = imageEd.applyEdits(imageStudioResult, editedAdjustments);
    setAppliedEditsLog(prev => [...prev, ...res.appliedOperationsLog]);
  };

  const handleRunBackgroundRemoval = () => {
    const res = bgRemover.removeBackground(imageStudioResult, 0.45);
    setBgRemovedResult(true);
    setAppliedEditsLog(prev => [
      ...prev,
      `[Background Remover] Successfully masked image foreground with zero-state transparency. complexity scale: ${res.complexityIndex}`
    ]);
  };

  const handleRunUpscale = () => {
    const res = upscaler.upscale(imageStudioResult, upscaleFactor, upscaleModel);
    setUpscaledResultReport(res.report);
    setAppliedEditsLog(prev => [
      ...prev,
      `[Upscaler] Scaled image to ${res.report.upscaledResolution} using model: ${upscaleModel} (Latency: ${res.report.timeSpentMs}ms).`
    ]);
  };

  const handleRunStyleTransfer = () => {
    const res = designStyle.applyStyle(imageStudioResult, transferStyle, 0.90);
    setImageStudioResult(res.styledUrl);
    setAppliedEditsLog(prev => [
      ...prev,
      res.layerBlendLog,
      `[StyleTransfer] Modified canvas layer with aesthetic palette: ${transferStyle}`
    ]);
  };


  // -- Avatar Studio 2.0 lip-sync simulation
  const handleCreateAvatarCharacter = () => {
    const layout: AvatarLayout = {
      gender: avatarGender,
      clothing: avatarClothing,
      expressionWeight: 0.85,
      accessory: avatarAccessory,
      voiceEngineAlias: 'VoiceFusion-v38'
    };
    const profile = avatarCreator.createAvatar(avatarName, layout);
    setCreatedAvatarProfile(profile);
  };

  const handleTriggerLipSync = () => {
    if (!syncSpeechText.trim()) return;
    const tracks = lipSync.mapTextToVisemes(syncSpeechText);
    setVisemeTracks(tracks);
    setIsPlayingLipSync(true);
    setCurrentVisemeIndex(0);
  };

  // Sync index progression during lip sync timeline playback
  useEffect(() => {
    if (isPlayingLipSync && visemeTracks.length > 0) {
      const interval = setInterval(() => {
        setCurrentVisemeIndex(prevIndex => {
          if (prevIndex >= visemeTracks.length - 1) {
            clearInterval(interval);
            setIsPlayingLipSync(false);
            return 0;
          }
          return prevIndex + 1;
        });
      }, 250);
      return () => clearInterval(interval);
    }
  }, [isPlayingLipSync, visemeTracks]);

  // Motion controller live angles calculations
  const liveIdleAngles: SkeletalAngles = motionCtrl.calculateIdleFrame(tickerTime);


  // -- Multimodal processing core execution
  const handleTriggerMultimodalFusion = () => {
    setIsMultimodalWorking(true);
    setTimeout(() => {
      // 1. Process Vision
      const vision = visionLang.analyzeImage(imageStudioResult);
      setOcrTextExtracted(vision.ocrTextExtracted);
      setVisionLabels(vision.labelsDetected);

      // 2. Process Audio
      const audio = audioAn.analyzeAudioBlob(videoDuration);
      setAudioSpectra(audio);

      // 3. Timeline scan
      const timeline = videoAn.analyzeMovieTimeline(imageStudioResult);
      setTimelineSnippets(timeline);

      // 4. Fuse streams
      const fused = contextFus.fuseStreams(vision, audio, multimodalQuery);
      setFusedTokenSummary(fused);

      // 5. Reasoning core logic
      const reasoning = reasonCore.reasonOverContext(fused);
      setReasoningConclusion(reasoning);

      setIsMultimodalWorking(false);
    }, 1500);
  };


  // -- Cloud production layer back-up & scaling calculations
  const handleTriggerImmediateBackup = () => {
    const freshLog = backupEng.triggerImmediateBackup();
    setBackupLogs(prev => [freshLog, ...prev]);
  };

  const handleEvaluateReplicas = () => {
    const metrics = monitorCenter.getSystemMetrics();
    const recommendation = scalingMgr.evaluateLoad(metrics.activeRequestsCount, metrics.cpuUsagePercent);
    setScaleRec(recommendation);
  };


  return (
    <div className="space-y-4 animate-fadeIn text-left">
      
      {/* 🔮 Master JSJ AI v38 High Tech Bar */}
      <div className="p-4 bg-gradient-to-r from-slate-950 via-[#101030] to-slate-950 border border-indigo-500/30 rounded-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent top-0" />
        <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-1 my-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[8px] tracking-widest bg-violet-500/20 text-violet-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase border border-violet-500/30 animate-pulse">v38.0 AI Video Studio Pro Active</span>
            <span className="text-[8.5px] tracking-wider bg-emerald-500/10 text-emerald-400 font-extrabold px-2 py-0.5 rounded-full uppercase border border-emerald-500/20 font-mono">Status: Active Development</span>
          </div>

          <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-1.5 uppercase">
            <Video className="w-5 h-5 text-violet-400 animate-pulse" />
            AI VIDEO STUDIO COMMAND PLATFORM
          </h3>
          <p className="text-[10.5px] text-slate-400 leading-normal max-w-xl">Unified Cinematic Text-Video Synthesis, Advanced Style Studios, 2.0 Lip-Sync Avatars, Multimodal Fused Transformers, and Cloud Production scaling loops.</p>
        </div>

        {/* Port and Latency Stats Grid */}
        <div className="relative z-10 grid grid-cols-2 bg-black/60 border border-violet-950/80 p-3 rounded-xl gap-x-5 gap-y-1">
          <div>
            <span className="text-[8px] font-mono text-slate-500 block leading-none">GPU TEN_LATENCY:</span>
            <span className="text-xs font-mono font-black text-violet-400">0.8ms (Nodes)</span>
          </div>
          <div>
            <span className="text-[8px] font-mono text-slate-500 block leading-none">LISTEN PORT:</span>
            <span className="text-xs font-mono font-black text-emerald-400">@PORT_3000</span>
          </div>
          <div className="col-span-2 border-t border-slate-900 mt-1.5 pt-1.5 flex justify-between items-center">
            <span className="text-[7.5px] font-mono text-violet-300 uppercase">Interactive simulation ledger</span>
            <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-ping" />
          </div>
        </div>
      </div>

      {/* 🚀 AI Studio Selection Tabs Pane */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-1.5 p-1 bg-slate-950 border border-violet-950/80 rounded-2xl">
        {[
          { id: 'videoEngine', icon: <Video className="w-3.5 h-3.5" />, label: 'Video Engine' },
          { id: 'imageStudio', icon: <ImageIcon className="w-3.5 h-3.5" />, label: 'Image Studio' },
          { id: 'avatarStudio', icon: <User className="w-3.5 h-3.5" />, label: 'Avatar 2.0' },
          { id: 'brainCore', icon: <Cpu className="w-3.5 h-3.5" />, label: 'Brain Core' },
          { id: 'productionLayer', icon: <Cloud className="w-3.5 h-3.5" />, label: 'Cloud Production' }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition duration-200 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-violet-600 to-indigo-700 text-white shadow-lg shadow-violet-600/20 border border-violet-500'
                : 'bg-slate-900/50 hover:bg-slate-900 text-slate-400 hover:text-slate-200'
            } ${tab.id === 'productionLayer' ? 'col-span-2 md:col-span-1' : ''}`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ========================================================== */}
      {/* ======================= TAB CHASSIS ====================== */}
      {/* ========================================================== */}
      <div className="bg-slate-950/30 border border-violet-950/60 p-4 rounded-3xl min-h-[460px] space-y-4">
        
        {/* =============== A. VIDEO GENERATION ENGINE =============== */}
        {activeTab === 'videoEngine' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-violet-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-violet-400" />
                  Text-to-Video Synthesis Studio
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Control timeline, frame rates, anamorphic focus settings, and transition shader pipelines.</p>
              </div>
              <span className="text-[8px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded uppercase font-black font-mono">Veo Pro v2 Pipeline</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Creator Panel Left */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Outbound configurations */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Video Configuration parameters</span>
                  
                  <div className="space-y-2.5">
                    <div>
                      <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Dynamic Prompt</span>
                      <textarea
                        value={videoPrompt}
                        onChange={(e) => setVideoPrompt(e.target.value)}
                        rows={2}
                        className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl text-xs focus:outline-none focus:border-violet-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Model Option</span>
                        <select 
                          value={videoModel}
                          onChange={(e) => setVideoModel(e.target.value as any)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl text-xs"
                        >
                          <option value="Veo Pro v2">Veo Pro v2 (Ultra)</option>
                          <option value="Sora v38">Sora v38 (Smooth)</option>
                          <option value="kling-max">Kling Max (Action)</option>
                          <option value="runway-gen3">Runway Gen-3 (Alpha)</option>
                        </select>
                      </div>

                      <div>
                        <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Styling Preset</span>
                        <select 
                          value={videoVibe}
                          onChange={(e) => setVideoVibe(e.target.value as any)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl text-xs"
                        >
                          <option value="hyperreal">Hyperreal 8K</option>
                          <option value="cyberpunk">Cyberpunk Neon</option>
                          <option value="cinematic-dream">Cinematic Dream</option>
                          <option value="anime-flat">Anime Cell Flat</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Aspect Ratio</span>
                        <select 
                          value={videoAspect}
                          onChange={(e) => setVideoAspect(e.target.value as any)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl text-xs"
                        >
                          <option value="16:9">Horizontal (16:9)</option>
                          <option value="9:16">Vertical (9:16)</option>
                          <option value="1:1">Square (1:1)</option>
                          <option value="21:9">UltraWide (21:9)</option>
                        </select>
                      </div>

                      <div>
                        <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Target FPS</span>
                        <select 
                          value={videoFPS}
                          onChange={(e) => setVideoFPS(Number(e.target.value) as any)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl text-xs"
                        >
                          <option value={24}>Cinematic 24</option>
                          <option value={30}>Standard 30</option>
                          <option value={60}>HighSpeed 60</option>
                        </select>
                      </div>

                      <div>
                        <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Duration (s)</span>
                        <input
                          type="number"
                          value={videoDuration}
                          onChange={(e) => setVideoDuration(Number(e.target.value))}
                          min={2}
                          max={30}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-xl text-xs font-mono"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleStartVideoSynthesis}
                      className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-extrabold uppercase rounded-xl text-[10px] tracking-wider transition flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5 text-violet-300" />
                      <span>Synthesize Cinematic Video</span>
                    </button>
                  </div>
                </div>

                {/* Camera Lens Scene Composer setup */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                    <span className="text-[9.5px] font-black text-indigo-400 uppercase tracking-widest">Scene Composer & Camera Setup</span>
                    <button type="button" onClick={handleComposeScene} className="text-[8.5px] text-indigo-400 hover:underline uppercase font-bold">Apply Setup</button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[8px] text-slate-500 block uppercase">Focal Lens Length</span>
                      <select 
                        value={lensFocal} 
                        onChange={(e) => setLensFocal(e.target.value as any)}
                        className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-[11px]"
                      >
                        <option value="18mm">18mm Ultra-Wide</option>
                        <option value="35mm">35mm Classic</option>
                        <option value="50mm">50mm Natural Lens</option>
                        <option value="85mm">85mm Portrait Bokeh</option>
                        <option value="135mm">135mm Close-Up Prime</option>
                      </select>
                    </div>

                    <div>
                      <span className="text-[8px] text-slate-500 block uppercase">Sensor matrix</span>
                      <select 
                        value={sensorType} 
                        onChange={(e) => setSensorType(e.target.value as any)}
                        className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-[11px]"
                      >
                        <option value="35mm FullFrame">35mm FullFrame</option>
                        <option value="ARRI LF">ARRI LF LargeFormat</option>
                        <option value="Super35">Super35 Traditional</option>
                      </select>
                    </div>

                    <div className="col-span-2">
                      <span className="text-[8px] text-slate-500 block uppercase">Camera tracking track</span>
                      <select 
                        value={cameraTrack} 
                        onChange={(e) => setCameraTrack(e.target.value as any)}
                        className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-[11px]"
                      >
                        <option value="straight">Straight push in dolly</option>
                        <option value="orbital-clockwise">Rotational orbit focus</option>
                        <option value="crane-descending">Descending aerial crane jib</option>
                        <option value="vibration-handheld">Raw dynamic handheld vibration</option>
                      </select>
                    </div>

                    <div className="col-span-2">
                      <span className="text-[8px] text-slate-500 block uppercase">Auxiliary particle element density</span>
                      <select 
                        value={particleDensity} 
                        onChange={(e) => setParticleDensity(e.target.value as any)}
                        className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-[11px]"
                      >
                        <option value="none">No extra particles layer</option>
                        <option value="sparkles">Volumetric glowing dust sparkles</option>
                        <option value="rain">Cyberpunk rain sheet streams</option>
                        <option value="ash-embers">Drifting ash wood-embers</option>
                        <option value="digital-rain">Matrix code jades</option>
                      </select>
                    </div>
                  </div>

                  {composedOutput && (
                    <div className="p-2.5 bg-black/40 border border-slate-900 rounded-xl space-y-1 text-[10px] text-slate-300">
                      <div><strong className="text-violet-400">Lens Config:</strong> {composedOutput.lensDescriptor}</div>
                      <div><strong className="text-violet-400">Movement Directive:</strong> {composedOutput.cameraPromptDirective}</div>
                      <div><strong className="text-violet-400">Particle Shader:</strong> {composedOutput.effectPromptDirective}</div>
                    </div>
                  )}
                </div>

              </div>

              {/* Player Columns Right */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Video Monitor player */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-wide">Live High-Resolution Render Screen</span>
                    <span className="text-[8px] text-violet-400 font-mono">Aspect: {videoAspect}</span>
                  </div>

                  {/* Player Canvas Area */}
                  <div className="bg-black rounded-xl overflow-hidden aspect-video border border-slate-850 flex flex-col items-center justify-center relative group min-h-[195px]">
                    {synthesizedResult ? (
                      <video 
                        src={synthesizedResult.videoUrl} 
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        loop
                        muted
                      />
                    ) : (
                      <div className="p-6 text-center space-y-2 relative z-10">
                        {activeRenderJob && activeRenderJob.status === 'rendering' ? (
                          <div className="space-y-4 w-60 mx-auto">
                            <RefreshCw className="w-10 h-10 text-violet-500 animate-spin mx-auto" />
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                                <span>COMPILING FRAMES:</span>
                                <span>{activeRenderJob.renderedFrames} / {activeRenderJob.totalFrames}</span>
                              </div>
                              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className="bg-violet-600 h-full transition-all duration-300"
                                  style={{ width: `${(activeRenderJob.renderedFrames / activeRenderJob.totalFrames) * 100}%` }}
                                />
                              </div>
                            </div>
                            <span className="text-[9px] font-mono text-slate-500 block">EST TIME LEFT: {activeRenderJob.estimatedRemainingSecs}S | GPU: {activeRenderJob.gpuMemoryUseGb}GB</span>
                          </div>
                        ) : (
                          <>
                            <div className="w-12 h-12 bg-violet-950/40 rounded-full flex items-center justify-center mx-auto text-violet-400 border border-violet-500/20">
                              <Video className="w-6 h-6" />
                            </div>
                            <h5 className="text-[11px] font-black uppercase text-slate-300">Unified Video Generator Waiting</h5>
                            <p className="text-[9.5px] text-slate-500 max-w-sm">Tap "Synthesize Cinematic Video" to command the multi-channel grid model and observe frame progress.</p>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Transition builder & Storyboard list */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Transitions */}
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                      <span className="text-[9.5px] font-black text-amber-500 uppercase tracking-widest">Transition Blender</span>
                      <button type="button" onClick={handleBuildTransition} className="text-[8.5px] text-amber-500 font-bold hover:underline">Compile Transition</button>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[8px] text-slate-500 block uppercase font-mono">Transition Style</span>
                          <select 
                            value={selectedTransition} 
                            onChange={(e) => setSelectedTransition(e.target.value as any)}
                            className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-[10.5px]"
                          >
                            <option value="crossfade">Crossfade (Mix)</option>
                            <option value="dipToBlack">Dip to Black</option>
                            <option value="whipPan">Whip Pan Sweep</option>
                            <option value="morph-warp">Morph Warp Blend</option>
                            <option value="cyber-glitch">Cyber Glitch</option>
                          </select>
                        </div>

                        <div>
                          <span className="text-[8px] text-slate-500 block uppercase font-mono">Speed ms</span>
                          <input 
                            type="number" 
                            value={transitionDuration} 
                            onChange={(e) => setTransitionDuration(Number(e.target.value))}
                            className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-[10.5px] font-mono"
                          />
                        </div>
                      </div>

                      {builtTransition && (
                        <div className="space-y-1 animate-fadeIn">
                          <span className="text-[8px] text-emerald-400 block uppercase font-mono">COMPILED TRAN_SHADER:</span>
                          <pre className="p-2 bg-black border border-slate-850 text-[7px] text-slate-400 font-mono rounded max-h-[70px] overflow-y-auto whitespace-pre">
                            {builtTransition.compiledOverlayShader}
                          </pre>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Storyboard list snippet */}
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
                    <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Active AI Storyboard Grid</span>
                    <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                      {storyboardScenes.length > 0 ? (
                        storyboardScenes.map(sc => (
                          <div key={sc.shotNumber} className="p-1.5 bg-black/40 border border-slate-850 rounded-lg text-[9px] text-slate-400 hover:border-slate-800 transition">
                            <div className="flex justify-between text-slate-300 font-bold mb-0.5">
                              <span>SHOT {sc.shotNumber}: {sc.cameraSetup.toUpperCase()}</span>
                              <span className="text-violet-400 font-mono">{sc.duration}s</span>
                            </div>
                            <p className="line-clamp-2">{sc.description}</p>
                          </div>
                        ))
                      ) : (
                        <span className="text-[9px] text-slate-500 italic block py-4 text-center">Storyboard will automatically map when video synthesis is triggered.</span>
                      )}
                    </div>
                  </div>

                </div>

                {/* Log outputs console */}
                <div className="p-4 bg-black border border-slate-900 rounded-2xl space-y-1.5">
                  <span className="text-[8.5px] font-mono text-slate-500 uppercase block border-b border-slate-900 pb-0.5">Live Render System Event Console</span>
                  <div className="p-2 bg-black font-mono text-[9px] text-violet-400 max-h-[85px] overflow-y-auto space-y-1 leading-normal rounded">
                    {videoCompLog.length > 0 ? (
                      videoCompLog.map((log, idx) => <div key={idx}>{log}</div>)
                    ) : (
                      <span className="text-slate-600 italic">No compile cycles currently queued. Standing by.</span>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* =============== B. ADVANCED IMAGE STUDIO =============== */}
        {activeTab === 'imageStudio' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-violet-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-violet-400" />
                  Advanced Image Studio Workspace
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Edit contrast, trigger transparent background removals, upscale to 8K, or transplant stylistic neural layers.</p>
              </div>
              <span className="text-[8px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded uppercase font-black font-mono">StableDiffusion XL Active</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Image parameters Left */}
              <div className="lg:col-span-5 space-y-4 animate-fadeIn">
                
                {/* Generation prompt form */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3 text-xs">
                  <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest block border-b border-slate-850 pb-1">A. Image Synthesis Parameters</span>
                  
                  <div className="space-y-2">
                    <div>
                      <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Image Prompt</span>
                      <input 
                        type="text" 
                        value={imgPrompt}
                        onChange={(e) => setImgPrompt(e.target.value)}
                        className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl text-xs focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[8px] text-slate-500 block uppercase font-mono">Scale Dimension</span>
                        <select 
                          value={imgDimension}
                          onChange={(e) => setImgDimension(e.target.value as any)}
                          className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-xs"
                        >
                          <option value="1024x1024">Square (1024x1024)</option>
                          <option value="1920x1080">Landscape (1920x1080)</option>
                          <option value="1080x1920">Vertical (1080x1920)</option>
                        </select>
                      </div>

                      <div>
                        <span className="text-[8px] text-slate-500 block uppercase font-mono">Sampler algorithms</span>
                        <select 
                          value={imgSampler}
                          onChange={(e) => setImgSampler(e.target.value as any)}
                          className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-xs"
                        >
                          <option value="Euler a">Euler a (Classic)</option>
                          <option value="DPM++ 2M Karras">DPM++ 2M Karras</option>
                          <option value="UniPC">UniPC (Fast)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[8px] text-slate-500 block uppercase font-mono">Steps: {imgSteps}</span>
                        <input 
                          type="range" 
                          min={10} 
                          max={50} 
                          value={imgSteps} 
                          onChange={(e) => setImgSteps(Number(e.target.value))}
                          className="w-full accent-violet-600" 
                        />
                      </div>

                      <div>
                        <span className="text-[8px] text-slate-500 block uppercase font-mono">CFG Scale: {imgCfg}</span>
                        <input 
                          type="range" 
                          min={1.0} 
                          max={15.0} 
                          step={0.5} 
                          value={imgCfg} 
                          onChange={(e) => setImgCfg(Number(e.target.value))}
                          className="w-full accent-violet-600" 
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleGenerateImage}
                      className="w-full py-2 bg-gradient-to-r from-violet-600 to-indigo-650 hover:from-violet-700 hover:to-indigo-700 text-white font-black uppercase text-[10px] tracking-wider rounded-xl transition"
                    >
                      🎨 Generate Base Canvas Layer
                    </button>
                  </div>
                </div>

                {/* Editing adjustment sliders */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                    <span className="text-[9.5px] font-black text-indigo-400 uppercase tracking-widest">B. Image Adjustments & Filters</span>
                    <button type="button" onClick={handleApplyEditorAdjustments} className="text-[8.5px] text-indigo-400 uppercase font-black hover:underline">Apply Adjustments</button>
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    <div>
                      <span className="text-[8px] text-slate-500 block uppercase">Brightness: {editedAdjustments.brightness}%</span>
                      <input 
                        type="range" 
                        min={-50} 
                        max={50} 
                        value={editedAdjustments.brightness}
                        onChange={(e) => setEditedAdjustments(prev => ({ ...prev, brightness: Number(e.target.value) }))}
                        className="w-full accent-indigo-500"
                      />
                    </div>

                    <div>
                      <span className="text-[8px] text-slate-500 block uppercase">Contrast: {editedAdjustments.contrast}%</span>
                      <input 
                        type="range" 
                        min={-50} 
                        max={50} 
                        value={editedAdjustments.contrast}
                        onChange={(e) => setEditedAdjustments(prev => ({ ...prev, contrast: Number(e.target.value) }))}
                        className="w-full accent-indigo-500"
                      />
                    </div>

                    <div>
                      <span className="text-[8px] text-slate-500 block uppercase">Saturations: {editedAdjustments.saturation}%</span>
                      <input 
                        type="range" 
                        min={-50} 
                        max={50} 
                        value={editedAdjustments.saturation}
                        onChange={(e) => setEditedAdjustments(prev => ({ ...prev, saturation: Number(e.target.value) }))}
                        className="w-full accent-indigo-500"
                      />
                    </div>

                    <div>
                      <span className="text-[8px] text-slate-500 block uppercase">Tint overlay: {editedAdjustments.tint}°</span>
                      <input 
                        type="range" 
                        min={-180} 
                        max={180} 
                        value={editedAdjustments.tint}
                        onChange={(e) => setEditedAdjustments(prev => ({ ...prev, tint: Number(e.target.value) }))}
                        className="w-full accent-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Operations tools triggers */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest block border-b border-slate-850 pb-1">C. AI Layer Operations</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    
                    {/* Style transplant */}
                    <div className="p-2.5 bg-black border border-slate-850 rounded-xl space-y-2">
                      <span className="text-[8px] text-slate-500 block uppercase font-mono">Style Transplant</span>
                      <select 
                        value={transferStyle}
                        onChange={(e) => setTransferStyle(e.target.value as any)}
                        className="w-full p-1 bg-slate-900 border border-slate-800 text-white rounded text-[10px]"
                      >
                        <option value="neo-cyberpunk">Neon Cyberpunk</option>
                        <option value="vancouver-editorial">Vancouver Editorial</option>
                        <option value="oil-on-canvas">Artistic Oil Canvas</option>
                        <option value="pencil-sketch">Pencil Sketch</option>
                        <option value="renaissance-vintage">Renaissance Vintage</option>
                      </select>
                      <button 
                        type="button" 
                        onClick={handleRunStyleTransfer}
                        className="w-full py-1 bg-violet-600 hover:bg-violet-700 text-[8.5px] font-bold text-white uppercase rounded"
                      >
                        Blend style
                      </button>
                    </div>

                    {/* HD Edge Upscaler */}
                    <div className="p-2.5 bg-black border border-slate-850 rounded-xl space-y-2">
                      <span className="text-[8px] text-slate-500 block uppercase font-mono">HD Image Upscaler</span>
                      <div className="grid grid-cols-2 gap-1 text-[9px]">
                        <select 
                          value={upscaleFactor}
                          onChange={(e) => setUpscaleFactor(e.target.value as any)}
                          className="p-1 bg-slate-900 border border-slate-800 text-white rounded"
                        >
                          <option value="2x">2x Scale</option>
                          <option value="4x">4x Scale</option>
                          <option value="8x">8x Scale</option>
                        </select>
                        <select 
                          value={upscaleModel}
                          onChange={(e) => setUpscaleModel(e.target.value as any)}
                          className="p-1 bg-slate-900 border border-slate-800 text-white rounded"
                        >
                          <option value="StableSR-Extreme">StableSR</option>
                          <option value="RealESRGAN-General">ESRGAN</option>
                        </select>
                      </div>
                      <button 
                        type="button" 
                        onClick={handleRunUpscale}
                        className="w-full py-1 bg-indigo-600 hover:bg-indigo-700 text-[8.5px] font-bold text-white uppercase rounded"
                      >
                        Upscale Canvas
                      </button>
                    </div>

                  </div>

                  <button
                    type="button"
                    onClick={handleRunBackgroundRemoval}
                    className="w-full py-2 bg-gradient-to-r from-emerald-600 to-teal-650 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold uppercase text-[10px] rounded-xl transition"
                  >
                    ✂️ Trigger Background Removal Mask
                  </button>
                </div>

              </div>

              {/* View Output panel Right */}
              <div className="lg:col-span-7 space-y-4">
                
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-wide">Dynamic Image Work-Chamber</span>
                    <span className="text-[8px] text-violet-400 font-mono">V38 RENDER_PLANE</span>
                  </div>

                  {/* Sandbox canvas element with filters */}
                  <div className="bg-black border border-slate-850 rounded-xl overflow-hidden min-h-[220px] relative flex items-center justify-center p-3">
                    
                    {/* Apply CSS adjustments for real interactive simulation */}
                    <img 
                      src={imageStudioResult} 
                      alt="Workspace Canvas"
                      className="max-h-[280px] object-contain rounded-lg transition duration-200"
                      referrerPolicy="no-referrer"
                      style={{
                        filter: `brightness(${100 + editedAdjustments.brightness}%) contrast(${100 + editedAdjustments.contrast}%) saturate(${100 + editedAdjustments.saturation}%) hue-rotate(${editedAdjustments.tint}deg)`,
                        opacity: bgRemovedResult ? 0.75 : 1,
                        maskImage: bgRemovedResult ? 'radial-gradient(circle, black 60%, transparent 100%)' : undefined,
                        WebkitMaskImage: bgRemovedResult ? 'radial-gradient(circle, black 60%, transparent 100%)' : undefined
                      }}
                    />

                    {/* Status badges */}
                    <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 text-[8.5px] font-mono">
                      {bgRemovedResult && (
                        <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full uppercase font-black">
                          Cutout Active
                        </span>
                      )}
                      {upscaledResultReport && (
                        <span className="bg-violet-500/25 text-violet-300 border border-violet-500/30 px-2 py-0.5 rounded-full uppercase font-black px-2 py-0.5 rounded">
                          {upscaledResultReport.upscaledResolution} Upscaled
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Upscale reports block */}
                  {upscaledResultReport && (
                    <div className="p-3 bg-black border border-slate-850 rounded-xl grid grid-cols-2 text-[10px] text-slate-400 font-mono gap-1">
                      <div><strong className="text-violet-400">ORIG_SIZE:</strong> {upscaledResultReport.originalResolution}</div>
                      <div><strong className="text-violet-400">UPSCALED:</strong> {upscaledResultReport.upscaledResolution}</div>
                      <div><strong className="text-violet-400">SHARPEN:</strong> {upscaledResultReport.sharpeningStrength * 100}%</div>
                      <div><strong className="text-violet-400">NOISE_RED:</strong> {upscaledResultReport.noiseReductionMetric * 100}%</div>
                    </div>
                  )}
                </div>

                {/* Operations log outputs */}
                <div className="p-4 bg-black border border-slate-900 rounded-2xl space-y-1">
                  <span className="text-[8.5px] font-mono text-slate-500 uppercase block border-b border-slate-900 pb-0.5">Image editor event log</span>
                  <div className="p-2 bg-black font-mono text-[9px] text-indigo-400 max-h-[110px] overflow-y-auto space-y-1 leading-normal rounded">
                    {appliedEditsLog.length > 0 ? (
                      appliedEditsLog.map((log, idx) => <div key={idx}>{log}</div>)
                    ) : (
                      <span className="text-slate-600 italic">Input image prompt and tap "Generate Base Canvas Layer" to initiate logs.</span>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* =============== C. AVATAR STUDIO 2.0 =============== */}
        {activeTab === 'avatarStudio' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-violet-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-violet-400" />
                  Avatar Studio 2.0 Interface
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Select talking characters, tweak skeletal idle waves, or write speech lines to simulate real-time viseme lip syner.</p>
              </div>
              <span className="text-[8px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded uppercase font-black font-mono">Active Viseme Trackers</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Presets and Custom Creator left */}
              <div className="lg:col-span-5 space-y-4 animate-fadeIn">
                
                {/* Character list presets */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest block border-b border-slate-850 pb-1">A. Presets Library</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {charLib.getPresets().map(preset => (
                      <div 
                        key={preset.id} 
                        onClick={() => {
                          setActivePresetCharId(preset.id);
                          setAvatarName(preset.name);
                        }}
                        className={`p-3 rounded-xl border cursor-pointer select-none transition flex items-start gap-2.5 ${
                          activePresetCharId === preset.id
                            ? 'bg-gradient-to-br from-violet-950/30 to-indigo-950/30 border-violet-450 text-white'
                            : 'bg-black/45 border-slate-850 text-slate-400 hover:border-slate-800'
                        }`}
                      >
                        <span className="text-lg">{preset.avatarIcon}</span>
                        <div className="space-y-0.5">
                          <strong className="text-[11px] block text-white leading-tight">{preset.name}</strong>
                          <span className="text-[8.5px] text-slate-500 font-mono block uppercase">{preset.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Character Mesh creator */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 text-xs">
                  <span className="text-[9.5px] font-black text-indigo-400 uppercase tracking-widest block border-b border-slate-850 pb-1">B. Character Mesh Customizer</span>
                  
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[8px] text-slate-500 block uppercase font-mono">Character Name</span>
                        <input 
                          type="text" 
                          value={avatarName} 
                          onChange={(e) => setAvatarName(e.target.value)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-lg text-xs"
                        />
                      </div>

                      <div>
                        <span className="text-[8px] text-slate-500 block uppercase font-mono">Gender Map</span>
                        <select 
                          value={avatarGender}
                          onChange={(e) => setAvatarGender(e.target.value as any)}
                          className="w-full p-2 bg-black border border-slate-850 text-white rounded-lg text-xs"
                        >
                          <option value="male">Male Mesh</option>
                          <option value="female">Female Mesh</option>
                          <option value="non-binary">Non-Binary Mesh</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[8px] text-slate-500 block uppercase font-mono">Clothing Outfit</span>
                        <select 
                          value={avatarClothing}
                          onChange={(e) => setAvatarClothing(e.target.value as any)}
                          className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-xs"
                        >
                          <option value="cyberpunk-jacket">Cyberpunk Jacket</option>
                          <option value="corporate-suit">Corporate Suit</option>
                          <option value="academic-tweed">Academic Tweed</option>
                          <option value="futuristic-light-armor">Futuristic Light-Armor</option>
                        </select>
                      </div>

                      <div>
                        <span className="text-[8px] text-slate-500 block uppercase font-mono">Visor Accessories</span>
                        <select 
                          value={avatarAccessory}
                          onChange={(e) => setAvatarAccessory(e.target.value as any)}
                          className="w-full p-1.5 bg-black border border-slate-850 text-white rounded-lg text-xs"
                        >
                          <option value="none">None</option>
                          <option value="glasses">Minimal Glasses</option>
                          <option value="visor">Tactical Neural Visor</option>
                          <option value="quantum-earpiece">Quantum Earpiece</option>
                        </select>
                      </div>
                    </div>

                    <button 
                      type="button" 
                      onClick={handleCreateAvatarCharacter}
                      className="w-full py-2 bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition"
                    >
                      🧬 Compile Character Profile Mesh
                    </button>
                    
                    {createdAvatarProfile && (
                      <div className="p-3 bg-black border border-slate-850 rounded-xl text-[10px] font-mono text-slate-400 space-y-1">
                        <div><strong className="text-violet-400">CHAR_ID:</strong> {createdAvatarProfile.characterId}</div>
                        <div><strong className="text-violet-400">MESH_SEED:</strong> {createdAvatarProfile.avatarSeed}</div>
                        <div><strong className="text-violet-400">QUALITY:</strong> {createdAvatarProfile.meshQuality}</div>
                        <div className="text-[8.5px] border-t border-slate-900 mt-1.5 pt-1 text-slate-500 lowercase">{createdAvatarProfile.traits.join(" | ")}</div>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Lip speech synthesis Right */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Visualizer screen & Emotion blends */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Talking Avatar viewport</span>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Visualizer card */}
                    <div className="md:col-span-5 bg-black border border-slate-850 aspect-square rounded-xl relative overflow-hidden flex items-center justify-center min-h-[170px] select-all">
                      
                      {/* Synthesized Live head sways icon changing dynamically based on sin/cos idle loops */}
                      <div className="text-7xl group cursor-pointer transition relative" style={{
                        transform: `rotate(${liveIdleAngles.neckRoll * 4}deg) translate(${liveIdleAngles.spineYaw * 15}px, ${liveIdleAngles.neckPitch * 5}px)`
                      }}>
                        {activePresetCharId === 'sohil-ai' && '🧑‍💼'}
                        {activePresetCharId === 'kunal-tech' && '🧔'}
                        {activePresetCharId === 'ria-marketing' && '👩'}
                        {activePresetCharId === 'quantum-defender' && '🛡️'}
                        
                        {/* Live Blink Indicator */}
                        {liveIdleAngles.blinkState === 'closed' && (
                          <span className="absolute inset-0 text-7xl select-none opacity-40">😑</span>
                        )}
                      </div>

                      {/* Visemes mouth box overlays styled for talking mesh */}
                      {isPlayingLipSync && visemeTracks.length > 0 && (
                        <div className="absolute inset-x-0 bottom-4 text-center">
                          <span className="text-[8px] bg-indigo-500/20 text-indigo-300 font-mono px-2 py-0.5 rounded border border-indigo-500/30 font-black uppercase">
                            Phoneme: "{visemeTracks[currentVisemeIndex].phoneme}" | Viseme: {visemeTracks[currentVisemeIndex].visemeSymbol}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Muscle Groups facial blends list from emotion scale */}
                    <div className="md:col-span-7 p-3.5 bg-black border border-slate-850 rounded-xl space-y-2 text-xs">
                      <div className="flex justify-between items-center border-b border-slate-900 pb-1">
                        <span className="text-[9px] font-bold text-slate-300 uppercase">Facial Muscle Nodes</span>
                        <div className="flex bg-slate-900 rounded-lg p-0.5 border border-slate-800">
                          {(['happy', 'focused', 'suspicious'] as const).map(em => (
                            <button
                              key={em}
                              type="button"
                              onClick={() => setAvatarActiveEmotion(em)}
                              className={`px-1.5 py-0.5 text-[8.5px] rounded-md font-bold uppercase transition ${
                                avatarActiveEmotion === em 
                                  ? 'bg-violet-600 text-white' 
                                  : 'text-slate-500'
                              }`}
                            >
                              {em}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        {emotionEng.getFacialBlends(avatarActiveEmotion).map((node, idx) => (
                          <div key={idx} className="space-y-0.5">
                            <div className="flex justify-between text-[8px] font-mono text-slate-400">
                              <span>{node.muscleGroup}</span>
                              <span className="text-indigo-400">{node.intensity * 100}%</span>
                            </div>
                            <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-gradient-to-r from-violet-600 to-indigo-500 h-full" style={{ width: `${node.intensity * 100}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lip sync speech text input */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 text-xs">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                    <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest">C. Lip-Sync Text Engine</span>
                    {isPlayingLipSync && <span className="text-[8.5px] font-mono text-emerald-400 animate-pulse">● Lip Speech Active</span>}
                  </div>

                  <div className="space-y-2">
                    <input 
                      type="text" 
                      value={syncSpeechText}
                      onChange={(e) => setSyncSpeechText(e.target.value)}
                      placeholder="Type a line to generate structural mouth shape paths..."
                      className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl focus:outline-none focus:border-violet-500"
                    />

                    <button 
                      type="button" 
                      onClick={handleTriggerLipSync}
                      className="w-full py-2 bg-gradient-to-r from-violet-600 to-indigo-650 hover:from-violet-750 hover:to-indigo-700 text-white font-extrabold uppercase rounded-xl tracking-wider text-[10px]"
                    >
                      🔊 Synthesize Talking Avatar Speech
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* =============== D. MULTIMODAL BRAIN CORE =============== */}
        {activeTab === 'brainCore' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-violet-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-violet-400" />
                  Multimodal Brain Core Engine
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Fusion of optical frame labels, audio harmonics frequencies, and textual facts evaluated by reasoning modules.</p>
              </div>
              <span className="text-[8px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded uppercase font-black font-mono">Multi-Modal context transformer</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Input query Left */}
              <div className="lg:col-span-5 space-y-4 animate-fadeIn">
                
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 text-xs">
                  <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Cognitive Input Parameters</span>
                  
                  <div className="space-y-3">
                    <div>
                      <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Multimodal Reasoning Query</span>
                      <textarea
                        value={multimodalQuery}
                        onChange={(e) => setMultimodalQuery(e.target.value)}
                        rows={3}
                        className="w-full p-2.5 bg-black border border-slate-850 text-white rounded-xl focus:outline-none"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleTriggerMultimodalFusion}
                      disabled={isMultimodalWorking}
                      className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-indigo-650 hover:from-violet-700 hover:to-indigo-700 text-white font-black uppercase tracking-wider rounded-xl text-[10px] transition flex items-center justify-center gap-1.5"
                    >
                      {isMultimodalWorking ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Cpu className="w-3.5 h-3.5 text-violet-400" />}
                      <span>Trigger Multimodal Fusion Transformer</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Brain output analysis details charts Right */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* OCR & Optical tokens detections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2.5 text-xs">
                    <span className="text-[9.5px] font-black text-cyan-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Vision Detection (OCR & tags)</span>
                    {visionLabels.length > 0 ? (
                      <div className="space-y-2">
                        <div className="p-1.5 bg-black border border-slate-850 text-[9.5px] font-mono text-slate-400 rounded">
                          <strong className="text-white block">Extracted Content:</strong>
                          {ocrTextExtracted}
                        </div>
                        <div className="space-y-1 pr-1 max-h-[105px] overflow-y-auto">
                          {visionLabels.map((lbl, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[9px] font-mono border-b border-slate-900 py-0.5">
                              <span>🧬 {lbl.name}</span>
                              <span className="text-cyan-400">{(lbl.confidence * 100).toFixed(0)}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <span className="text-[9.5px] text-slate-500 italic block py-4 text-center">Vision analyzer waiting for fusion cycle.</span>
                    )}
                  </div>

                  {/* Audio tone analyser */}
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2.5 text-xs">
                    <span className="text-[9.5px] font-black text-amber-500 uppercase tracking-widest block border-b border-slate-850 pb-1">Audio Spectrogram Detections</span>
                    {audioSpectra ? (
                      <div className="space-y-2.5 font-mono text-[9px]">
                        <div className="flex justify-between border-b border-slate-900 py-0.5">
                          <span>VOCAL_PITCH:</span>
                          <span className="text-amber-400">{audioSpectra.vocalPitchHz} Hz</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-900 py-0.5">
                          <span>NOISE_FLOOR:</span>
                          <span className="text-amber-400">{audioSpectra.noiseFloorDb} dB</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-900 py-0.5">
                          <span>ENERGY_LEVEL:</span>
                          <span className="text-amber-400">{audioSpectra.emotionalEnergyLevel.toUpperCase()}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-900 py-0.5">
                          <span>CONFIDENCE:</span>
                          <span className="text-amber-400">{(audioSpectra.confidenceScore * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-[9.5px] text-slate-500 italic block py-4 text-center">Audio frequency spectrum waiting for fusion cycle.</span>
                    )}
                  </div>

                </div>

                {/* Timeline analyzer clips */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2 text-xs">
                  <span className="text-[9.5px] font-black text-indigo-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Video Timeline Segments scan</span>
                  <div className="space-y-1.5 max-h-[140px] overflow-y-auto">
                    {timelineSnippets.length > 0 ? (
                      timelineSnippets.map((clip, idx) => (
                        <div key={idx} className="p-2 bg-black border border-slate-850 rounded-xl space-y-0.5 font-mono text-[9px] text-slate-400">
                          <div className="flex justify-between text-slate-300 font-bold">
                            <span>⏱ {clip.shotRange}</span>
                            <span>Match: {clip.visualCoherenceScore * 100}%</span>
                          </div>
                          <p className="text-slate-500">{clip.dominantAction}</p>
                        </div>
                      ))
                    ) : (
                      <span className="text-[9.5px] text-slate-500 italic block py-4 text-center">Timeline segmentation analysis waiting for fusion cycle.</span>
                    )}
                  </div>
                </div>

                {/* Fused Transformer Context summary details */}
                {fusedTokenSummary && (
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-4 animate-fadeIn">
                    
                    {/* Token detail */}
                    <div className="md:col-span-4 bg-black/60 border border-slate-850 p-3 rounded-xl space-y-1 text-center font-mono">
                      <span className="text-[8px] text-slate-500 block uppercase">Fused Token Ref</span>
                      <strong className="text-xs text-white block">{fusedTokenSummary.fusedTokenIndex}</strong>
                      <span className="text-[8px] text-violet-400 block uppercase">Match Ratio: {fusedTokenSummary.crossChannelCoherence * 100}%</span>
                    </div>

                    {/* Insights lists */}
                    <div className="md:col-span-8 p-3 bg-black/60 border border-slate-850 rounded-xl space-y-1 text-[9.5px]">
                      <span className="text-[8.5px] font-mono text-slate-500 block uppercase border-b border-slate-900 pb-0.5">Fused Cognitive Log</span>
                      <div className="space-y-1 max-h-[110px] overflow-y-auto font-mono text-slate-400 text-[8.5px]">
                        {fusedTokenSummary.fusedInsights.map((ins, idx) => (
                          <div key={idx}>🔸 {ins}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Cognitive Reasoning Steps Conclusion */}
                {reasoningConclusion && (
                  <div className="p-4 bg-[#0a1515] border border-emerald-500/30 rounded-2xl space-y-2 animate-fadeIn text-xs">
                    <span className="text-[9.5px] font-black text-emerald-400 uppercase tracking-widest block border-b border-emerald-950 pb-0.5">Decision Reasoning core conclusion</span>
                    <strong className="text-emerald-300 block">{reasoningConclusion.conclusionText}</strong>
                    
                    <div className="space-y-1 border-t border-emerald-950 pt-2 font-mono text-[8.5px] text-slate-400">
                      {reasoningConclusion.stepsTaken.map(step => (
                        <div key={step.stepIndex} className="flex justify-between">
                          <span>• Step {step.stepIndex}: {step.assertion}</span>
                          <span className="text-emerald-500">{(step.confidenceScore * 100).toFixed(0)}% confident</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        )}

        {/* =============== E. CLOUD PRODUCTION LAYER =============== */}
        {activeTab === 'productionLayer' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-violet-950/60 pb-2">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Cloud className="w-4 h-4 text-violet-400" />
                  Cloud Production Layer Dashboard
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Examine system backup schedules, scale factors, auto-scaling recommended replicas and CPU latency loads.</p>
              </div>
              <span className="text-[8px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded uppercase font-black font-mono">Isolated Port @3000 Active</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Deployments & Monitoring left */}
              <div className="lg:col-span-5 space-y-4 animate-fadeIn">
                
                {/* Active Deployment */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 text-xs">
                  <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Deploy Manager status</span>
                  
                  <div className="space-y-2 font-mono text-[9.5px]">
                    <div className="flex justify-between text-slate-400 border-b border-slate-900 py-0.5">
                      <span>SERVICE_NAME:</span>
                      <strong className="text-white">{activeDeployment.serviceName}</strong>
                    </div>
                    <div className="flex justify-between text-slate-400 border-b border-slate-900 py-0.5">
                      <span>DEPLOYMENT_ID:</span>
                      <span className="text-indigo-400 font-bold">{activeDeployment.deploymentId}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 border-b border-slate-900 py-0.5">
                      <span>ACTIVE_REVISION:</span>
                      <span className="text-cyan-400 font-black">{activeDeployment.activeRevision}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 border-b border-slate-900 py-0.5">
                      <span>ROUTED_TRAFFIC:</span>
                      <span className="text-white font-black">{activeDeployment.trafficPercent}%</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-900 py-0.5">
                      <span>STATUS:</span>
                      <strong className="text-emerald-400 uppercase">HEALTHY</strong>
                    </div>
                  </div>
                </div>

                {/* Real-time Diagnostics Center indicators */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3 text-xs">
                  <span className="text-[9.5px] font-black text-indigo-400 uppercase tracking-widest block border-b border-slate-850 pb-1">Live Diagnostics & Load Indicator</span>
                  
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] font-mono text-slate-400 uppercase">
                        <span>CPU Core Load utilization</span>
                        <span>{systemMetrics.cpuUsagePercent}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-violet-600 h-full" style={{ width: `${systemMetrics.cpuUsagePercent}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] font-mono text-slate-400 uppercase">
                        <span>Memory RAM Bandwidth</span>
                        <span>{systemMetrics.memoryUsagePercent}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-indigo-600 h-full" style={{ width: `${systemMetrics.memoryUsagePercent}%` }} />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[9px] font-mono border-t border-slate-905 pt-2">
                      <div>
                        <span className="text-[8px] text-slate-500 block">Traffic Ingress</span>
                        <strong className="text-white">{systemMetrics.ingressTrafficGb} GB/s</strong>
                      </div>
                      <div>
                        <span className="text-[8px] text-slate-500 block">Active Requests</span>
                        <strong className="text-white">{systemMetrics.activeRequestsCount}</strong>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Backups & Scaling solvers Right */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Backups trigger */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                    <span className="text-[9.5px] font-black text-amber-500 uppercase tracking-widest">Backup & Archive logs</span>
                    <button type="button" onClick={handleTriggerImmediateBackup} className="text-[8.5px] text-amber-500 hover:underline uppercase font-bold">Trigger Snap</button>
                  </div>

                  <div className="space-y-1.5 max-h-[110px] overflow-y-auto pr-1">
                    {backupLogs.map(log => (
                      <div key={log.id} className="p-2 bg-black/60 border border-slate-850 rounded-xl flex justify-between items-center text-[9px] font-mono text-slate-400">
                        <div>
                          <strong className="text-slate-300 block">{log.id}</strong>
                          <span className="text-[8px] text-slate-500 lowercase leading-none">{log.timestamp}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-amber-500 block font-bold">{(log.bytesCompressed / 1000000).toFixed(1)} MB</span>
                          <span className="text-[7.5px] text-slate-500 uppercase">{log.destination}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Auto-scaling evaluate tool */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                    <span className="text-[9.5px] font-black text-violet-400 uppercase tracking-widest">Dynamic Scaling Multi-Tenancy Solver</span>
                    <button type="button" onClick={handleEvaluateReplicas} className="text-[8.5px] text-violet-400 hover:underline uppercase font-bold">Solve scaling</button>
                  </div>

                  <p className="text-[9.5px] text-slate-500">Trigger standard scaling analysis loops. Measures request counts and CPU capacities dynamically.</p>

                  {scaleRec ? (
                    <div className="p-3 bg-black/80 border border-slate-850 rounded-xl grid grid-cols-2 text-[10px] font-mono text-slate-400 gap-2 animate-fadeIn">
                      <div><strong className="text-violet-400">CURR_REPLICAS:</strong> {scaleRec.currentReplicasCount} Nodes</div>
                      <div><strong className="text-violet-400">RECOMMENDED:</strong> {scaleRec.recommendedReplicasCount} Nodes</div>
                      <div><strong className="text-violet-400">LOAD_INDEX_FACTOR:</strong> {(scaleRec.loadIndexFactor * 100).toFixed(1)}%</div>
                      <div><strong className="text-violet-400">TRIGGER:</strong> {scaleRec.triggerEvent}</div>
                      <div className="col-span-2 border-t border-slate-900 pt-1.5 flex justify-between">
                        <span>AUTO_STATUS:</span>
                        <strong className={scaleRec.autoScaleAppliedStatus ? "text-emerald-400" : "text-slate-500"}>
                          {scaleRec.autoScaleAppliedStatus ? "AUTO_SCALED_COMPLETED" : "STEADY_REPLICAS"}
                        </strong>
                      </div>
                    </div>
                  ) : (
                    <span className="text-[9.5px] text-slate-500 italic block py-4 text-center">Standard scale index not calculated yet. Tap "Solve scaling" above.</span>
                  )}
                </div>

                {/* API Usage & Subscribers tokens aggregated metrics */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3 text-xs">
                  <span className="text-[9.5px] font-black text-slate-205 uppercase tracking-widest block border-b border-slate-850 pb-1">API usage & aggregated metrics</span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="p-2.5 bg-black/45 border border-slate-850 rounded-xl">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block leading-none">Subscribers:</span>
                      <strong className="text-xs text-white block mt-1 font-mono">{usageReport.dailyActiveSubscribers}</strong>
                    </div>
                    <div className="p-2.5 bg-black/45 border border-slate-850 rounded-xl">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block leading-none">Tokens Used:</span>
                      <strong className="text-xs text-indigo-400 block mt-1 font-mono">{usageReport.totalQueryTokensUsed.toLocaleString()}</strong>
                    </div>
                    <div className="p-2.5 bg-black/45 border border-slate-850 rounded-xl">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block leading-none">Compile Tks:</span>
                      <strong className="text-xs text-cyan-400 block mt-1 font-mono">{usageReport.apiTokensCompiledCount}</strong>
                    </div>
                    <div className="p-2.5 bg-black/45 border border-slate-850 rounded-xl">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block leading-none">Operating Est:</span>
                      <strong className="text-xs text-emerald-400 block mt-1 font-mono">${usageReport.estimatedCostUsd.toFixed(1)}</strong>
                    </div>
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
