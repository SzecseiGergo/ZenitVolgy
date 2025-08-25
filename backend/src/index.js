import mongoose from 'mongoose';
import logger from './logger.js';
import app from './app.js';
import config from './config.js';

const { port, db } = config;

// Connecting to MongoDB

mongoose.connect(db.uri)
  .then(() => logger.info('✅ Successfully connected to MongoDB'))
  .catch(err => {
    logger.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // Exot from server if cannot connect to database  
   });

// starting the server
app.listen(port, () => {
  logger.info(`🚀 App is listening on port ${port}`);
});
