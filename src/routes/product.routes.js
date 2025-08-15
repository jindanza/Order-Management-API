import { Router } from "express";
import { validationResult } from "express-validator";
import { auth, requireRole } from "../middleware/auth.js";
import * as productController from "../controllers/product.controller.js";
import {
  createProductValidator,
  updateProductValidator,
} from "../validators/product.validator.js";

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
  requireRole("admin"),
  createProductValidator,
  handleValidationErrors,
  productController.createProduct
);

router.get(
  "/",
  auth(true),
  requireRole("admin"),
  productController.getProducts
);

router.put(
  "/:id",
  auth(true),
  requireRole("admin"),
  updateProductValidator,
  handleValidationErrors,
  productController.updateProduct
);

router.delete(
  "/:id",
  auth(true),
  requireRole("admin"),
  productController.deleteProduct
);

export default router;
