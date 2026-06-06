require("./config/env");

const { Sequelize } = require("sequelize");
const { getBooleanEnv } = require("./config/env");

const sequelize = new Sequelize(
  process.env.DB_NAME || "park_db",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "",
  {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    dialect: process.env.DB_DIALECT || "mysql",
    logging: getBooleanEnv("DB_LOGGING", false),
  },
);

sequelize
  .authenticate()
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("Unable to connect:", err));

module.exports = sequelize;
