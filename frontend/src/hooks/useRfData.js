import { useState, useEffect, useCallback, useRef } from 'react';
import { socket, reconnectSocket } from '../services/socket';
import { api } from '../services/api';
import { getBackendUrl, setBackendUrl as saveBackendUrl } from '../services/config';

export function useRfData() {
  const [connected, setConnected] = useState(socket.connected);
  const [backendUrl, setBackendUrlState] = useState(getBackendUrl());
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
    connection: { status: 'CONNECTING', detail: 'Initializing backend sync...' }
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

  const isPausedRef = useRef(isPaused);
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Function to fetch all data via REST API
  const refreshAllData = useCallback(async () => {
    try {
      const [specRes, configRes, sensorsRes, aiRes, sysRes, calRes, logsRes] = await Promise.allSettled([
        api.getSpectrum(),
        api.getConfig(),
        api.getSensors(),
        api.getAiStatus(),
        api.getSystemStatus(),
        api.getCalibrationStatus(),
        api.getLogs(30)
      ]);

      if (specRes.status === 'fulfilled' && specRes.value?.success && specRes.value?.data) {
        if (!isPausedRef.current) setSpectrum(specRes.value.data);
      }
      if (configRes.status === 'fulfilled' && configRes.value?.success && configRes.value?.data) {
        setRfConfig((prev) => ({ ...prev, ...configRes.value.data }));
      }
      if (sensorsRes.status === 'fulfilled' && sensorsRes.value?.success && sensorsRes.value?.data) {
        setSensors(sensorsRes.value.data);
      }
      if (aiRes.status === 'fulfilled' && aiRes.value?.success && aiRes.value?.data) {
        setAiAnalysis(aiRes.value.data);
      }
      if (sysRes.status === 'fulfilled' && sysRes.value?.success && sysRes.value?.data) {
        setSystemStatus((prev) => ({ ...prev, ...sysRes.value.data }));
      }
      if (calRes.status === 'fulfilled' && calRes.value?.success && calRes.value?.data) {
        setCalibrationStatus(calRes.value.data);
      }
      if (logsRes.status === 'fulfilled' && logsRes.value?.success && logsRes.value?.data) {
        setLogs(logsRes.value.data);
      }

      // Update connection status details
      setSystemStatus((prev) => ({
        ...prev,
        connection: socket.connected
          ? { status: 'STABLE', detail: 'WebSocket stream active' }
          : { status: 'POLLING', detail: 'REST Fallback Active (Connecting Socket...)' }
      }));
    } catch (err) {
      console.warn('REST refresh warning:', err.message);
    }
  }, []);

  // Update backend URL dynamically
  const updateBackendUrl = useCallback((newUrl) => {
    saveBackendUrl(newUrl);
    const updated = getBackendUrl();
    setBackendUrlState(updated);
    reconnectSocket(updated);
    refreshAllData();
  }, [refreshAllData]);

  useEffect(() => {
    // Initial fetch on mount
    refreshAllData();

    function onConnect() {
      setConnected(true);
      setSystemStatus((prev) => ({
        ...prev,
        connection: { status: 'STABLE', detail: 'WebSocket stream active' },
        backend: { status: 'ONLINE', detail: 'Express + Socket.IO' }
      }));
    }

    function onDisconnect() {
      setConnected(false);
      setSystemStatus((prev) => ({
        ...prev,
        connection: { status: 'POLLING', detail: 'REST Fallback Active (Reconnecting...)' }
      }));
    }

    function onSpectrumUpdate(data) {
      if (!isPausedRef.current) setSpectrum(data);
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

    // Fallback polling interval every 2.5 seconds if socket is disconnected
    const interval = setInterval(() => {
      if (!socket.connected) {
        refreshAllData();
      }
    }, 2500);

    return () => {
      clearInterval(interval);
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
  }, [refreshAllData]);

  return {
    connected,
    backendUrl,
    updateBackendUrl,
    refreshAllData,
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
