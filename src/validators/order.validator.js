import { body } from "express-validator";

export const createOrderValidator = [
  body("productId")
    .isInt({ min: 1 })
    .withMessage("Product ID must be an integer greater than 0"),
  body("quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be an integer greater than 0"),
];

export const updateOrderStatusValidator = [
  body("status")
    .isIn(["paid", "shipped", "cancelled"])
    .withMessage("Status must be one of: paid, shipped, cancelled"),
];
