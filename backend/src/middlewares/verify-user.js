import HttpError from '../utils/HttpError.js';

export default async (req, res, next) => {
  const { userId } = req.params;
  const { roles, id: authUserId } = req.user || {};

  if (!userId) return next(new HttpError('UserId is missing.', 400));
  if (!authUserId || !roles) return next(new HttpError('Authentication token is missing or invalid.', 401));

  if (roles.includes('admin') || authUserId === userId) {
    return next();
  }

  return next(new HttpError('Permission denied.', 403));
};