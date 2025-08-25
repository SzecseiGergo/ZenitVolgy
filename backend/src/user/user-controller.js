import userService from './user-service.js';

const userController = {
  async get(req, res, next) {
    try {
      const data = await userService.getUserDataById(req.user.id);
      res.status(200).json(data);
    } catch (err) {
      next(err);
    }
  },
  async patch(req, res, next) {
    try {
      const data = await userService.patchUserData(req, res, next);
      res.status(200).json(data);
    } catch (err) {
      next(err);
    }
  },
};

export default userController;
