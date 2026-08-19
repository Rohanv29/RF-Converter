import React from 'react';
import { Cpu, Radio, Brain, Server, ShieldCheck, Wifi } from 'lucide-react';

export function StatusCard({ systemStatus }) {
  const cards = [
    {
      name: 'SDR Status',
      status: systemStatus.sdr?.status || 'CONNECTED',
      detail: systemStatus.sdr?.detail || 'LimeSDR (Simulated)',
      icon: Radio,
      color: 'emerald'
    },
    {
      name: 'GNU Radio Status',
      status: systemStatus.gnuRadio?.status || 'RUNNING',
      detail: systemStatus.gnuRadio?.detail || 'DSP Flowgraph',
      icon: Cpu,
      color: 'emerald'
    },
    {
      name: 'AI Engine Status',
      status: systemStatus.aiEngine?.status || 'ACTIVE',
      detail: systemStatus.aiEngine?.detail || 'Neural Net Signal Classifier',
      icon: Brain,
      color: 'emerald'
    },
    {
      name: 'Backend Status',
      status: systemStatus.backend?.status || 'ONLINE',
      detail: systemStatus.backend?.detail || 'Express + Socket.IO',
      icon: Server,
      color: 'emerald'
    },
    {
      name: 'Calibration Status',
      status: systemStatus.calibration?.status || 'OPTIMAL',
      detail: systemStatus.calibration?.detail || 'Zero-bias matrix applied',
      icon: ShieldCheck,
      color: 'emerald'
    },
    {
      name: 'Connection Status',
      status: systemStatus.connection?.status || 'STABLE',
      detail: systemStatus.connection?.detail || 'WebSocket stream active',
      icon: Wifi,
      color: 'emerald'
    }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        const isOk = card.status === 'CONNECTED' || card.status === 'RUNNING' || card.status === 'ACTIVE' || card.status === 'ONLINE' || card.status === 'OPTIMAL' || card.status === 'STABLE';
        
        return (
          <div key={idx} className="rf-card p-3 flex flex-col justify-between hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400 font-semibold">
                {card.name}
              </span>
              <IconComponent className="w-4 h-4 text-slate-400" />
            </div>

            <div className="flex items-center space-x-2 my-1">
              <span className={`h-2.5 w-2.5 rounded-full ${isOk ? 'bg-emerald-400 shadow-sm shadow-emerald-500/50 animate-pulse' : 'bg-amber-400'}`} />
              <span className="font-mono text-xs font-bold text-slate-100 tracking-wide">
                ● {card.status}
              </span>
            </div>

            <p className="text-[10px] text-slate-400 font-mono truncate mt-1">
              {card.detail}
            </p>
          </div>
        );
      })}
    </div>
  );
}
