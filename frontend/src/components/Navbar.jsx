import React from 'react';
import { Activity, Radio, Cpu, Wifi, Server, ShieldCheck } from 'lucide-react';

export function Navbar({ hardwareMode, onToggleMode }) {
  return (
    <header className="bg-slate-900/90 border-b border-slate-800 backdrop-blur-md sticky top-0 z-50 px-4 lg:px-8 py-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Branding & Subtitle */}
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              AI-Assisted Adaptive RF Control Center
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono">
                v1.0.0
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-mono flex items-center gap-2">
              <span>SDR</span> • <span>DSP</span> • <span>AI</span> • <span>Real-Time Monitoring</span>
            </p>
          </div>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center space-x-4">
          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 font-mono text-xs">
            <button
              onClick={() => onToggleMode('SIMULATION')}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                !hardwareMode
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm shadow-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              SIMULATION MODE
            </button>
            <button
              onClick={() => onToggleMode('HARDWARE')}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                hardwareMode
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm shadow-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              HARDWARE MODE (SDR)
            </button>
          </div>

          {/* Status Badge */}
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 font-mono text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>SIMULATION ACTIVE</span>
          </div>
        </div>

      </div>
    </header>
  );
}
