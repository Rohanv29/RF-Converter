const store = require('../services/store');

module.exports = (provider, socketNotifier) => ({
  setGain: (req, res) => {
    try {
      const { gainDb } = req.body;
      if (gainDb === undefined || gainDb < 0 || gainDb > 40) {
        return res.status(400).json({ success: false, error: 'Gain must be between 0 and 40 dB' });
      }
      const updated = provider.updateConfig({ gainDb: Number(gainDb) });
      const log = store.addLog(`Gain parameter adjusted to ${gainDb} dB`);
      if (socketNotifier) socketNotifier.broadcastLog(log);
      res.json({ success: true, data: updated });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  setFrequency: (req, res) => {
    try {
      const { centerFreqMHz } = req.body;
      if (!centerFreqMHz || centerFreqMHz < 100 || centerFreqMHz > 6000) {
        return res.status(400).json({ success: false, error: 'Frequency must be between 100 MHz and 6000 MHz' });
      }
      const updated = provider.updateConfig({ centerFreqMHz: Number(centerFreqMHz) });
      const log = store.addLog(`Center Frequency updated to ${centerFreqMHz} MHz`);
      if (socketNotifier) socketNotifier.broadcastLog(log);
      res.json({ success: true, data: updated });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  setFilter: (req, res) => {
    try {
      const { bandwidthMHz } = req.body;
      const validBw = [0.5, 1, 2, 5];
      if (!validBw.includes(Number(bandwidthMHz))) {
        return res.status(400).json({ success: false, error: 'Bandwidth must be 0.5, 1, 2, or 5 MHz' });
      }
      const updated = provider.updateConfig({ bandwidthMHz: Number(bandwidthMHz) });
      const log = store.addLog(`Filter bandwidth changed to ${bandwidthMHz} MHz`);
      if (socketNotifier) socketNotifier.broadcastLog(log);
      res.json({ success: true, data: updated });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  setToggles: (req, res) => {
    try {
      const { agc, adaptiveFiltering, iqCorrection, freqCorrection } = req.body;
      const updated = provider.updateConfig({
        toggles: { agc, adaptiveFiltering, iqCorrection, freqCorrection }
      });
      const log = store.addLog(`DSP adaptive toggles updated: ${JSON.stringify(req.body)}`);
      if (socketNotifier) socketNotifier.broadcastLog(log);
      res.json({ success: true, data: updated });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
});
