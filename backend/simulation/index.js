const RFSpectrumSimulator = require('./rfSpectrumSimulator');
const SensorSimulator = require('./sensorSimulator');
const AISimulator = require('./aiSimulator');
const CalibrationSimulator = require('./calibrationSimulator');

/**
 * Unified Simulation Engine Manager
 */
class SimulationEngine {
  constructor() {
    this.rfSimulator = new RFSpectrumSimulator();
    this.sensorSimulator = new SensorSimulator();
    this.aiSimulator = new AISimulator();
    this.calibrationSimulator = new CalibrationSimulator();
  }

  getSpectrum() {
    return this.rfSimulator.generateSpectrum();
  }

  getSensors() {
    return this.sensorSimulator.generateSensors();
  }

  getAiAnalysis(spectrumData) {
    const data = spectrumData || this.rfSimulator.generateSpectrum();
    return this.aiSimulator.analyzeSignal(data);
  }

  getCalibrationStatus() {
    return this.calibrationSimulator.getCalibrationStatus();
  }

  startCalibration(onProgress) {
    return this.calibrationSimulator.runCalibration(onProgress);
  }

  updateConfig(config) {
    this.rfSimulator.updateConfig(config);
    return {
      centerFreqMHz: this.rfSimulator.centerFreqMHz,
      bandwidthMHz: this.rfSimulator.bandwidthMHz,
      sampleRateMSps: this.rfSimulator.sampleRateMSps,
      gainDb: this.rfSimulator.gainDb,
      noiseFloorDbm: this.rfSimulator.noiseFloorDbm,
      freqOffsetKhz: this.rfSimulator.freqOffsetKhz
    };
  }

  getConfig() {
    return {
      centerFreqMHz: this.rfSimulator.centerFreqMHz,
      bandwidthMHz: this.rfSimulator.bandwidthMHz,
      sampleRateMSps: this.rfSimulator.sampleRateMSps,
      gainDb: this.rfSimulator.gainDb,
      noiseFloorDbm: this.rfSimulator.noiseFloorDbm,
      freqOffsetKhz: this.rfSimulator.freqOffsetKhz
    };
  }
}

module.exports = SimulationEngine;
