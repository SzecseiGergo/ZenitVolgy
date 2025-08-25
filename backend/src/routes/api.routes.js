import express from 'express';
import cors from 'cors';
import authorizationMiddleware from '../middlewares/authorization-middleware.js';

import users from '../user/user-routes.js';

const router = express.Router();

router.use(cors());
router.use(express.json());


router.use(authorizationMiddleware);
router.use(users);

export default router;
