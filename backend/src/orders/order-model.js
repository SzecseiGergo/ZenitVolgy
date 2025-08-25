import mongoose from 'mongoose';

const { Schema } = mongoose;

const OrderSchema = new Schema({
  status: {
    type: String,
    enum: ['pending', 'purchased', 'deleted'],
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  schema: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  userId: {
    type: String,
    required: true,
  },
  productId: {
    type: String,
    required: true,
  },
}, {
  timestamps: { createdAt: 'orderDate', updatedAt: false },
});

export default mongoose.model('order', OrderSchema);
