import React, { useState } from 'react';
import { Settings2, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

export function AdaptiveControlPanel({ rfConfig, onStartCalibration, isCalibrating }) {
  const [gain, setGain] = useState(rfConfig.gainDb || 18.5);
  const [freq, setFreq] = useState(rfConfig.centerFreqMHz || 1200);
  const [filterBw, setFilterBw] = useState(rfConfig.bandwidthMHz || 2);
  const [toggles, setToggles] = useState(rfConfig.toggles || {
    agc: true,
    adaptiveFiltering: true,
    iqCorrection: true,
    freqCorrection: true
  });

  const handleGainChange = (e) => {
    const val = parseFloat(e.target.value);
    setGain(val);
    api.setGain(val).catch(() => {});
  };

  const handleFreqSubmit = (e) => {
    e.preventDefault();
    api.setFrequency(freq).catch(() => {});
  };

  const handleFilterChange = (e) => {
    const val = parseFloat(e.target.value);
    setFilterBw(val);
    api.setFilter(val).catch(() => {});
  };

  const handleToggle = (key) => {
    const nextToggles = { ...toggles, [key]: !toggles[key] };
    setToggles(nextToggles);
    api.setToggles(nextToggles).catch(() => {});
  };

  return (
    <div className="rf-card p-4 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center space-x-2 mb-4">
          <Settings2 className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-bold tracking-wide uppercase text-slate-100">
            Adaptive Hardware Controls
          </h2>
        </div>

        <div className="space-y-4 text-xs font-normal">
          
          {/* Gain Slider */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-slate-300 font-semibold">Converter Gain</label>
              <span className="text-amber-400 font-bold text-sm">{gain} dB</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              step="0.5"
              value={gain}
              onChange={handleGainChange}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-medium">
              <span>0 dB</span>
              <span>20 dB</span>
              <span>40 dB</span>
            </div>
          </div>

          {/* Center Frequency Input */}
          <form onSubmit={handleFreqSubmit} className="space-y-1">
            <label className="text-slate-300 font-semibold block">Center Frequency (MHz)</label>
            <div className="flex space-x-2">
              <input
                type="number"
                min="100"
                max="6000"
                value={freq}
                onChange={(e) => setFreq(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-emerald-400 font-semibold text-xs focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded font-semibold transition-all"
              >
                APPLY
              </button>
            </div>
          </form>

          {/* Filter Bandwidth Dropdown */}
          <div className="space-y-1">
            <label className="text-slate-300 font-semibold block">Filter Bandwidth</label>
            <select
              value={filterBw}
              onChange={handleFilterChange}
              className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-cyan-400 font-semibold text-xs focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value={0.5}>500 kHz Narrow</option>
              <option value={1.0}>1 MHz Standard</option>
              <option value={2.0}>2 MHz Optimal (Default)</option>
              <option value={5.0}>5 MHz Wideband</option>
            </select>
          </div>

          {/* DSP Toggles */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
            
            <button
              type="button"
              onClick={() => handleToggle('agc')}
              className={`p-2 rounded border flex items-center justify-between transition-all ${
                toggles.agc
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-white-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <span className="font-medium">AGC Loop</span>
              <span className="font-bold text-[11px]">{toggles.agc ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleToggle('adaptiveFiltering')}
              className={`p-2 rounded border flex items-center justify-between transition-all ${
                toggles.adaptiveFiltering
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-white-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <span className="font-medium">Adaptive Filter</span>
              <span className="font-bold text-[11px]">{toggles.adaptiveFiltering ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleToggle('iqCorrection')}
              className={`p-2 rounded border flex items-center justify-between transition-all ${
                toggles.iqCorrection
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-white-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <span className="font-medium">I/Q Correction</span>
              <span className="font-bold text-[11px]">{toggles.iqCorrection ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleToggle('freqCorrection')}
              className={`p-2 rounded border flex items-center justify-between transition-all ${
                toggles.freqCorrection
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-white-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <span className="font-medium">Freq Offset Sync</span>
              <span className="font-bold text-[11px]">{toggles.freqCorrection ? 'ON' : 'OFF'}</span>
            </button>

          </div>

        </div>
      </div>

      {/* Start Calibration Button */}
      <div className="mt-4 pt-3 border-t border-slate-800">
        <button
          onClick={onStartCalibration}
          disabled={isCalibrating}
          className="w-full py-2.5 px-4 bg-cyan-400 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold rounded-lg text-xs flex items-center justify-center space-x-2 transition-all shadow-md shadow-emerald-500/20"
        >
          <RefreshCw className={`w-4 h-4 ${isCalibrating ? 'animate-spin' : ''}`} />
          <span>{isCalibrating ? 'CALIBRATING SYSTEM...' : 'START AUTO CALIBRATION'}</span>
        </button>
      </div>
    </div>
  );
}
