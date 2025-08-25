import express from 'express';
import OrderController from './order-controller';
import verifyUser from '../middlewares/verify-user';

const router = express.Router();

router.get('/orders/:userId', verifyUser, OrderController.get);
router.patch('/orders/:userId', verifyUser, OrderController.updateMany);
router.patch('/orders/', OrderController.deleteMore);
router.post('/orders/:userId', verifyUser, OrderController.post);
router.delete('/orders/:productId', OrderController.deleteOne);

export default router;
