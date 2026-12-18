require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { seedDatabase } = require('./seed');
const { MongoMemoryServer } = require('mongodb-memory-server');

const port = process.env.PORT || 5000;

let memoryServer;

async function start() {
  try {
    if (!process.env.MONGO_URI && process.env.NODE_ENV !== 'production') {
      memoryServer = await MongoMemoryServer.create();
      process.env.MONGO_URI = memoryServer.getUri();
      console.log('No MONGO_URI configured; using ephemeral local MongoDB');
    }
    await connectDB();

    if (memoryServer) await seedDatabase();

    app.listen(port, () => console.log(`ShopNest API listening on port ${port}`));
  } catch (error) {
    console.error('Database connection failed:', error.message);
    if (memoryServer) await memoryServer.stop();
    process.exit(1);
  }
}

async function shutdown() {
  if (memoryServer) await memoryServer.stop();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

start();
