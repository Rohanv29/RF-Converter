const store = require('../services/store');

module.exports = (provider, socketNotifier) => ({
  getStatus: (req, res) => {
    try {
      const calibStatus = provider.getCalibrationStatus();
      res.json({ success: true, data: calibStatus });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  startCalibration: async (req, res) => {
    try {
      const log1 = store.addLog('Auto Calibration sequence initiated by operator');
      if (socketNotifier) socketNotifier.broadcastLog(log1);

      // Start async calibration runner
      provider.startCalibration((calibUpdate) => {
        if (socketNotifier) {
          socketNotifier.broadcastCalibration(calibUpdate);
          if (calibUpdate.status === 'COMPLETE') {
            const logDone = store.addLog('Auto Calibration sequence COMPLETE. Matrix offset reset.');
            socketNotifier.broadcastLog(logDone);
          }
        }
      });

      res.json({
        success: true,
        message: 'Auto calibration process launched',
        initialStatus: provider.getCalibrationStatus()
      });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
});
