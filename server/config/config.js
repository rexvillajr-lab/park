require("./env");

const { getBooleanEnv } = require("./env");

const baseConfig = {
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  dialect: process.env.DB_DIALECT || "mysql",
  logging: getBooleanEnv("DB_LOGGING", false),
};

module.exports = {
  development: {
    ...baseConfig,
    database: process.env.DB_NAME || "park_db",
  },
  test: {
    ...baseConfig,
    database: process.env.DB_TEST_NAME || "park_db_test",
  },
  production: {
    ...baseConfig,
    database: process.env.DB_NAME || "park_db",
  },
};
