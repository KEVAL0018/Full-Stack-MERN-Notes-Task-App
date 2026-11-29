const mongoose = require('mongoose');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

let mongodProcess = null;

const startLocalMongoServer = async () => {
  return new Promise((resolve) => {
    const candidatePaths = [
      'C:\\Program Files\\MongoDB\\Server\\8.3\\bin\\mongod.exe',
      'C:\\Program Files\\MongoDB\\Server\\8.0\\bin\\mongod.exe',
      'C:\\Program Files\\MongoDB\\Server\\7.0\\bin\\mongod.exe',
      'C:\\Program Files\\MongoDB\\Server\\6.0\\bin\\mongod.exe',
      'mongod',
    ];

    let mongodExe = candidatePaths.find((p) => {
      try {
        return fs.existsSync(p);
      } catch {
        return false;
      }
    }) || 'mongod';

    const dbPath = path.resolve(__dirname, '..', 'data', 'db');
    if (!fs.existsSync(dbPath)) {
      fs.mkdirSync(dbPath, { recursive: true });
    }

    console.log(`[Database] Attempting to start local mongod daemon from ${mongodExe}...`);
    try {
      mongodProcess = spawn(mongodExe, ['--dbpath', dbPath, '--port', '27017'], {
        detached: false,
        stdio: 'ignore',
      });

      mongodProcess.on('error', (err) => {
        console.warn(`[Database] Could not spawn local mongod: ${err.message}`);
        resolve(false);
      });

      // Give mongod a moment to initialize
      setTimeout(() => {
        resolve(true);
      }, 2500);
    } catch (err) {
      console.warn(`[Database] Failed to start mongod: ${err.message}`);
      resolve(false);
    }
  });
};

const connectDB = async () => {
  let mongoUri = process.env.MONGO_URI;
  if (!mongoUri || (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://'))) {
    mongoUri = 'mongodb://127.0.0.1:27017/noteflow';
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    // If connecting to local mongo failed, try auto-spawning local mongod instance
    if (mongoUri.includes('127.0.0.1') || mongoUri.includes('localhost')) {
      console.log('[Database] Local MongoDB not running on 27017, attempting auto-start...');
      const started = await startLocalMongoServer();
      if (started) {
        try {
          const conn = await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 5000,
          });
          console.log(`[Database] MongoDB Connected successfully after local start: ${conn.connection.host}`);
          return conn;
        } catch (innerErr) {
          console.error(`[Database Error] Connection failed after local start: ${innerErr.message}`);
        }
      }
    }

    console.error(`[Database Error] Connection Failed: ${error.message}`);
    console.warn('[Database] Note: Ensure MongoDB is running locally or set MONGO_URI in .env to a MongoDB Atlas cluster URI.');
  }
};

// Cleanup on exit
process.on('SIGINT', () => {
  if (mongodProcess) {
    try {
      mongodProcess.kill();
    } catch {}
  }
  process.exit(0);
});

module.exports = connectDB;
