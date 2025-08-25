import DecorSchema from './decor-model';

export const decorService = {
  async getDecors() {
    return DecorSchema.find({});
  },
  async getDecor(id) {
    return DecorSchema.findById(id);
  },
};
