import { body } from 'express-validator';

export const registerValidator = [
  body('name').notEmpty().withMessage('name is required'),
  body('email').isEmail().withMessage('valid email required'),
  body('password').isLength({ min: 6 }).withMessage('password min 6 chars'),
];

export const loginValidator = [
  body('email').isEmail().withMessage('valid email required'),
  body('password').notEmpty().withMessage('password is required'),
];