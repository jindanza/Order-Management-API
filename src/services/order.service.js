import { sequelize } from "../utils/db.js";
import { Product, Order } from "../models/index.js";

export const createOrder = async ({ userId, productId, quantity }) => {
  const t = await sequelize.transaction();
  try {
    const product = await Product.findByPk(productId, {
      transaction: t,
      lock: t.LOCK.UPDATE,
    });

    if (!product) {
      const error = new Error("Product not found");
      error.status = 404;
      throw error;
    }

    if (product.stock < quantity) {
      const error = new Error("Insufficient stock");
      error.status = 400;
      throw error;
    }

    const unitPrice = product.price;
    const totalPrice = (Number(unitPrice) * Number(quantity)).toFixed(2);

    product.stock -= quantity;
    await product.save({ transaction: t });

    const order = await Order.create(
      {
        userId,
        productId,
        quantity,
        unitPrice,
        totalPrice,
        status: "created",
      },
      { transaction: t }
    );

    await t.commit();

    const createdOrder = await Order.findByPk(order.id, {
      include: [{ model: Product, as: "product" }],
    });
    return createdOrder;
  } catch (err) {
    await t.rollback();
    throw err;
  }
};

export const getOrdersByUserId = async (userId) => {
  const orders = await Order.findAll({
    where: { userId },
    include: [{ model: Product, as: "product" }],
    order: [["id", "DESC"]],
  });
  return orders;
};

export const getOrderByIdAndUserId = async (orderId, userId) => {
  const order = await Order.findOne({
    where: { id: orderId, userId },
    include: [{ model: Product, as: "product" }],
  });
  return order;
};

export const updateOrderStatus = async (orderId, newStatus) => {
  const order = await Order.findByPk(orderId);

  if (!order) {
    const error = new Error("Order not found");
    error.status = 404;
    throw error;
  }

  if (order.status === "cancelled" || order.status === "shipped") {
    const error = new Error(
      `Cannot update order status from '${order.status}'`
    );
    error.status = 400;
    throw error;
  }

  if (newStatus === "cancelled") {
    const t = await sequelize.transaction();
    try {
      const product = await Product.findByPk(order.productId, {
        transaction: t,
        lock: t.LOCK.UPDATE,
      });
      if (product) {
        product.stock += order.quantity;
        await product.save({ transaction: t });
      }
      await order.update({ status: newStatus }, { transaction: t });
      await t.commit();
    } catch (err) {
      await t.rollback();
      throw err;
    }
  } else {
    await order.update({ status: newStatus });
  }

  const updatedOrder = await Order.findByPk(orderId, {
    include: [{ model: Product, as: "product" }],
  });

  return updatedOrder;
};
