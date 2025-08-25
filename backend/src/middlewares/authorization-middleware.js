import jwt from 'jsonwebtoken';
import config from '../config.js';
import HttpError from '../utils/HttpError.js';

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) throw new HttpError('Missing token', 401);

    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
    const decoded = jwt.verify(token, config.jwtSecret);

    req.user = { ...decoded };
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      next(new HttpError('Invalid or expired token', 401));
    } else {
      next(err);
    }
  }
};

export default authMiddleware;
