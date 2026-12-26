import React, { useState, useEffect } from "react";
import {
  Radio, Send, Filter, RefreshCw, Activity, Layers, Play
} from "lucide-react";
import { SystemEvent } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function EventIntelligenceBusPanel({ theme = "dark" }: Props) {
  const [events, setEvents] = useState<SystemEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [topicInput, setTopicInput] = useState("battery.low");
  const [sourceInput, setSourceInput] = useState("HardwareDaemon");
  const [selectedFilter, setSelectedFilter] = useState("ALL");

  const fetchEvents = async () => {
    try {
      const data = await V110_5_Service.getEvents();
      setEvents(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await V110_5_Service.publishEvent(topicInput, sourceInput, { battery: 14, state: "discharging" });
      await fetchEvents();
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === "dark";
  const filteredEvents = selectedFilter === "ALL"
    ? events
    : events.filter((ev) => ev.topic.toLowerCase().includes(selectedFilter.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isDark ? "bg-slate-900/80 border-cyan-500/30" : "bg-white border-cyan-300 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
              <Radio className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">EVENT INTELLIGENCE BUS</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  DECOUPLED PUB/SUB
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Decoupled event backbone: battery.low, user.spoke, task.failed, file.created triggering Proactive Agent, UI Notifications, Self-Healing without spaghetti coupling.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchEvents}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Feed
          </button>
        </div>
      </div>

      {/* Test Publish Event Bar */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
      }`}>
        <div className="flex items-center gap-2 mb-3">
          <Send className="w-4 h-4 text-indigo-400" />
          <h3 className="font-bold text-sm">Publish Test Event into Reactive Bus</h3>
        </div>

        <form onSubmit={handlePublish} className="flex flex-col sm:flex-row gap-3">
          <select
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-300 font-mono"
          >
            <option value="battery.low">battery.low</option>
            <option value="user.spoke">user.spoke</option>
            <option value="task.failed">task.failed</option>
            <option value="file.created">file.created</option>
            <option value="workflow.finished">workflow.finished</option>
          </select>

          <input
            type="text"
            value={sourceInput}
            onChange={(e) => setSourceInput(e.target.value)}
            placeholder="Publisher Source"
            className={`sm:w-48 px-3 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
              isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-slate-900"
            }`}
          />

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            Broadcast Event
          </button>
        </form>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {["ALL", "battery", "task", "user", "workflow"].map((flt) => (
          <button
            key={flt}
            type="button"
            onClick={() => setSelectedFilter(flt)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-mono transition-all ${
              selectedFilter === flt
                ? "bg-indigo-500 text-white border-indigo-400 font-bold"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            {flt.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Event Stream */}
      <div className="space-y-3">
        {filteredEvents.map((ev) => (
          <div
            key={ev.id}
            className={`p-4 rounded-xl border ${
              isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="font-bold text-indigo-400">{ev.topic}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-300">from [{ev.source}]</span>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                {new Date(ev.timestamp).toLocaleTimeString()}
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-400 font-mono">
              <span>Correlation ID:</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                {ev.correlationId || "corr-global"}
              </span>
              <span>Source:</span>
              <span className="px-1.5 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/40">
                {ev.source}
              </span>
            </div>

            <pre className="mt-2 p-2 rounded bg-slate-950 font-mono text-[10px] text-slate-400 overflow-x-auto">
              {JSON.stringify(ev.payload)}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}
