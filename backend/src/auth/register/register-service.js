import mongoose from 'mongoose';
import isEmail from 'validator/lib/isEmail.js';
import User from '../../user/user-model.js';
import logger from '../../logger.js';
import HttpError from '../../utils/HttpError.js';

export default class RegisterService {
  static async addUser(userData) {
    const { email } = userData;
    if (!isEmail(email)) throw new HttpError('Email is not valid.', 400);

    const foundUser = await User.findOne({ email });
    if (foundUser) throw new HttpError('Email is already taken.', 400);

    try {
      const docUser = new User(userData);
      const { _doc: { password, _id, ...otherProps } } = await docUser.save();
      return { ...otherProps, id: _id.toString() };
    } catch (err) {
      if (!(err instanceof mongoose.Error)) throw err;
      const { errors } = err;
      const httpError = new HttpError('Mongoose error', 400);
      const requiredFieldNames = Object.keys(errors).filter(
        (key) => errors[key].kind === 'required',
      );
      if (requiredFieldNames.length === 1) {
        logger.error(errors[requiredFieldNames[0]]);
        throw httpError.setMessage(`${requiredFieldNames[0]} is required.`);
      }
      if (requiredFieldNames.length > 1) {
        const [lastFieldName, ...otherFieldNames] = requiredFieldNames;
        throw httpError.setMessage(`${otherFieldNames.join(', ')} and ${lastFieldName} are required.`);
      }
      const wrongField = Object.values(errors)[0];
      switch (Object.values(errors)[0].kind) {
        case 'maxlength':
          throw httpError.setMessage(`${wrongField.path} is too long.`);
        case 'weakPassword':
          throw httpError.setMessage('Password is too weak.');
        default:
          throw httpError.setMessage(wrongField.message);
      }
    }
  }
}
