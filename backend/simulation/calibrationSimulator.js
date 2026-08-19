/**
 * Calibration Simulator
 * Executes automated 5-step RF calibration sequence:
 * 1. Frequency Offset Estimation
 * 2. I/Q Imbalance Correction
 * 3. Gain Alignment
 * 4. Thermal Settling Verification
 * 5. Final Parameter Locking
 */
class CalibrationSimulator {
  constructor() {
    this.status = 'IDLE'; // 'IDLE' | 'IN_PROGRESS' | 'COMPLETE'
    this.progress = 0;
    this.currentStep = 'Calibration Required: No';
    this.calibrationData = {
      freqOffsetKhz: 0.8,
      iqImbalancePercent: 1.7,
      gainErrorDb: 0.9,
      temperatureC: 38.5,
      calibrationRequired: false,
      lastCalibrated: new Date().toISOString()
    };
  }

  getCalibrationStatus() {
    return {
      status: this.status,
      progress: this.progress,
      currentStep: this.currentStep,
      metrics: this.calibrationData
    };
  }

  async runCalibration(onProgress) {
    if (this.status === 'IN_PROGRESS') {
      return this.getCalibrationStatus();
    }

    this.status = 'IN_PROGRESS';
    this.progress = 0;

    const steps = [
      { pct: 15, name: 'Measuring Frequency Offset...', offset: 0.6 },
      { pct: 40, name: 'Calculating I/Q Phase & Amplitude Imbalance...', iq: 1.2 },
      { pct: 65, name: 'Aligning Converter Gain Curve...', gainErr: 0.4 },
      { pct: 85, name: 'Verifying Thermal Settling Response...', temp: 38.2 },
      { pct: 100, name: 'Applying Calibration Matrices...', offset: 0.05, iq: 0.2, gainErr: 0.1 }
    ];

    for (const step of steps) {
      this.progress = step.pct;
      this.currentStep = step.name;

      if (step.offset !== undefined) this.calibrationData.freqOffsetKhz = step.offset;
      if (step.iq !== undefined) this.calibrationData.iqImbalancePercent = step.iq;
      if (step.gainErr !== undefined) this.calibrationData.gainErrorDb = step.gainErr;
      if (step.temp !== undefined) this.calibrationData.temperatureC = step.temp;

      if (onProgress) {
        onProgress(this.getCalibrationStatus());
      }

      await new Promise((resolve) => setTimeout(resolve, 800));
    }

    this.status = 'COMPLETE';
    this.currentStep = 'CALIBRATION COMPLETE';
    this.calibrationData.calibrationRequired = false;
    this.calibrationData.lastCalibrated = new Date().toISOString();

    const finalResult = this.getCalibrationStatus();
    if (onProgress) onProgress(finalResult);
    return finalResult;
  }
}

module.exports = CalibrationSimulator;
