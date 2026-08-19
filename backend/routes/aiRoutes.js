const express = require('express');

module.exports = (provider, socketNotifier) => {
  const router = express.Router();
  const controller = require('../controllers/aiController')(provider, socketNotifier);

  router.get('/status', controller.getStatus);
  router.post('/analyze', controller.analyze);

  return router;
};
