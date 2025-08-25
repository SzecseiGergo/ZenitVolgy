import PlantSchema from './plant-model';

export const plantService = {
  async getPlants() {
    return PlantSchema.find({});
  },
  async getPlant(id) {
    return PlantSchema.findById(id);
  },
};
