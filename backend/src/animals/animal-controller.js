import { animalService } from './animal-service';

export const animalController = {
  async get(req, res, next) {
    try {
      const animals = await animalService.getAnimals();
      res.status(200).json({ animals });
    } catch (err) {
      next(err);
    }
  },
  async getOne(req, res, next) {
    try {
      const animal = await animalService.getAnimal(req.params.id);
      res.status(200).json(animal);
    } catch (err) {
      next(err);
    }
  },
};
