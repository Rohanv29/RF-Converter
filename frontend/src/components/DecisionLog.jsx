import React from 'react';
import { Terminal, Shield, Sparkles } from 'lucide-react';

export function DecisionLog({ logs }) {
  return (
    <div className="rf-card p-4 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-bold tracking-wide uppercase font-mono text-slate-100">
            AI Decision & System Activity Log
          </h2>
        </div>
        <span className="text-[10px] font-mono text-slate-400">
          WEBSOCKET STREAM ACTIVE
        </span>
      </div>

      {/* Terminal Output Window */}
      <div className="bg-[#090d16] border border-slate-800 rounded-lg p-3 font-mono text-xs text-slate-300 flex-1 overflow-y-auto max-h-[260px] space-y-2 select-text">
        {logs.length === 0 ? (
          <div className="text-slate-600 italic">Connecting to live log telemetry stream...</div>
        ) : (
          logs.map((item) => {
            const isAi = item.text.includes('AI') || item.text.includes('Interference');
            const isCalib = item.text.includes('Calibration');

            return (
              <div key={item.id} className="flex space-x-3 items-start leading-relaxed hover:bg-slate-900/50 p-1 rounded transition-colors">
                <span className="text-slate-500 font-bold shrink-0">{item.timestamp}</span>
                <span className={`flex-1 ${
                  isAi ? 'text-emerald-400' : isCalib ? 'text-cyan-400' : 'text-slate-200'
                }`}>
                  {item.text}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
