const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 10,
  message: { message: "Too many failed login attempts. Please try again after 5 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

const actionLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, 
  max: 5,
  message: { message: "You are posting too fast. Please wait before submitting again." },
  standardHeaders: true,
  legacyHeaders: false,
  validate: { xForwardedForHeader: false },
});

module.exports = { loginLimiter, actionLimiter };
