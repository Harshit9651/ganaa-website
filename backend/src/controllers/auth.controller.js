const authService = require('../services/auth.service');
const logger = require('../utils/logger');

const ADMIN_CREDENTIALS = {
  email: process.env.ADMIN_EMAIL || 'admin@gmail.com',
  password: process.env.ADMIN_PASSWORD || 'admin@123'
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide email and password' 
      });
    }

    if (email !== ADMIN_CREDENTIALS.email || password !== ADMIN_CREDENTIALS.password) {
      logger.warn(`Failed login: ${email}`);
      return res.status(401).json({ 
        success: false,
        message: 'Invalid credentials' 
      });
    }

    const tokens = authService.generateTokenPair('admin-id', email, 'admin');

    logger.info(`Login successful: ${email}`);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: { email, role: 'admin' },
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken
      }
    });

  } catch (error) {
    logger.error(`Login Error: ${error.message}`);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token required' });
    }

    const decoded = authService.verifyRefreshToken(refreshToken);
    const accessToken = authService.generateAccessToken({
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role
    });

    res.json({ accessToken });

  } catch (error) {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
};

exports.getMe = async (req, res) => {
  res.json({ user: req.user });
};

exports.logout = async (req, res) => {
  logger.info(`Logout: ${req.user.email}`);
  res.json({ message: 'Logout successful' });
};
