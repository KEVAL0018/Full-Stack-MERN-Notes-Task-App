const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'noteflow_secret_fallback', {
    expiresIn: '30d',
  });
};

module.exports = generateToken;
