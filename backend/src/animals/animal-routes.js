import express from 'express';
import { animalController } from './animal-controller';

const router = express.Router();

router.get('/animals', animalController.get);
router.get('/animals/:id', animalController.getOne);
export default router;
