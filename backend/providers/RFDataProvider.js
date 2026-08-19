/**
 * RFDataProvider Base Interface
 * Standard abstraction layer for RF signal & telemetry data providers.
 * Allows seamless switching between Simulation Mode, GNU Radio, and physical LimeSDR hardware.
 */
class RFDataProvider {
  constructor(name = 'BaseProvider') {
    this.name = name;
    this.connected = false;
    this.mode = 'SIMULATION'; // 'SIMULATION' | 'HARDWARE'
  }

  async connect() {
    throw new Error('Method connect() must be implemented');
  }

  async disconnect() {
    throw new Error('Method disconnect() must be implemented');
  }

  getSpectrum() {
    throw new Error('Method getSpectrum() must be implemented');
  }

  getConfig() {
    throw new Error('Method getConfig() must be implemented');
  }

  updateConfig(newConfig) {
    throw new Error('Method updateConfig() must be implemented');
  }

  getSensors() {
    throw new Error('Method getSensors() must be implemented');
  }

  getAiAnalysis() {
    throw new Error('Method getAiAnalysis() must be implemented');
  }

  getCalibrationStatus() {
    throw new Error('Method getCalibrationStatus() must be implemented');
  }

  startCalibration() {
    throw new Error('Method startCalibration() must be implemented');
  }

  getSystemStatus() {
    throw new Error('Method getSystemStatus() must be implemented');
  }
}

module.exports = RFDataProvider;
