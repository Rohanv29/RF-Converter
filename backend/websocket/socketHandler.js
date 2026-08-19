const store = require('../services/store');

/**
 * SocketHandler
 * Controls real-time WebSocket streaming of RF spectrum, telemetry, AI analysis, and logs.
 */
function initSocketHandler(io, provider) {
  let streamInterval = null;

  io.on('connection', (socket) => {
    console.log(`[Socket.IO] Client connected: ${socket.id}`);

    // Send immediate initial snapshots
    try {
      const spectrum = provider.getSpectrum();
      socket.emit('spectrum:update', spectrum);
      socket.emit('rf:metrics', provider.getConfig());
      socket.emit('ai:update', provider.getAiAnalysis(spectrum));
      socket.emit('sensor:update', provider.getSensors());
      socket.emit('system:status', provider.getSystemStatus());
      socket.emit('logs:list', store.getLogs(30));
    } catch (err) {
      console.error('[Socket.IO] Initial payload error:', err.message);
    }

    socket.on('disconnect', () => {
      console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
    });
  });

  // Start periodic 100ms broadcast loop
  if (!streamInterval) {
    streamInterval = setInterval(() => {
      try {
        if (provider.connected) {
          const spectrum = provider.getSpectrum();
          const metrics = provider.getConfig();
          const ai = provider.getAiAnalysis(spectrum);
          const sensors = provider.getSensors();
          const sysStatus = provider.getSystemStatus();

          io.emit('spectrum:update', spectrum);
          io.emit('rf:metrics', metrics);
          io.emit('ai:update', ai);
          io.emit('sensor:update', sensors);
          io.emit('system:status', sysStatus);
        }
      } catch (err) {
        console.error('[Socket.IO] Stream broadcast error:', err.message);
      }
    }, 120); // ~8 Hz updates
  }

  return {
    broadcastLog: (logItem) => {
      io.emit('log:new', logItem);
    },
    broadcastCalibration: (calibData) => {
      io.emit('calibration:update', calibData);
    }
  };
}

module.exports = initSocketHandler;
