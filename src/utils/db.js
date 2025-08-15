import dotenv from "dotenv";
import { Sequelize } from "sequelize";
import { initModels } from "../models/index.js";
dotenv.config();

const { DATABASE_URL, DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS } =
  process.env;

export const sequelize = DATABASE_URL
  ? new Sequelize(DATABASE_URL, {
      dialect: "postgres",
      logging: false,
    })
  : new Sequelize(
      DB_NAME || "order_db",
      DB_USER || "postgres",
      DB_PASS || "postgres",
      {
        host: DB_HOST || "localhost",
        port: DB_PORT ? Number(DB_PORT) : 5432,
        dialect: "postgres",
        logging: false,
      }
    );

export async function initDb() {
  initModels(sequelize);

  await sequelize.sync({ alter: true });
  console.log("Database synced");
}
