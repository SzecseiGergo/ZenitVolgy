import express from 'express';
import cors from 'cors';
import authorizationMiddleware from '../middlewares/authorization-middleware';
import plants from '../plants/plant-routes';
import decors from '../decors/decor-routes';
import animals from '../animals/animal-routes';
import orders from '../orders/order-routes';
import purchase from '../purchase/purchase-routes';
import users from '../user/user-routes';

const router = express.Router();

router.use(cors());
router.use(express.json());

router.use(plants);
router.use(decors);
router.use(animals);

router.use(authorizationMiddleware);
router.use(orders);
router.use(purchase);
router.use(users);

export default router;
