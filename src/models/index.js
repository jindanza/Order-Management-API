import { initUser, User } from "./User.js";
import { initProduct, Product } from "./Product.js";
import { initOrder, Order } from "./Order.js";

export function initModels(sequelize) {
  initUser(sequelize);
  initProduct(sequelize);
  initOrder(sequelize);

  User.hasMany(Order, { foreignKey: "userId", as: "orders" });
  Order.belongsTo(User, { foreignKey: "userId", as: "user" });

  Product.hasMany(Order, { foreignKey: "productId", as: "orders" });
  Order.belongsTo(Product, { foreignKey: "productId", as: "product" });
}

export { User, Product, Order };
