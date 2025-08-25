import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import PlantModel from './plant-model';
import app from '../app';

let server;

describe('Plants controller and service test', () => {
  beforeAll(async () => {
    server = await MongoMemoryServer.create();
    const uri = server.getUri();
    await mongoose.connect(uri);
  });

  beforeEach(async () => {
    await PlantModel.deleteMany();
  });

  afterAll(async () => {
    await mongoose.disconnect();
    server.stop();
  });

  it('GET response empty plants array', async () => {
    const res = await request(app).get('/api/plants');
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ plants: [] });
  });

  it('GET mock fetch response fake data.', async () => {
    const plants = {
      id: '6257326ca4457e2db2e75610',
      hungarianName: 'Papagájvirág',
      latinName: 'Alternanthera reineckii',
      maxHeight: 40,
      origin: 'Dél-Amerika trópusi vidéke.',
      naturalHabitat: 'Mocsarak',
      lighting: 'Intenzív',
      temperature: '24 - 26',
      ph: '6,5 - 7,5',
      waterHardness: ' 3,4 - 5,6',
      description: 'Lándzsa alakú levelei szórt állásúak',
      placement: 'háttérnövény',
      price: 1990,
      __v: 0,
    };
    await PlantModel.insertMany(plants);
    const res = await request(app).get('/api/plants/6257326ca4457e2db2e75610');
    expect(res.statusCode).toBe(200);
  });
});
