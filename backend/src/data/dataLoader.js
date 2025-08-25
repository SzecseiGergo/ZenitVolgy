import mongoose from 'mongoose';
import config from '../config';
import logger from '../logger';
import Plant from '../plants/plant-model';
import Animal from '../animals/animal-model';
import Decor from '../decors/decor-model';
import plants from './plants';
import animals from './animals';
import decors from './decors';

const { db } = config;

async function connectToDb() {
  try {
    await mongoose.connect(db.uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    logger.info('MongoDB Connected');
  } catch (err) {
    logger.error(err.message);
  }
}
async function loadData() {
  await connectToDb();
  await Plant.insertMany(plants);
  await Animal.insertMany(animals);
  await Decor.insertMany(decors);
  logger.info('collections initialized');
  process.exit(0);
}

loadData();
