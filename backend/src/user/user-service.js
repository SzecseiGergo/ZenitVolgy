import UserSchema from './user-model.js';
import HttpError from '../utils/HttpError.js';

const userService = {

  async getUserDataById(id) {
    return UserSchema.findById(id, { password: 0 });
  },

  async getCurrentPassword(id) {
    return UserSchema.findById(id).select('password -_id');
  },

  async patchUserData(req) {
    const newData = req.body;

    if (Object.keys(newData).length === 0 || newData === undefined) {
      throw new HttpError('Missing data', 401);
    }

    const currentData = await userService.getUserDataById(req.user.id);

    if (newData.email !== undefined) {
      delete newData.email;
    }

    if (newData.oldPassword === undefined || newData.oldPassword === '') {
      if (newData.newPassword === undefined || newData.newPassword === '') {
        Object.keys(newData).forEach((key) => {
          if (currentData[key] !== newData[key]) {
            currentData[key] = newData[key];
          }
        });
        currentData._id = req.user.id;
        await currentData.save();
        return currentData;
      }
      throw new HttpError('Old password is required', 400);
    } else if (newData.newPassword === undefined || newData.newPassword === '') {
      throw new HttpError('New password is required', 400);
    } else {
      const currentPassword = await userService.getCurrentPassword(req.user.id);

      let isOldPwdCorrect;
      try {
        isOldPwdCorrect = await currentPassword.comparePassword(newData.oldPassword);
      } catch (err) {
        throw new HttpError('Server Error', 500);
      }
      if (isOldPwdCorrect) {
        Object.keys(newData).forEach((key) => {
          if (currentData[key] !== newData[key]) {
            currentData[key] = newData[key];
          }
        });
        currentData.password = newData.newPassword;
        currentData._id = req.user.id;
        await currentData.save();
        currentData.password = undefined;
        return currentData;
      }

      throw new HttpError('Old password is incorrect', 401);
    }
  },
};

export default userService;
