import React, { useState, useEffect } from 'react';
import { 
  ListTodo, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ChevronRight, 
  Copy, 
  Check, 
  Sparkles,
  Plus
} from 'lucide-react';
import { taskOrchestrator } from '../../v111/TaskOrchestrator';
import { intelligenceRouter } from '../../v111/IntelligenceRouter';
import { OrchestratedTask, OrchestratedTaskStep } from '../../v111/types';

interface V111TaskOrchestratorPanelProps {
  theme?: 'dark' | 'light';
}

export const V111TaskOrchestratorPanel: React.FC<V111TaskOrchestratorPanelProps> = ({
  theme = 'dark'
}) => {
  const [tasks, setTasks] = useState<OrchestratedTask[]>(taskOrchestrator.getAllTasks());
  const [selectedTask, setSelectedTask] = useState<OrchestratedTask | null>(tasks[0] || null);
  const [newGoal, setNewGoal] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [copiedStepId, setCopiedStepId] = useState<string | null>(null);

  const refreshTasks = () => {
    const list = taskOrchestrator.getAllTasks();
    setTasks(list);
    if (selectedTask) {
      const updated = list.find(t => t.id === selectedTask.id);
      if (updated) setSelectedTask(updated);
    }
  };

  useEffect(() => {
    refreshTasks();
  }, []);

  const handleCreateTask = () => {
    if (!newGoal.trim()) return;
    const task = taskOrchestrator.createTask(newGoal.trim());
    setNewGoal('');
    refreshTasks();
    setSelectedTask(task);
  };

  const handleRunTask = async (task: OrchestratedTask) => {
    setIsExecuting(true);
    try {
      await taskOrchestrator.executeTask(
        task.id,
        async (step: OrchestratedTaskStep, currentTask: OrchestratedTask) => {
          // Execute step with AI router
          const prompt = `You are executing Step ${step.stepNumber} of task: "${currentTask.goal}".
Step Title: ${step.title}
Step Instructions: ${step.description}
Please provide a comprehensive, production-ready deliverable for this step.`;

          const res = await intelligenceRouter.chat({
            message: prompt,
            taskType: "REASONING"
          });

          return res.reply;
        },
        () => {
          refreshTasks();
        }
      );
    } catch (e) {
      console.warn('[Task Execution Error]:', e);
    } finally {
      setIsExecuting(false);
      refreshTasks();
    }
  };

  const handleRetryStep = (taskId: string, index: number) => {
    taskOrchestrator.retryStep(taskId, index);
    refreshTasks();
  };

  const handleCancelTask = (taskId: string) => {
    taskOrchestrator.cancelTask(taskId);
    setIsExecuting(false);
    refreshTasks();
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStepId(id);
    setTimeout(() => setCopiedStepId(null), 2000);
  };

  return (
    <div className={`p-4 md:p-6 space-y-6 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <ListTodo className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl md:text-2xl font-black tracking-tight">Multi-Step Task Orchestrator V111</h1>
          </div>
          <p className="text-xs text-slate-400">
            Deconstruct complex objectives into structured sequential pipelines with step verification and retries.
          </p>
        </div>
      </div>

      {/* 2. New Task Prompt Box */}
      <div className={`p-4 rounded-2xl border space-y-3 ${
        theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Define High-Level Objective</span>
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreateTask()}
            placeholder="E.g. Create complete YouTube video: script, image scene prompts, and thumbnail concept"
            className={`flex-1 p-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none ${
              theme === 'dark' ? 'bg-slate-950 border-slate-800 focus:border-indigo-400' : 'bg-slate-50 border-slate-300'
            }`}
          />
          <button
            type="button"
            onClick={handleCreateTask}
            disabled={!newGoal.trim()}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shrink-0 ${
              !newGoal.trim() ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Decompose & Plan Task</span>
          </button>
        </div>
      </div>

      {/* 3. Task View & Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Task List (4 cols) */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">All Pipelines ({tasks.length})</span>
          {tasks.length === 0 ? (
            <div className="p-4 rounded-xl border border-slate-800 text-xs text-slate-500 text-center">
              No tasks created yet.
            </div>
          ) : (
            tasks.map(t => (
              <div
                key={t.id}
                onClick={() => setSelectedTask(t)}
                className={`p-3 rounded-xl border cursor-pointer transition-all space-y-2 ${
                  selectedTask?.id === t.id 
                    ? 'border-indigo-400/50 bg-indigo-500/10' 
                    : theme === 'dark' ? 'bg-slate-900/40 border-slate-800 hover:bg-slate-900' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold truncate max-w-[180px]">{t.title}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    t.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                    t.status === 'running' ? 'bg-amber-500/10 text-amber-400 animate-pulse' :
                    'bg-slate-500/10 text-slate-400'
                  }`}>
                    {t.status}
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${t.progressPercent}%` }} />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Selected Task Details & Step Output (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {selectedTask ? (
            <div className={`p-5 rounded-2xl border space-y-4 ${
              theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              
              {/* Task Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="space-y-1">
                  <h2 className="text-base font-bold">{selectedTask.title}</h2>
                  <p className="text-xs text-slate-400">{selectedTask.goal}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selectedTask.status === 'running' ? (
                    <button
                      type="button"
                      onClick={() => handleCancelTask(selectedTask.id)}
                      className="px-3 py-1.5 rounded-xl border border-red-500/40 text-red-400 text-xs font-bold flex items-center gap-1"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Task</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRunTask(selectedTask)}
                      disabled={isExecuting}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1 shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{selectedTask.progressPercent === 100 ? 'Rerun Task' : 'Execute Steps'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Summary Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>Overall Pipeline Progress</span>
                  <span className="font-bold text-indigo-400">{selectedTask.progressPercent}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${selectedTask.progressPercent}%` }} 
                  />
                </div>
              </div>

              {/* Steps List */}
              <div className="space-y-3 pt-2">
                {selectedTask.steps.map((step, idx) => (
                  <div 
                    key={step.id} 
                    className={`p-4 rounded-xl border space-y-2 ${
                      step.status === 'completed' ? 'bg-emerald-500/5 border-emerald-500/20' :
                      step.status === 'running' ? 'bg-amber-500/5 border-amber-500/30' :
                      step.status === 'failed' ? 'bg-red-500/5 border-red-500/30' :
                      theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {step.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        {step.status === 'running' && <Clock className="w-4 h-4 text-amber-400 animate-spin" />}
                        {step.status === 'failed' && <AlertCircle className="w-4 h-4 text-red-400" />}
                        {step.status === 'pending' && <Clock className="w-4 h-4 text-slate-500" />}
                        <span className="text-xs font-bold">Step {step.stepNumber}: {step.title}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                          step.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                          step.status === 'running' ? 'bg-amber-500/10 text-amber-400' :
                          step.status === 'failed' ? 'bg-red-500/10 text-red-400' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          {step.status}
                        </span>

                        {step.status === 'failed' && (
                          <button
                            type="button"
                            onClick={() => handleRetryStep(selectedTask.id, idx)}
                            className="text-xs text-amber-400 hover:underline flex items-center gap-1"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Retry</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400">{step.description}</p>

                    {/* Step Output Box if available */}
                    {step.output && (
                      <div className="mt-2 p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase border-b border-slate-800 pb-1">
                          <span>Output Deliverable</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(step.output || '', step.id)}
                            className="flex items-center gap-1 hover:text-white"
                          >
                            {copiedStepId === step.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedStepId === step.id ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                        <p className="whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto font-mono text-[11px] text-amber-200">
                          {step.output}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          ) : (
            <div className="p-8 text-center rounded-2xl border border-slate-800 text-slate-500 text-xs">
              Select or create a task from the left to view its execution pipeline.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
