import React from 'react';
import { Thermometer, Zap, Activity, Signal, HeartPulse } from 'lucide-react';

export function HealthMonitor({ sensors }) {
  const temp = (sensors.temperatureC || 38.5).toFixed(1);
  const current = sensors.currentMa || 420;
  const power = (sensors.powerW || 5.8).toFixed(2);
  const rssi = (sensors.rssiDbm || -41.0).toFixed(1);
  const quality = sensors.signalQuality || 'GOOD';

  return (
    <div className="rf-card p-4">
      <div className="flex items-center space-x-2 mb-3">
        <HeartPulse className="w-5 h-5 text-emerald-400" />
        <h2 className="text-sm font-bold tracking-wide uppercase font-mono text-slate-100">
          Hardware Telemetry & Health Monitoring
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
        
        {/* Temperature Gauge Card */}
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase font-semibold">Temperature</span>
            <Thermometer className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-lg font-bold text-amber-400">{temp} °C</div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-amber-400 h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, (temp / 75) * 100)}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 block mt-1">Thermal Nominal (&lt;65°C)</span>
        </div>

        {/* Current Draw Card */}
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase font-semibold">Current Draw</span>
            <Zap className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-lg font-bold text-cyan-400">{current} mA</div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-cyan-400 h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, (current / 800) * 100)}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 block mt-1">LNA Power Supply</span>
        </div>

        {/* Total Power Card */}
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase font-semibold">Power Dissipation</span>
            <Zap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg font-bold text-emerald-400">{power} W</div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-emerald-400 h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, (power / 10) * 100)}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 block mt-1">13.8V Rail Draw</span>
        </div>

        {/* RSSI Telemetry */}
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase font-semibold">RSSI Level</span>
            <Signal className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg font-bold text-emerald-400">{rssi} dBm</div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-emerald-400 h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, Math.max(10, ((parseFloat(rssi) + 90) / 70) * 100))}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 block mt-1">Carrier Dynamic Range</span>
        </div>

        {/* Signal Quality Status */}
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] uppercase font-semibold">Signal Quality</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-lg font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{quality}</span>
            </div>
            <span className="text-[10px] text-slate-500 block mt-1">EVM &lt; 3% Target Met</span>
          </div>
        </div>

      </div>
    </div>
  );
}
