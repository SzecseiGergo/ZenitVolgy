import AnimalSchema from './animal-model';

export const animalService = {
  async getAnimals() {
    return AnimalSchema.find({});
  },
  async getAnimal(id) {
    return AnimalSchema.findById(id);
  },
};
