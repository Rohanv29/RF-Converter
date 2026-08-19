const express = require('express');

module.exports = (provider, socketNotifier) => {
  const router = express.Router();
  const controller = require('../controllers/controlController')(provider, socketNotifier);

  router.post('/gain', controller.setGain);
  router.post('/frequency', controller.setFrequency);
  router.post('/filter', controller.setFilter);
  router.post('/toggles', controller.setToggles);

  return router;
};
