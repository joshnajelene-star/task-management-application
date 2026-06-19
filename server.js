const express = require('express');
const cors = require('cors');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);

// WebSocket for real-time updates
const wss = new WebSocket.Server({ server, path: '/ws' });
const clients = new Map(); // userId -> Set of ws clients

wss.on('connection', (ws, req) => {
  const jwt = require('jsonwebtoken');
  const JWT_SECRET = process.env.JWT_SECRET || 'taskflow_secret_key_2024';
  const url = new URL(req.url, 'http://localhost');
  const token = url.searchParams.get('token');

  let userId = null;
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    userId = decoded.id;
    if (!clients.has(userId)) clients.set(userId, new Set());
    clients.get(userId).add(ws);
  } catch (e) {
    ws.close(1008, 'Unauthorized');
    return;
  }

  ws.on('close', () => {
    if (userId && clients.has(userId)) {
      clients.get(userId).delete(ws);
    }
  });

  ws.send(JSON.stringify({ type: 'connected', message: 'Real-time updates active' }));
});

// Broadcast to user's connected clients
app.broadcast = (userId, data) => {
  if (clients.has(userId)) {
    const msg = JSON.stringify(data);
    clients.get(userId).forEach(ws => {
      if (ws.readyState === WebSocket.OPEN) ws.send(msg);
    });
  }
};

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Attach broadcast to requests
app.use((req, res, next) => {
  req.broadcast = app.broadcast;
  next();
});

// Routes
app.use('/api/auth', require('./auth_routes'));
app.use('/api/tasks', require('./tasks_routes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), version: '1.0.0' });
});

// Serve frontend in production
app.use(express.static(path.join(__dirname, '../frontend')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n🚀 TaskFlow Server running on port ${PORT}`);
  console.log(`📡 WebSocket server ready`);
  console.log(`🌐 API: http://localhost:${PORT}/api`);
  console.log(`\n🔑 Demo credentials: demo@taskflow.com / demo1234\n`);
});
