import mongoose from 'mongoose';

const { Schema } = mongoose;

const PlantSchema = new Schema({
  imgUrl: {
    type: String,
  },
  hungarianName: {
    type: String,
    required: false,
    minLength: 3,
    maxLength: 120,
  },
  latinName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 120,
  },
  maxHeight: {
    type: Number,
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
  lighting: {
    type: String,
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
  placement: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 50,
  },
  price: {
    type: Number,
    required: true,
  },
});

export default mongoose.model('plant', PlantSchema);
