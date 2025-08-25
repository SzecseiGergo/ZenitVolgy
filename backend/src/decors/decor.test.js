import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import DecorModel from './decor-model';
import app from '../app';

let server;

describe('Decorations controller and service test', () => {
  beforeAll(async () => {
    server = await MongoMemoryServer.create();
    const uri = server.getUri();
    await mongoose.connect(uri);
  });

  beforeEach(async () => {
    await DecorModel.deleteMany();
  });

  afterAll(async () => {
    await mongoose.disconnect();
    server.stop();
  });

  it('GET response empty decorations array', async () => {
    const res = await request(app).get('/api/decorations');
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ decors: [] });
  });

  it('GET mock fetch response fake data.', async () => {
    const decors = {
      _id: '6257326ca4457e2db2e75623',
      hungarianName: 'Light Pagoda kő',
      latinName: 'It hasn\'t got',
      description: 'különleges réteges színezete különbözteti meg elsősorban a többi barnás-szürkés kövektől',
      hardenTheWater: false,
      price: 1990,
      __v: 0,
    };
    await DecorModel.insertMany(decors);
    const res = await request(app).get('/api/decorations/6257326ca4457e2db2e75623');
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject(decors);
  });
});
