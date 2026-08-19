import React from 'react';
import { Gauge, Sliders, Signal, Activity, Hash, Layers, ShieldAlert } from 'lucide-react';

export function RfParameters({ rfConfig, spectrum }) {
  const centerFreqGhz = ((rfConfig.centerFreqMHz || 1200) / 1000).toFixed(3);
  const bandwidthMhz = (rfConfig.bandwidthMHz || 2.0).toFixed(1);
  const sampleRate = rfConfig.sampleRateMSps || 10;
  const gainDb = (rfConfig.gainDb || 18.5).toFixed(1);
  const noiseFloor = (spectrum?.noiseFloorDbm || rfConfig.noiseFloorDbm || -72).toFixed(1);
  const rssi = (spectrum?.rssiDbm || rfConfig.rssiDbm || -41).toFixed(1);
  const freqOffset = (spectrum?.freqOffsetKhz || rfConfig.freqOffsetKhz || 0.8).toFixed(1);

  const metrics = [
    {
      label: 'Frequency',
      value: `${centerFreqGhz} GHz`,
      sub: `${rfConfig.centerFreqMHz || 1200} MHz Center`,
      icon: Hash,
      highlightColor: 'text-emerald-400'
    },
    {
      label: 'Bandwidth',
      value: `${bandwidthMhz} MHz`,
      sub: 'Filter Span',
      icon: Layers,
      highlightColor: 'text-cyan-400'
    },
    {
      label: 'Sampling Rate',
      value: `${sampleRate} MS/s`,
      sub: 'LimeSDR I/Q Rate',
      icon: Activity,
      highlightColor: 'text-slate-200'
    },
    {
      label: 'Gain',
      value: `${gainDb} dB`,
      sub: 'Converter LNA',
      icon: Sliders,
      highlightColor: 'text-amber-400'
    },
    {
      label: 'Noise Floor',
      value: `${noiseFloor} dBm`,
      sub: 'Base Noise Level',
      icon: Signal,
      highlightColor: 'text-slate-300'
    },
    {
      label: 'RSSI',
      value: `${rssi} dBm`,
      sub: 'Received Power',
      icon: Gauge,
      highlightColor: 'text-emerald-400'
    },
    {
      label: 'Frequency Offset',
      value: `+${freqOffset} kHz`,
      sub: 'Carrier Drift',
      icon: ShieldAlert,
      highlightColor: 'text-rose-400'
    }
  ];

  return (
    <div className="rf-card p-4">
      <div className="flex items-center space-x-2 mb-3">
        <Sliders className="w-4 h-4 text-emerald-400" />
        <h2 className="text-sm font-bold tracking-wide uppercase font-mono text-slate-100">
          Live RF Parameters & Telemetry
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {metrics.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <div key={idx} className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold">{item.label}</span>
                <IconComp className="w-3.5 h-3.5" />
              </div>
              <div className={`text-base font-bold font-mono my-1 ${item.highlightColor}`}>
                {item.value}
              </div>
              <div className="text-[10px] font-mono text-slate-500 truncate">
                {item.sub}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
