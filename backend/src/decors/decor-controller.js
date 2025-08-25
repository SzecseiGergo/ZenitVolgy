import { decorService } from './decor-service';

export const decorController = {
  async get(req, res, next) {
    try {
      const decors = await decorService.getDecors();
      res.status(200).json({ decors });
    } catch (err) {
      next(err);
    }
  },
  async getOne(req, res, next) {
    try {
      const decoration = await decorService.getDecor(req.params.id);
      res.status(200).json(decoration);
    } catch (err) {
      next(err);
    }
  },
};
