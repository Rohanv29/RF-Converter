const store = require('../services/store');

module.exports = (provider, socketNotifier) => ({
  getSystemStatus: (req, res) => {
    try {
      res.json({ success: true, data: provider.getSystemStatus() });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  getSensors: (req, res) => {
    try {
      res.json({ success: true, data: provider.getSensors() });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  getLogs: (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit) : 30;
      res.json({ success: true, data: store.getLogs(limit) });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  toggleMode: (req, res) => {
    try {
      const { mode } = req.body;
      if (mode === 'HARDWARE') {
        return res.status(400).json({
          success: false,
          error: 'Hardware Mode requires connected LimeSDR USB host hardware / GNU Radio daemon. Simulation Mode is currently ACTIVE.'
        });
      }
      res.json({ success: true, mode: 'SIMULATION', message: 'Simulation Mode ACTIVE' });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
});
