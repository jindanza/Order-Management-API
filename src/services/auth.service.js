import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { User } from '../models/index.js';

dotenv.config();

export const registerUser = async ({ name, email, password }) => {
  const exists = await User.findOne({ where: { email } });
  if (exists) {
    const error = new Error('Email already in use');
    error.status = 409;
    throw error;
  }
  const user = await User.create({ name, email, password, role: 'customer' });
  return user;
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  const ok = await user.checkPassword(password);
  if (!ok) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  const token = jwt.sign(
    { sub: user.id, role: user.role },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );

  return { token, user };
};