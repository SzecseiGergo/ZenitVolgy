import mongoose from 'mongoose';
import isEmail from 'validator/lib/isEmail.js';
import isStrongPassword from 'validator/lib/isStrongPassword.js';
import bcrypt from 'bcrypt';

const { Schema } = mongoose;

const UserSchema = new Schema({
  firstName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 20,
  },
  lastName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 20,
  },
  email: {
    type: String,
    unique: true,
    validate: {
      validator: isEmail,
      message: '{VALUE} is not valid email address',
    },
    maxLength: 254,
    required: true,
  },
  password: {
    type: String,
    validate: {
      validator: (value) => isStrongPassword(value, { minSymbols: 0 }),
      message: 'Too weak password.',
      type: 'weakPassword',
    },
    maxLength: 100,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
});

UserSchema.pre('save', function (next) {
  const user = this;
  if (!user.isModified('password')) return next();

  return bcrypt.hash(user.password, 10, (err, salt) => {
    if (err) return next(err);
    user.password = salt;
    return next();
  });
});

UserSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model('user', UserSchema);
