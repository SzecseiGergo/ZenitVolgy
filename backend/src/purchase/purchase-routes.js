import express from 'express';
import PurchaseController from './purchase-controller';
import verifyUser from '../middlewares/verify-user';

const router = express.Router();

router.get('/purchase/:userId', verifyUser, PurchaseController.get);

export default router;
