import React from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';

export function CalibrationPanel({ calibrationStatus, onStartCalibration }) {
  const isCalibrating = calibrationStatus.status === 'IN_PROGRESS';
  const progress = calibrationStatus.progress || 0;
  const currentStep = calibrationStatus.currentStep || 'Calibration Required: NO';
  const metrics = calibrationStatus.metrics || {
    freqOffsetKhz: 0.8,
    iqImbalancePercent: 1.7,
    gainErrorDb: 0.9,
    temperatureC: 38.5,
    calibrationRequired: false
  };

  return (
    <div className="rf-card p-4 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="text-sm font-bold tracking-wide uppercase text-slate-100">
              Converter Calibration System
            </h2>
          </div>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            AUTO-ZERO MATRIX
          </span>
        </div>

        {/* Calibration Parameters Table */}
        <div className="bg-slate-900/80 rounded-lg border border-slate-800 p-3 text-xs mb-4">
          <div className="grid grid-cols-2 gap-y-2 gap-x-4">
            
            <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
              <span className="text-slate-400 font-medium">Frequency Offset:</span>
              <span className="text-emerald-400 font-semibold">+{metrics.freqOffsetKhz} kHz</span>
            </div>

            <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
              <span className="text-slate-400 font-medium">I/Q Imbalance:</span>
              <span className="text-cyan-400 font-semibold">{metrics.iqImbalancePercent} %</span>
            </div>

            <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
              <span className="text-slate-400 font-medium">Gain Error:</span>
              <span className="text-amber-400 font-semibold">{metrics.gainErrorDb} dB</span>
            </div>

            <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
              <span className="text-slate-400 font-medium">Temperature:</span>
              <span className="text-slate-200 font-semibold">{metrics.temperatureC} °C</span>
            </div>

          </div>

          {/* Status Indicator */}
          <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 text-[11px] font-medium">CALIBRATION STATUS:</span>
            <div className="flex items-center space-x-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-semibold text-xs">
                CALIBRATION REQUIRED: {metrics.calibrationRequired ? 'YES' : 'NO'}
              </span>
            </div>
          </div>
        </div>

        {/* Active Progress Bar if Calibrating */}
        {isCalibrating && (
          <div className="space-y-1.5 text-xs mb-4 bg-slate-950 p-3 rounded border border-emerald-500/30">
            <div className="flex justify-between text-[11px] text-slate-300">
              <span className="truncate">{currentStep}</span>
              <span className="font-bold text-emerald-400">{progress}%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-300 shadow-sm shadow-emerald-500/50"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Trigger Button */}
      <button
        onClick={onStartCalibration}
        disabled={isCalibrating}
        className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-emerald-400 border border-emerald-500/40 rounded text-xs font-semibold flex items-center justify-center space-x-2 transition-all"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${isCalibrating ? 'animate-spin' : ''}`} />
        <span>RUN AUTO CALIBRATION</span>
      </button>
    </div>
  );
}
