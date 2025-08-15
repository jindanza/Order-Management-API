import { DataTypes, Model } from 'sequelize';

export class Order extends Model {}

export function initOrder(sequelize) {
  Order.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 }
    },
    unitPrice: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false,
      validate: { min: 0 }
    },
    totalPrice: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false,
      validate: { min: 0 }
    },
    status: {
      type: DataTypes.ENUM('created', 'paid', 'shipped', 'cancelled'),
      allowNull: false,
      defaultValue: 'created'
    }
  }, {
    sequelize,
    modelName: 'Order',
    tableName: 'orders'
  });

  return Order;
}
