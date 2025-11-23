// backend/src/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const db = require('./config/db');

// load models & associations (ensure ./models/index.js requires all models)
require('./models');

const app = express();

// ----- Middleware
// Allow all origins for local development. In production, restrict this to your frontend origin.
app.use(cors()); // or use: app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// Log HTTP requests (dev)
app.use(morgan('dev'));

// Parse JSON bodies
app.use(express.json());

// ----- Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/employees', require('./routes/employees'));
app.use('/api/teams', require('./routes/teams'));
app.use('/api/logs', require('./routes/logs'));

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

// error handler (must be after routes)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;

let server;

async function start() {
  try {
    await db.authenticate();
    console.log('Database connected');

    // WARNING: use sync({ alter: true }) only for development
    await db.sync({ alter: true });
    console.log('DB Synced');

    // bind to 0.0.0.0 so localhost/127.0.0.1/other interfaces can reach it
    server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error('DB Error:', error);
    process.exit(1);
  }
}

// graceful shutdown helper
async function shutdown(signal) {
  console.log(`Received ${signal}. Shutting down...`);
  try {
    if (server) {
      server.close(() => console.log('HTTP server closed'));
    }
    await db.close();
    console.log('DB connection closed');
  } catch (err) {
    console.error('Error during shutdown', err);
  } finally {
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// fail-fast handlers for unexpected errors
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
  // optionally shutdown here: shutdown('unhandledRejection');
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  // it's safer to exit after uncaughtException
  process.exit(1);
});

start();
