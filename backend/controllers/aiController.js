const store = require('../services/store');

module.exports = (provider, socketNotifier) => ({
  getStatus: (req, res) => {
    try {
      const spectrum = provider.getSpectrum();
      const aiData = provider.getAiAnalysis(spectrum);
      res.json({ success: true, data: aiData });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  analyze: (req, res) => {
    try {
      const spectrum = req.body.spectrum || provider.getSpectrum();
      const result = provider.getAiAnalysis(spectrum);
      const log = store.addLog(`AI Signal Analysis executed: ${result.detectedSignal} (${result.confidenceScore}%) - ${result.aiDecision}`);
      if (socketNotifier) socketNotifier.broadcastLog(log);
      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
});
