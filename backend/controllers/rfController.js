const store = require('../services/store');

module.exports = (provider, socketNotifier) => ({
  getSpectrum: (req, res) => {
    try {
      const spectrum = provider.getSpectrum();
      res.json({ success: true, data: spectrum });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  getConfig: (req, res) => {
    try {
      const config = provider.getConfig();
      res.json({ success: true, data: config });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  updateConfig: (req, res) => {
    try {
      const updated = provider.updateConfig(req.body);
      const log = store.addLog(`RF Configuration updated: ${JSON.stringify(req.body)}`);
      if (socketNotifier) socketNotifier.broadcastLog(log);
      res.json({ success: true, data: updated });
    } catch (err) {
      res.status(400).json({ success: false, error: err.message });
    }
  }
});
