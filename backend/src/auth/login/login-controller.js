import { loginService } from './login-service.js';

export const loginController = {
  async post(req, res, next) {
    try {
      const token = await loginService.getJwtToken(req.body);
      res.status(200).json({ token });
    } catch (err) {
      next(err);
    }
  },
};
