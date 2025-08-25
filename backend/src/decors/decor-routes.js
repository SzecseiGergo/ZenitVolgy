import express from 'express';
import { decorController } from './decor-controller';

const router = express.Router();

router.get('/decorations', decorController.get);
router.get('/decorations/:id', decorController.getOne);

export default router;
