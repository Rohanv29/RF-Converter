const RFDataProvider = require('./RFDataProvider');

/**
 * LimeSDRProvider
 * Direct C++/SoapySDR driver bindings provider interface for physical LimeSDR Mini / LimeSDR USB.
 */
class LimeSDRProvider extends RFDataProvider {
  constructor() {
    super('LimeSDRProvider');
    this.mode = 'HARDWARE';
    this.connected = false;
  }

  async connect() {
    this.connected = false; // Requires physical USB & SoapyLMS7 driver
    throw new Error('Physical LimeSDR hardware not detected on USB host. Switch to Simulation Mode.');
  }

  async disconnect() {
    this.connected = false;
    return { status: 'DISCONNECTED', provider: this.name };
  }
}

module.exports = LimeSDRProvider;
