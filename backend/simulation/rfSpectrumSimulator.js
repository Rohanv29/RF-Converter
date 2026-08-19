/**
 * RF Spectrum Simulator
 * Synthesizes dynamic Power Spectral Density (PSD) data over frequency bins.
 * Includes noise floor modeling, main signal modulation peaks, interference spikes, and frequency drift.
 */
class RFSpectrumSimulator {
  constructor() {
    this.centerFreqMHz = 1200; // Initial 1.2 GHz
    this.bandwidthMHz = 2.0;   // 2 MHz
    this.sampleRateMSps = 10;  // 10 MS/s
    this.gainDb = 18.5;        // 18.5 dB
    this.noiseFloorDbm = -72;  // -72 dBm base
    this.freqOffsetKhz = 0.8;  // +0.8 kHz offset
    this.numBins = 128;
    this.interferenceActive = false;
    this.interferenceFreqOffset = 0.55; // MHz relative to center
    this.phaseStep = 0;
  }

  updateConfig(config) {
    if (config.centerFreqMHz !== undefined) this.centerFreqMHz = Number(config.centerFreqMHz);
    if (config.bandwidthMHz !== undefined) this.bandwidthMHz = Number(config.bandwidthMHz);
    if (config.gainDb !== undefined) this.gainDb = Number(config.gainDb);
    if (config.sampleRateMSps !== undefined) this.sampleRateMSps = Number(config.sampleRateMSps);
    if (config.noiseFloorDbm !== undefined) this.noiseFloorDbm = Number(config.noiseFloorDbm);
    if (config.freqOffsetKhz !== undefined) this.freqOffsetKhz = Number(config.freqOffsetKhz);
    if (config.interferenceActive !== undefined) this.interferenceActive = Boolean(config.interferenceActive);
  }

  generateSpectrum() {
    this.phaseStep += 0.15;
    const spanMHz = 10; // Total display span in MHz (10 MS/s)
    const startFreq = this.centerFreqMHz - spanMHz / 2;
    const binSize = spanMHz / this.numBins;

    const dataPoints = [];
    const mainSignalPowerDbm = -35 + (this.gainDb - 18.5) * 0.8 + Math.sin(this.phaseStep * 0.7) * 1.2;
    const noiseFloor = this.noiseFloorDbm - (this.gainDb * 0.15) + (Math.random() * 2 - 1);

    // Random toggle for interference event simulation
    if (Math.random() < 0.05) {
      this.interferenceActive = Math.random() > 0.4;
    }

    for (let i = 0; i < this.numBins; i++) {
      const binFreq = startFreq + i * binSize;
      const distFromCenter = Math.abs(binFreq - (this.centerFreqMHz + this.freqOffsetKhz / 1000));
      
      // Base noise
      let power = noiseFloor + (Math.random() * 2.5 - 1.25);

      // Main signal peak (Gaussian shape over bandwidth)
      const halfBw = this.bandwidthMHz / 2;
      if (distFromCenter <= halfBw * 1.5) {
        const shapeFactor = Math.exp(-Math.pow(distFromCenter / (halfBw * 0.6), 2));
        const signalContrib = (mainSignalPowerDbm - noiseFloor) * shapeFactor;
        
        // Add QPSK signal ripple in main lobe
        const ripple = Math.cos((binFreq - this.centerFreqMHz) * 15 + this.phaseStep) * 1.5;
        power = Math.max(power, noiseFloor + signalContrib + ripple);
      }

      // Simulated Interference peak if active
      if (this.interferenceActive) {
        const distFromInterference = Math.abs(binFreq - (this.centerFreqMHz + this.interferenceFreqOffset));
        if (distFromInterference < 0.3) {
          const interfShape = Math.exp(-Math.pow(distFromInterference / 0.15, 2));
          const interfPower = -42 + interfShape * 28 + (Math.random() * 2 - 1);
          power = Math.max(power, interfPower);
        }
      }

      dataPoints.push({
        freqMHz: Number(binFreq.toFixed(3)),
        powerDbm: Number(power.toFixed(2))
      });
    }

    const calculatedRssi = mainSignalPowerDbm + (Math.random() * 1.5 - 0.75);

    return {
      timestamp: Date.now(),
      centerFreqMHz: this.centerFreqMHz,
      bandwidthMHz: this.bandwidthMHz,
      sampleRateMSps: this.sampleRateMSps,
      gainDb: this.gainDb,
      noiseFloorDbm: Number(noiseFloor.toFixed(1)),
      rssiDbm: Number(calculatedRssi.toFixed(1)),
      freqOffsetKhz: this.freqOffsetKhz,
      interferenceDetected: this.interferenceActive,
      bins: dataPoints
    };
  }
}

module.exports = RFSpectrumSimulator;
