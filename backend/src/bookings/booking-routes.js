import express from 'express';
import BookingController from './booking-controller.js';
import verifyUser from '../middlewares/verify-user.js';

const router = express.Router();

//new booking
router.post('/bookings', BookingController.post);

// only dates for frontend
router.get('/bookings/dates', BookingController.getDates);

// full bookings (after auth)
router.get('/bookings/all', verifyUser, BookingController.getAll);

// reservation update
router.patch('/bookings/:bookingId', verifyUser, BookingController.update);

// delete one booking
router.delete('/bookings/:bookingId', verifyUser, BookingController.deleteOne);

// delete all bookings
router.delete('/bookings', verifyUser, BookingController.deleteAll);

// delete old bookings
router.delete('/bookings/old', verifyUser, BookingController.deleteOld);

export default router;
