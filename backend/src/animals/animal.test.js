import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import AnimalModel from './animal-model';
import app from '../app';

let server;

describe('Animals controller and service test', () => {
  beforeAll(async () => {
    server = await MongoMemoryServer.create();
    const uri = server.getUri();
    await mongoose.connect(uri);
  });

  beforeEach(async () => {
    await AnimalModel.deleteMany();
  });

  afterAll(async () => {
    await mongoose.disconnect();
    server.stop();
  });

  it('GET response empty animals array', async () => {
    const res = await request(app).get('/api/animals');
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ animals: [] });
  });

  it('GET mock fetch response fake data.', async () => {
    const animals = {
      _id: '6257326ca4457e2db2e75623',
      hungarianName: 'Csíkozott nyúllazac',
      latinName: 'Leporinus fasciatus',
      group: 'Pontylazacok',
      bodyLength: '25 - 27',
      origin: 'Dél-Amerika, Amazonas medence, Brazília, Bolívia, Peru, Venezuela, Guyana, Suriname, Francia Guyana.',
      naturalHabitat: 'Nagyobb folyókban, kisebb mellékfolyókban, és tavakban él. Az esős évszakban kiúsznak a folyók által elárasztott területekre.',
      behavior: 'Aktív halak, egymás között szociális hierarchiát alakítanak ki, és amíg ez megvalósul a halak között, ad dig kissé csipkelődősek lehetnek, utána viszont békések egymással.',
      swarm: true,
      nutrition: 'Mindenevő. Természetes élőhelyén alapvetően algákat és rovarlárvákat fogyaszt',
      propagation: 'Akváriumban még nem volt sikeres.',
      aquarium: 600,
      temperature: '20 - 28',
      ph: '5,0 - 7,5',
      waterHardness: ' 1,0 - 15,0',
      description: 'A Csíkozott nyúllazac teste hosszúkás, de vaskos, torpedó formájú, alapszíne sárgás, amelyen függőleges fekete sávok húzódnak.',
      decorations: ' Akváriumukban inkább a nagy úszótér fontos, mint a dekoráció. Aljzatnak használjunk homokot, esetleg száraz leveleket is szórhatunk még a talajra, amelyek megszínezik a vizet.',
      expectedAge: 7,
      price: 1990,
      __v: 0,
    };
    await AnimalModel.insertMany(animals);
    const res = await request(app).get('/api/animals/6257326ca4457e2db2e75623');
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject(animals);
  });
});
