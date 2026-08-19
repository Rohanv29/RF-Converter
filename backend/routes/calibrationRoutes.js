const express = require('express');

module.exports = (provider, socketNotifier) => {
  const router = express.Router();
  const controller = require('../controllers/calibrationController')(provider, socketNotifier);

  router.get('/status', controller.getStatus);
  router.post('/start', controller.startCalibration);

  return router;
};
