const RFDataProvider = require('./RFDataProvider');
const SimulationEngine = require('../simulation');

/**
 * SimulationRFProvider
 * Primary default provider supplying synthesized I/Q & DSP telemetry.
 */
class SimulationRFProvider extends RFDataProvider {
  constructor() {
    super('SimulationRFProvider');
    this.mode = 'SIMULATION';
    this.connected = true;
    this.engine = new SimulationEngine();
    this.toggles = {
      agc: true,
      adaptiveFiltering: true,
      iqCorrection: true,
      freqCorrection: true
    };
  }

  async connect() {
    this.connected = true;
    return { status: 'CONNECTED', provider: this.name };
  }

  async disconnect() {
    this.connected = false;
    return { status: 'DISCONNECTED', provider: this.name };
  }

  getSpectrum() {
    return this.engine.getSpectrum();
  }

  getConfig() {
    return {
      ...this.engine.getConfig(),
      toggles: this.toggles
    };
  }

  updateConfig(newConfig) {
    if (newConfig.toggles) {
      this.toggles = { ...this.toggles, ...newConfig.toggles };
    }
    const updatedRf = this.engine.updateConfig(newConfig);
    return {
      ...updatedRf,
      toggles: this.toggles
    };
  }

  getSensors() {
    return this.engine.getSensors();
  }

  getAiAnalysis(spectrumData) {
    return this.engine.getAiAnalysis(spectrumData);
  }

  getCalibrationStatus() {
    return this.engine.getCalibrationStatus();
  }

  startCalibration(onProgress) {
    return this.engine.startCalibration(onProgress);
  }

  getSystemStatus() {
    return {
      sdr: { status: 'CONNECTED', detail: 'LimeSDR (Simulated)' },
      gnuRadio: { status: 'RUNNING', detail: 'DSP Flowgraph (Simulated)' },
      aiEngine: { status: 'ACTIVE', detail: 'Neural Net Signal Classifier (Demo Mode)' },
      backend: { status: 'ONLINE', detail: 'Express + Socket.IO' },
      calibration: { status: 'OPTIMAL', detail: 'Zero-bias matrix applied' },
      connection: { status: 'STABLE', detail: 'WebSocket 100ms stream active' },
      providerMode: this.mode
    };
  }
}

module.exports = SimulationRFProvider;
