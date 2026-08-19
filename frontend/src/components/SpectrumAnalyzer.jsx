import React, { useRef, useEffect } from 'react';
import { Play, Pause, RotateCw, Activity, AlertTriangle } from 'lucide-react';

export function SpectrumAnalyzer({ spectrum, isPaused, setIsPaused, rfConfig }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear background
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, width, height);

    // Draw Grid Lines
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.6)';
    ctx.lineWidth = 1;

    // Horizontal Power grid lines (-30 dBm to -90 dBm)
    const dbMin = -95;
    const dbMax = -20;
    const dbRange = dbMax - dbMin;

    for (let db = -30; db >= -90; db -= 15) {
      const y = height - ((db - dbMin) / dbRange) * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.font = '11px Inter, system-ui, sans-serif';
      ctx.fillText(`${db} dBm`, 8, y - 4);
    }

    // Vertical Frequency grid lines
    const numVertical = 8;
    for (let i = 0; i <= numVertical; i++) {
      const x = (i / numVertical) * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    if (!spectrum || !spectrum.bins || spectrum.bins.length === 0) {
      ctx.fillStyle = '#10b981';
      ctx.font = '500 13px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Synchronizing Spectrum Telemetry Stream...', width / 2, height / 2);
      ctx.textAlign = 'left';
      return;
    }

    const bins = spectrum.bins;

    // Draw Fill Area under PSD Curve
    ctx.beginPath();
    ctx.moveTo(0, height);

    bins.forEach((b, i) => {
      const x = (i / (bins.length - 1)) * width;
      const y = height - ((b.powerDbm - dbMin) / dbRange) * height;
      if (i === 0) ctx.lineTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.lineTo(width, height);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(16, 185, 129, 0.4)');
    gradient.addColorStop(0.7, 'rgba(6, 182, 212, 0.15)');
    gradient.addColorStop(1, 'rgba(9, 13, 22, 0)');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw Main PSD Stroke Line
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#10b981';

    bins.forEach((b, i) => {
      const x = (i / (bins.length - 1)) * width;
      const y = height - ((b.powerDbm - dbMin) / dbRange) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw Peak Indicator & Markers
    let maxBin = bins[0];
    bins.forEach((b) => {
      if (b.powerDbm > maxBin.powerDbm) maxBin = b;
    });

    if (maxBin) {
      const maxIdx = bins.indexOf(maxBin);
      const px = (maxIdx / (bins.length - 1)) * width;
      const py = height - ((maxBin.powerDbm - dbMin) / dbRange) * height;

      // Peak Circle
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, 2 * Math.PI);
      ctx.fill();

      // Label
      ctx.fillStyle = '#f87171';
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.fillText(`PEAK: ${maxBin.powerDbm} dBm @ ${maxBin.freqMHz} MHz`, px + 8, py - 6);
    }

    // Draw Interference Highlight Marker if active
    if (spectrum.interferenceDetected) {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
      const interfX = width * 0.72;
      ctx.fillRect(interfX - 25, 0, 50, height);

      ctx.strokeStyle = '#ef4444';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(interfX, 0);
      ctx.lineTo(interfX, height);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#ef4444';
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.fillText('⚡ INTERFERENCE DETECTED', interfX - 60, 25);
    }

  }, [spectrum]);

  const centerFreq = spectrum?.centerFreqMHz || rfConfig.centerFreqMHz || 1200;
  const startFreq = (centerFreq - 5).toFixed(1);
  const endFreq = (centerFreq + 5).toFixed(1);

  return (
    <div className="rf-card p-4 relative flex flex-col justify-between">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center space-x-2">
          <Activity className="w-5 h-5 text-emerald-400" />

          <h2 className="text-sm font-bold tracking-wide uppercase text-slate-100">
            Real-Time RF Spectrum Analyzer (10 MS/s)
          </h2>
          {spectrum?.interferenceDetected && (
            <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 font-medium ">
              <AlertTriangle className="w-3 h-3" /> INTERFERENCE ACTIVE
            </span>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-md border font-medium transition-all ${
              isPaused
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30'
                : 'bg-amber-500/20 border-amber-500/40 text-amber-300 hover:bg-amber-500/30'
            }`}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isPaused ? 'RESUME STREAM' : 'PAUSE'}</span>
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="p-1.5 rounded-md border border-slate-700 bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700"
            title="Refresh Display"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Spectrum Canvas Container */}
      <div className="relative w-full h-[320px] bg-[#090d16] rounded border border-slate-800 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={800}
          height={320}
          className="w-full h-full block"
        />

        {/* Dynamic Spectrum Legend Overlay */}
        <div className="absolute top-3 right-3 bg-slate-900/90 border border-slate-800 p-2.5 rounded-md text-xs space-y-1 text-slate-300 backdrop-blur-sm shadow-md">
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Center Freq:</span>
            <span className="text-emerald-400 font-semibold">{centerFreq} MHz</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Span:</span>
            <span className="text-cyan-400 font-semibold">10.0 MHz</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Noise Floor:</span>
            <span className="text-slate-200">{spectrum?.noiseFloorDbm || -72} dBm</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">RSSI:</span>
            <span className="text-emerald-300">{spectrum?.rssiDbm || -41} dBm</span>
          </div>
        </div>
      </div>

      {/* X-Axis Frequency Labels */}
      <div className="flex justify-between items-center text-xs text-slate-400 mt-2 px-1 font-medium">
        <span>{startFreq} MHz</span>
        <span className="text-cyan-400 font-semibold">{centerFreq} MHz (FC)</span>
        <span>{endFreq} MHz</span>
      </div>
    </div>
  );
}
