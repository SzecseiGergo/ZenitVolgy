import mongoose from 'mongoose';

const { Schema } = mongoose;

const PurchaseSchema = new Schema({
  status: {
    type: String,
    enum: ['active', 'fulfilled'],
    required: true,
  },
  products: [
    { name: { type: String, required: true }, quantity: { type: Number, required: true } },
  ],
  paidDate: {
    type: Date,
    default: Date.now,
    required: true,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
}, {
  timestamps: { createdAt: 'purchaseDate', updatedAt: false },
});

export default mongoose.model('purchase', PurchaseSchema);
