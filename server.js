import dotenv from 'dotenv';
import connectDatabase from './config/database.js';
import app from './app.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  try {
    await connectDatabase();

    const server = app.listen(PORT, () => {
      console.log(`[Server] JAY INDUSTRIES API running on http://localhost:${PORT}/api/v1`);
    });

    const shutdown = (signal) => {
      console.log(`\n[Server] ${signal} received. Closing server gracefully...`);
      server.close(() => {
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('[Server] Failed to start:', error.message);
    process.exit(1);
  }
};

startServer();
