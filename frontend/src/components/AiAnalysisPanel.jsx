import React from 'react';
import { Brain, Sparkles, AlertCircle, ShieldCheck, CheckCircle } from 'lucide-react';

export function AiAnalysisPanel({ aiAnalysis }) {
  const signal = aiAnalysis.detectedSignal || 'QPSK';
  const confidence = (aiAnalysis.confidenceScore || 94.7).toFixed(1);
  const interference = aiAnalysis.interferenceLevel || 'LOW';
  const quality = aiAnalysis.signalQuality || 'GOOD';
  const recGain = (aiAnalysis.recommendedGainDb || 18.2).toFixed(1);
  const recFilter = aiAnalysis.recommendedFilter || '2 MHz LPF';
  const aiDecision = aiAnalysis.aiDecision || 'Maintain Current Parameters';

  return (
    <div className="rf-card p-4 relative overflow-hidden flex flex-col justify-between">
      {/* Background Accent */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Title Header */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h2 className="text-sm font-bold tracking-wide uppercase font-mono text-slate-100">
              AI Signal Analysis & Optimization
            </h2>
          </div>
          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono text-[10px] border border-amber-500/30 font-semibold">
            SIMULATION / DEMO AI LAYER
          </span>
        </div>

        {/* AI Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono mb-4">
          <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Detected Signal</span>
            <span className="text-base font-bold text-emerald-400 mt-1 block">{signal}</span>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Signal Confidence</span>
            <span className="text-base font-bold text-cyan-400 mt-1 block">{confidence}%</span>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Interference</span>
            <span className={`text-base font-bold mt-1 block ${interference === 'HIGH' ? 'text-rose-400' : 'text-emerald-400'}`}>
              {interference}
            </span>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Signal Quality</span>
            <span className="text-base font-bold text-emerald-400 mt-1 block">{quality}</span>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs mb-4">
          <div className="bg-slate-900/50 p-2.5 rounded border border-slate-800/80 flex items-center justify-between">
            <span className="text-slate-400">Recommended Gain:</span>
            <span className="text-amber-400 font-bold">{recGain} dB</span>
          </div>

          <div className="bg-slate-900/50 p-2.5 rounded border border-slate-800/80 flex items-center justify-between">
            <span className="text-slate-400">Recommended Filter:</span>
            <span className="text-cyan-400 font-bold">{recFilter}</span>
          </div>
        </div>

        {/* AI Decision Box */}
        <div className="bg-emerald-950/40 border border-emerald-500/30 p-3 rounded-lg font-mono text-xs">
          <div className="flex items-center space-x-2 text-emerald-400 font-semibold mb-1">
            <Sparkles className="w-4 h-4" />
            <span>AI ADAPTIVE DECISION</span>
          </div>
          <p className="text-slate-200 leading-relaxed font-mono">
            {aiDecision}
          </p>
        </div>
      </div>

      {/* Footer Disclaimer Notice */}
      <div className="mt-3 text-[10px] text-slate-500 font-mono italic">
        * Neural signal inference running in simulation mode. Python SciPy/NumPy microservice target active.
      </div>
    </div>
  );
}
