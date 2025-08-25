import express from 'express';
import { plantController } from './plant-controller';

const router = express.Router();

router.get('/plants', plantController.get);
router.get('/plants/:id', plantController.getOne);

export default router;
