// eslint-disable-next-line import/named
import { plantService } from './plant-service';

export const plantController = {
  async get(req, res, next) {
    try {
      const plants = await plantService.getPlants();
      res.status(200).json({ plants });
    } catch (err) {
      next(err);
    }
  },
  async getOne(req, res, next) {
    try {
      const plant = await plantService.getPlant(req.params.id);
      res.status(200).json(plant);
    } catch (err) {
      next(err);
    }
  },
};
