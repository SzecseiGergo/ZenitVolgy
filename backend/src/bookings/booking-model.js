import mongoose from 'mongoose';
const { Schema } = mongoose;

const BookingSchema = new Schema({
  name: { 
    type: String, 
    required: true 
  },
  phone: { 
    type: String, 
    required: true 
  },
  dateStart: { 
    type: Date, 
    required: true 
  },
  dateEnd: { 
    type: Date, 
    required: true 
  },
  adults: { 
    type: Number, 
    required: true, 
    min: 1 
  },
  children: { 
    type: Number, 
    required: true, 
    min: 0 
  },
  house: { 
    type: String, 
    enum: ['Zenit', 'Zengő'], 
    required: true 
  },
}, { timestamps: true });

export default mongoose.model('Booking', BookingSchema);
