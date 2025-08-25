import express from 'express';
import cors from 'cors';
import RegisterController from './register/register-controller';
import { loginController } from './login/login-controller';

const router = express.Router();

router.use(cors());
router.use(express.json());

router.post('/register', RegisterController.create);
router.post('/login', loginController.post);

export default router;
