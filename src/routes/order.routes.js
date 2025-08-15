import { Router } from "express";
import { validationResult } from "express-validator";
import { auth, requireRole } from "../middleware/auth.js";
import * as orderController from "../controllers/order.controller.js";
import {
  createOrderValidator,
  updateOrderStatusValidator,
} from "../validators/order.validator.js";

const router = Router();

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ message: "Validation failed", errors: errors.array() });
  }
  next();
};

router.post(
  "/",
  auth(true),
  createOrderValidator,
  handleValidationErrors,
  orderController.createOrder
);

router.get("/", auth(true), orderController.getOrders);

router.get("/:id", auth(true), orderController.getOrderById);

router.put(
  "/:id/status",
  auth(true),
  requireRole("admin"),
  updateOrderStatusValidator,
  handleValidationErrors,
  orderController.updateStatus
);

export default router;
