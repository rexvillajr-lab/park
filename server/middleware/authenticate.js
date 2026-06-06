const User = require("../models/User");
const sanitizeUser = require("../utils/sanitizeUser");
const { AUTH_COOKIE_NAME, verifyAuthToken } = require("../utils/authToken");

const authenticate = async (req, res, next) => {
  const token = req.cookies?.[AUTH_COOKIE_NAME];

  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }

  try {
    const payload = verifyAuthToken(token);
    const user = await User.findByPk(payload.id);

    if (!user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    req.user = sanitizeUser(user);
    return next();
  } catch (_error) {
    return res.status(401).json({ error: "Authentication required" });
  }
};

module.exports = authenticate;
