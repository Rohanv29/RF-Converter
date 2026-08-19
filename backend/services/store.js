/**
 * Storage & Telemetry Memory Service
 * Provides circular event logs, measurement records, and MongoDB fallback.
 */
class TelemetryStore {
  constructor() {
    this.logs = [
      { id: 1, timestamp: new Date(Date.now() - 30000).toLocaleTimeString(), text: 'System initialized in Simulation Mode' },
      { id: 2, timestamp: new Date(Date.now() - 25000).toLocaleTimeString(), text: 'LimeSDR provider simulation engine running at 1.200 GHz' },
      { id: 3, timestamp: new Date(Date.now() - 20000).toLocaleTimeString(), text: 'GNU Radio flowgraph mock stream online' },
      { id: 4, timestamp: new Date(Date.now() - 15000).toLocaleTimeString(), text: 'AI signal classifier loaded (QPSK detected, 94.7% confidence)' },
      { id: 5, timestamp: new Date(Date.now() - 10000).toLocaleTimeString(), text: 'AGC loop nominal. Noise floor baseline: -72 dBm' }
    ];
    this.maxLogs = 100;
    this.nextLogId = 6;
  }

  addLog(text) {
    const timeStr = new Date().toLocaleTimeString();
    const logItem = {
      id: this.nextLogId++,
      timestamp: timeStr,
      text
    };
    this.logs.unshift(logItem);
    if (this.logs.length > this.maxLogs) {
      this.logs.pop();
    }
    return logItem;
  }

  getLogs(limit = 20) {
    return this.logs.slice(0, limit);
  }
}

const store = new TelemetryStore();
module.exports = store;
