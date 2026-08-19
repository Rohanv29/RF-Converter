import React, { useState } from 'react';
import { useRfData } from './hooks/useRfData';
import { api } from './services/api';
import { Navbar } from './components/Navbar';
import { DemoModeBanner } from './components/DemoModeBanner';
import { StatusCard } from './components/StatusCard';
import { SpectrumAnalyzer } from './components/SpectrumAnalyzer';
import { RfParameters } from './components/RfParameters';
import { AiAnalysisPanel } from './components/AiAnalysisPanel';
import { AdaptiveControlPanel } from './components/AdaptiveControlPanel';
import { HealthMonitor } from './components/HealthMonitor';
import { CalibrationPanel } from './components/CalibrationPanel';
import { DecisionLog } from './components/DecisionLog';
import { EngineeringTargets } from './components/EngineeringTargets';

export default function App() {
  const [hardwareMode, setHardwareMode] = useState(false);
  const {
    connected,
    backendUrl,
    updateBackendUrl,
    spectrum,
    rfConfig,
    aiAnalysis,
    sensors,
    systemStatus,
    calibrationStatus,
    logs,
    isPaused,
    setIsPaused
  } = useRfData();

  const handleToggleMode = (mode) => {
    if (mode === 'HARDWARE') {
      api.toggleMode('HARDWARE').catch((err) => {
        alert(err.message || 'Hardware Mode requires physical LimeSDR USB host device. Simulation Mode is ACTIVE.');
      });
    } else {
      setHardwareMode(false);
    }
  };

  const handleStartCalibration = () => {
    api.startCalibration().catch((err) => {
      console.error('Calibration error:', err.message);
    });
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans">
      {/* Top Navbar Header */}
      <Navbar
        hardwareMode={hardwareMode}
        onToggleMode={handleToggleMode}
        connected={connected}
        backendUrl={backendUrl}
        onUpdateBackendUrl={updateBackendUrl}
      />

      {/* Demo Mode Sub-banner */}
      <DemoModeBanner />

      {/* Main Dashboard Container */}
      <main className="flex-1 p-4 lg:p-6 space-y-4 max-w-[1600px] w-full mx-auto">
        
        {/* System Status Indicators Row */}
        <StatusCard systemStatus={systemStatus} />

        {/* Live Spectrum Analyzer & Adaptive Control Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Main RF Spectrum Analyzer & Live Parameters (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            <SpectrumAnalyzer
              spectrum={spectrum}
              isPaused={isPaused}
              setIsPaused={setIsPaused}
              rfConfig={rfConfig}
            />
            <RfParameters rfConfig={rfConfig} spectrum={spectrum} />
          </div>

          {/* AI Signal Analysis & Control Panel (4 Cols) */}
          <div className="lg:col-span-4 space-y-4 flex flex-col">
            <AiAnalysisPanel aiAnalysis={aiAnalysis} />
            <AdaptiveControlPanel
              rfConfig={rfConfig}
              onStartCalibration={handleStartCalibration}
              isCalibrating={calibrationStatus.status === 'IN_PROGRESS'}
            />
          </div>

        </div>

        {/* Telemetry, Calibration & Decision Log Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Health & Telemetry Monitor (12 Cols) */}
          <div className="lg:col-span-12">
            <HealthMonitor sensors={sensors} />
          </div>

          {/* Calibration Panel (5 Cols) */}
          <div className="lg:col-span-5">
            <CalibrationPanel
              calibrationStatus={calibrationStatus}
              onStartCalibration={handleStartCalibration}
            />
          </div>

          {/* AI Decision & Activity Log (7 Cols) */}
          <div className="lg:col-span-7">
            <DecisionLog logs={logs} />
          </div>

        </div>

        {/* Engineering Target Specs */}
        <EngineeringTargets />

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-3 px-6 text-center text-xs text-slate-400 font-medium">
        AI-Assisted Adaptive RF Up/Down Converter Platform • GNU Radio & LimeSDR Integration Blueprint • Node.js + Socket.IO + React
      </footer>
    </div>
  );
}
