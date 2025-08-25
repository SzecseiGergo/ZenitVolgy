import mongoose from 'mongoose';
import BookingModel from './booking-model.js';
import HttpError from '../utils/HttpError.js';

const { ObjectId } = mongoose.Types;

class BookingService {
  static async addBooking(bookingData) {
    const { name, phone, dateFrom, dateTo, adults, children, house } = bookingData;

    if (!name || !phone || !dateFrom || !dateTo || !adults || !house) {
      throw new HttpError('Missing required fields.', 400);
    }

    const booking = {
      name,
      phone,
      dateFrom,
      dateTo,
      adults,
      children: children || 0,
      house,
    };

    let dbBooking;
    try {
      dbBooking = await BookingModel.create(booking);
    } catch (err) {
      throw new HttpError('Database error.', 500);
    }

    return {
      id: dbBooking._id,
      dateFrom: dbBooking.dateFrom,
      dateTo: dbBooking.dateTo,
      house: dbBooking.house,
    };
  }

  static async getBookingDates() {
    const bookings = await BookingModel.find({}, 'dateFrom dateTo house');
    return bookings;
  }

  static async getAllBookings() {
    return BookingModel.find({});
  }

  static async updateBooking(bookingId, updateData) {
    if (!ObjectId.isValid(bookingId)) {
      throw new HttpError('Invalid booking ID.', 400);
    }

    const updatedBooking = await BookingModel.findByIdAndUpdate(
      bookingId,
      updateData,
      { new: true }
    );

    if (!updatedBooking) throw new HttpError('Booking not found.', 404);

    return updatedBooking;
  }

   static async deleteBooking(bookingId) {
    if (!ObjectId.isValid(bookingId)) throw new HttpError('Invalid booking ID.', 400);

    const result = await BookingModel.deleteOne({ _id: bookingId });
    return result.deletedCount === 1;
  }

  static async deleteAllBookings() {
    const result = await BookingModel.deleteMany({});
    return result.deletedCount;
  }

  static async deleteOldBookings(cutoffDate) {
    if (!cutoffDate || isNaN(new Date(cutoffDate))) {
      throw new HttpError('Invalid date.', 400);
    }

    const result = await BookingModel.deleteMany({ dateTo: { $lt: new Date(cutoffDate) } });
    return result.deletedCount;
  }
}

export default BookingService;
