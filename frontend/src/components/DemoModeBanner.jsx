import React from 'react';
import { Info, Cpu, CheckCircle2 } from 'lucide-react';

export function DemoModeBanner() {
  return (
    <div className="bg-gradient-to-r from-emerald-950/70 via-slate-900 to-cyan-950/70 border-b border-emerald-500/20 px-4 py-2.5 text-xs text-slate-300 font-mono">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30 tracking-wider">
            DEMO / SIMULATION MODE
          </span>
          <span className="text-slate-300">
            Running full synthetic RF DSP simulation engine at 1.2 GHz / 10 MS/s.
          </span>
        </div>
        <div className="flex items-center space-x-4 text-slate-400">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" /> GNU Radio Provider Interface Ready
          </span>
          <span className="flex items-center gap-1 text-cyan-400">
            <Cpu className="w-3.5 h-3.5" /> LimeSDR Abstraction Active
          </span>
        </div>
      </div>
    </div>
  );
}
