import { useState, useEffect } from 'react';
import { socket } from '../services/socket';
import { api } from '../services/api';

export function useRfData() {
  const [connected, setConnected] = useState(socket.connected);
  const [spectrum, setSpectrum] = useState(null);
  const [rfConfig, setRfConfig] = useState({
    centerFreqMHz: 1200,
    bandwidthMHz: 2.0,
    sampleRateMSps: 10,
    gainDb: 18.5,
    noiseFloorDbm: -72,
    rssiDbm: -41,
    freqOffsetKhz: 0.8,
    toggles: {
      agc: true,
      adaptiveFiltering: true,
      iqCorrection: true,
      freqCorrection: true
    }
  });
  const [aiAnalysis, setAiAnalysis] = useState({
    detectedSignal: 'QPSK',
    confidenceScore: 94.7,
    interferenceLevel: 'LOW',
    signalQuality: 'GOOD',
    recommendedGainDb: 18.2,
    recommendedFilter: '2 MHz LPF',
    aiDecision: 'Maintain Current Parameters',
    isSimulatedModel: true
  });
  const [sensors, setSensors] = useState({
    temperatureC: 38.5,
    currentMa: 420,
    powerW: 5.8,
    rssiDbm: -41,
    signalQuality: 'GOOD'
  });
  const [systemStatus, setSystemStatus] = useState({
    sdr: { status: 'CONNECTED', detail: 'LimeSDR (Simulated)' },
    gnuRadio: { status: 'RUNNING', detail: 'DSP Flowgraph (Simulated)' },
    aiEngine: { status: 'ACTIVE', detail: 'Neural Net Signal Classifier (Demo Mode)' },
    backend: { status: 'ONLINE', detail: 'Express + Socket.IO' },
    calibration: { status: 'OPTIMAL', detail: 'Zero-bias matrix' },
    connection: { status: 'STABLE', detail: 'WebSocket Stream Active' }
  });
  const [calibrationStatus, setCalibrationStatus] = useState({
    status: 'IDLE',
    progress: 0,
    currentStep: 'Calibration Required: NO',
    metrics: {
      freqOffsetKhz: 0.8,
      iqImbalancePercent: 1.7,
      gainErrorDb: 0.9,
      temperatureC: 38.5,
      calibrationRequired: false
    }
  });
  const [logs, setLogs] = useState([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // Initial REST sync
    api.getLogs(30).then((res) => { if (res.success) setLogs(res.data); }).catch(() => {});
    api.getCalibrationStatus().then((res) => { if (res.success) setCalibrationStatus(res.data); }).catch(() => {});

    function onConnect() { setConnected(true); }
    function onDisconnect() { setConnected(false); }

    function onSpectrumUpdate(data) {
      if (!isPaused) setSpectrum(data);
    }
    function onRfMetrics(data) { setRfConfig((prev) => ({ ...prev, ...data })); }
    function onAiUpdate(data) { setAiAnalysis(data); }
    function onSensorUpdate(data) { setSensors(data); }
    function onSystemStatus(data) { setSystemStatus(data); }
    function onCalibrationUpdate(data) { setCalibrationStatus(data); }
    function onLogNew(logItem) {
      setLogs((prev) => [logItem, ...prev.slice(0, 49)]);
    }

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('spectrum:update', onSpectrumUpdate);
    socket.on('rf:metrics', onRfMetrics);
    socket.on('ai:update', onAiUpdate);
    socket.on('sensor:update', onSensorUpdate);
    socket.on('system:status', onSystemStatus);
    socket.on('calibration:update', onCalibrationUpdate);
    socket.on('log:new', onLogNew);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('spectrum:update', onSpectrumUpdate);
      socket.off('rf:metrics', onRfMetrics);
      socket.off('ai:update', onAiUpdate);
      socket.off('sensor:update', onSensorUpdate);
      socket.off('system:status', onSystemStatus);
      socket.off('calibration:update', onCalibrationUpdate);
      socket.off('log:new', onLogNew);
    };
  }, [isPaused]);

  return {
    connected,
    spectrum,
    rfConfig,
    aiAnalysis,
    sensors,
    systemStatus,
    calibrationStatus,
    logs,
    isPaused,
    setIsPaused
  };
}
