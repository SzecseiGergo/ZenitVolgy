import mongoose from 'mongoose';

const { Schema } = mongoose;

const AnimalSchema = new Schema({
  imgUrl: {
    type: String,
  },
  hungarianName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 120,
  },
  latinName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 120,
  },
  group: {
    type: String,
    required: true,
  },
  bodyLength: {
    type: String,
    required: true,
  },
  origin: {
    type: String,
    required: true,
  },
  naturalHabitat: {
    type: String,
    required: true,
  },
  behavior: {
    type: String,
    required: true,
  },
  swarm: {
    type: Boolean,
    required: true,
  },
  nutrition: {
    type: String,
    required: true,
  },
  propagation: {
    type: String,
    required: true,
  },
  aquarium: {
    type: Number,
    required: true,
  },
  temperature: {
    type: String,
    required: true,
  },
  ph: {
    type: String,
    required: true,
  },
  waterHardness: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 5000,
  },
  decorations: {
    type: String,
    required: true,
  },
  expectedAge: {
    type: Number,
    required: false,
  },
  price: {
    type: Number,
    required: true,
  },
});

export default mongoose.model('animal', AnimalSchema);
