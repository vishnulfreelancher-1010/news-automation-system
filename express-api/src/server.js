/**
 * server.js
 * Entry point for the AI News Resource API.
 *
 * Responsibilities:
 *  - Bootstraps the Express application
 *  - Wires up global middleware (JSON body parsing, logging)
 *  - Mounts the /api/resources router
 *  - Starts the HTTP listener on PORT 3000
 */

const express = require('express');
const resourcesRouter = require('./routes/resources');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Global Middleware -----------------------------------------------
app.use(express.json()); // Parse incoming JSON bodies (from n8n HTTP Request node)

// Simple request logger — useful when debugging n8n webhook calls
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
});

// ---- Health check (handy for uptime checks / Docker) ------------------
app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is healthy' });
});

// ---- Routes -------------------------------------------------------------
app.use('/api/resources', resourcesRouter);

// ---- 404 handler --------------------------------------------------------
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ---- Centralized error handler ------------------------------------------
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err.message);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log('┌─────────────────────────────────────────────┐');
  console.log(`│  🚀 AI News Resource API running             │`);
  console.log(`│  ➜  http://localhost:${PORT}                    │`);
  console.log('└─────────────────────────────────────────────┘');
});

module.exports = app;
