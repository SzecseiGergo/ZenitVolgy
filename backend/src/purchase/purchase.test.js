import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import PurchaseModel from './purchase-model';
import app from '../app';

let server;

describe('purchase controller and service test', () => {
  beforeAll(async () => {
    server = await MongoMemoryServer.create();
    const uri = server.getUri();
    await mongoose.connect(uri);
  });

  beforeEach(async () => {
    await PurchaseModel.deleteMany();
  });

  afterAll(async () => {
    await mongoose.disconnect();
    server.stop();
  });

  it('GET response 401 status code', async () => {
    const res = await request(app).get('/api/purchase');
    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe('Unknown error happened');
  });
});
