/**
 * Sensor Simulator
 * Generates realistic hardware telemetry metrics:
 * Temperature (°C), Current (mA), Power (W), RSSI (dBm).
 */
class SensorSimulator {
  constructor() {
    this.tempC = 38.5;
    this.currentMa = 420;
    this.powerW = 5.8;
    this.rssiDbm = -41.0;
    this.timeStep = 0;
  }

  generateSensors() {
    this.timeStep += 0.1;

    // Slight realistic drift
    const tempNoise = Math.sin(this.timeStep * 0.2) * 0.4 + (Math.random() * 0.2 - 0.1);
    const currentNoise = Math.cos(this.timeStep * 0.3) * 5 + (Math.random() * 4 - 2);
    
    this.tempC = Math.min(65.0, Math.max(25.0, 38.5 + tempNoise));
    this.currentMa = Math.min(800, Math.max(200, 420 + currentNoise));
    this.powerW = Number(((this.currentMa * 13.8) / 1000).toFixed(2));
    this.rssiDbm = Number((-41.0 + Math.sin(this.timeStep * 0.5) * 1.5 + (Math.random() * 1 - 0.5)).toFixed(1));

    let signalQuality = 'GOOD';
    if (this.rssiDbm < -65) signalQuality = 'POOR';
    else if (this.rssiDbm < -50) signalQuality = 'FAIR';

    return {
      timestamp: Date.now(),
      temperatureC: Number(this.tempC.toFixed(1)),
      currentMa: Math.round(this.currentMa),
      powerW: this.powerW,
      rssiDbm: this.rssiDbm,
      signalQuality: signalQuality
    };
  }
}

module.exports = SensorSimulator;
