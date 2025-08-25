import mongoose from 'mongoose';

const { Schema } = mongoose;

const DecorSchema = new Schema({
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
    minLength: 3,
    maxLength: 120,
  },
  description: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 5000,
  },
  hardenTheWater: {
    type: Boolean,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
});

export default mongoose.model('decor', DecorSchema);
