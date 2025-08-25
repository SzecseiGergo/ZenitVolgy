import validator from 'validator';
import jwt from 'jsonwebtoken';
import UserSchema from '../../user/user-model.js';
import config from '../../config.js';

export const loginService = {
  async getUserByEmail(email) {
    return UserSchema.findOne({ email });
  },
  createJwt(user) {
    const payload = {
      id: user._id.toString(),
      firstName: user.firstName,
      roles: ['user'],
    };
    if (user.isAdmin) payload.roles = ['admin', ...payload.roles];
    return jwt.sign(payload, config.jwtSecret);
  },
  async getJwtToken(request) {
    const { email, password } = request;

    if (Object.keys(request).length === 0 || (email === '' && password === '')) {
      const err = new Error('All fields are required.');
      err.status = 401;
      throw err;
    }
    if (email === undefined || email === '') {
      const err = new Error('Email is required.');
      err.status = 401;
      throw err;
    }
    if (password === undefined || password === '') {
      const err = new Error('Password is required.');
      err.status = 401;
      throw err;
    }
    if (!validator.isEmail(email)) {
      const err = new Error('Not valid email format.');
      err.status = 401;
      throw err;
    }

    let user;
    try {
      user = await this.getUserByEmail(email);
    } catch (err) {
      err.message = 'Server error.';
      err.status = 500;
      throw err;
    }

    let correctPwd;
    try {
      correctPwd = await user?.comparePassword(password);
    } catch (err) {
      err.message = 'Server error.';
      err.status = 500;
      throw err;
    }

    if (correctPwd) return this.createJwt(user);

    const err = new Error('Email or password is incorrect.');
    err.status = 401;
    throw err;
  },
};
