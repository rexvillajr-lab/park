const argon2 = require("argon2");

const argon2Options = {
  type: argon2.argon2id,
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 1,
};

const hashPassword = async (password) => {
  return argon2.hash(password, argon2Options);
};

const comparePassword = async (password, hashedPassword) => {
  if (!hashedPassword) {
    return false;
  }

  try {
    return await argon2.verify(hashedPassword, password);
  } catch (_error) {
    return false;
  }
};

module.exports = {
  hashPassword,
  comparePassword,
};
