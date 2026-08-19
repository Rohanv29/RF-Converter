const express = require('express');

module.exports = (provider, socketNotifier) => {
  const router = express.Router();
  const controller = require('../controllers/systemController')(provider, socketNotifier);

  router.get('/status', controller.getSystemStatus);
  router.get('/sensors', controller.getSensors);
  router.get('/logs', controller.getLogs);
  router.post('/mode/toggle', controller.toggleMode);

  return router;
};
