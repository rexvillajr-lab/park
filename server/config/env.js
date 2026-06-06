const path = require("path");
const dotenv = require("dotenv");

const serverRoot = path.resolve(__dirname, "..");

dotenv.config({ path: path.join(serverRoot, ".env"), quiet: true });

const nodeEnv = process.env.NODE_ENV || "development";

if (nodeEnv === "production") {
  dotenv.config({
    path: path.join(serverRoot, ".env.production"),
    override: true,
    quiet: true,
  });
} else {
  dotenv.config({
    path: path.join(serverRoot, ".env.local"),
    override: true,
    quiet: true,
  });
}

const getBooleanEnv = (key, defaultValue = false) => {
  const value = process.env[key];

  if (value === undefined) {
    return defaultValue;
  }

  return value === "true";
};

module.exports = {
  getBooleanEnv,
};
