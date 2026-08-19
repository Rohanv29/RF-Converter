const express = require('express');

module.exports = (provider, socketNotifier) => {
  const router = express.Router();
  const controller = require('../controllers/rfController')(provider, socketNotifier);

  router.get('/spectrum', controller.getSpectrum);
  router.get('/config', controller.getConfig);
  router.post('/config', controller.updateConfig);

  return router;
};
