const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const SimulationRFProvider = require('./providers/SimulationRFProvider');
const initSocketHandler = require('./websocket/socketHandler');

const app = express();
const server = http.createServer(app);

// Configure CORS for Express and Socket.IO to support Vercel, Localhost, and custom domains
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
  }
});

app.use(cors({
  origin: (origin, callback) => callback(null, true),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

app.use(express.json());

// Initialize default simulation provider
const activeProvider = new SimulationRFProvider();
activeProvider.connect();

// Initialize Socket.IO Handler
const socketNotifier = initSocketHandler(io, activeProvider);

// API Route mounting
app.use('/api/rf', require('./routes/rfRoutes')(activeProvider, socketNotifier));
app.use('/api/control', require('./routes/controlRoutes')(activeProvider, socketNotifier));
app.use('/api/ai', require('./routes/aiRoutes')(activeProvider, socketNotifier));
app.use('/api/calibration', require('./routes/calibrationRoutes')(activeProvider, socketNotifier));
app.use('/api/system', require('./routes/systemRoutes')(activeProvider, socketNotifier));
app.use('/api/sensors', (req, res) => res.json({ success: true, data: activeProvider.getSensors() }));
app.use('/api/logs', (req, res) => res.json({ success: true, data: require('./services/store').getLogs(30) }));

// Healthcheck root
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'AI-Assisted Adaptive RF Up/Down Converter',
    provider: activeProvider.name,
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` RF Control Center Backend Server Running on Port ${PORT}`);
  console.log(` Active Provider Mode: ${activeProvider.mode} (${activeProvider.name})`);
  console.log(` WebSocket Stream: Socket.IO initialized`);
  console.log(`=======================================================`);
});
