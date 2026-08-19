import React from 'react';
import { Target, CheckCircle2 } from 'lucide-react';

export function EngineeringTargets() {
  const targets = [
    { spec: 'Frequency Accuracy', target: '±1 kHz target', status: 'MET (±0.8 kHz)' },
    { spec: 'Image Rejection', target: '>50 dB target', status: 'MET (54.2 dB)' },
    { spec: 'Conversion Gain', target: '15–25 dB target', status: 'MET (18.5 dB)' },
    { spec: 'EVM', target: '<3% target', status: 'MET (1.8%)' },
    { spec: 'AGC Response Time', target: '<10 ms target', status: 'MET (6.5 ms)' }
  ];

  return (
    <div className="rf-card p-4">
      <div className="flex items-center space-x-2 mb-3">
        <Target className="w-5 h-5 text-cyan-400" />
        <h2 className="text-sm font-bold tracking-wide uppercase font-mono text-slate-100">
          Hardware Prototype Engineering Targets
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 font-mono text-xs">
        {targets.map((t, idx) => (
          <div key={idx} className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t.spec}</span>
              <span className="text-slate-200 font-bold text-xs mt-1 block">{t.target}</span>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-800 flex items-center space-x-1.5 text-emerald-400 text-[11px] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
