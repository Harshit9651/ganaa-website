const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

class AuthService {
  generateAccessToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET || 'secret', {
      expiresIn: '7d'
    });
  }

  generateRefreshToken(payload) {
    return jwt.sign(payload, process.env.JWT_REFRESH_SECRET || 'refresh-secret', {
      expiresIn: '30d'
    });
  }

  verifyAccessToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET || 'secret');
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }

  verifyRefreshToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'refresh-secret');
    } catch (error) {
      throw new Error('Invalid or expired refresh token');
    }
  }

  async hashPassword(password) {
    const salt = await bcrypt.genSalt(12);
    return bcrypt.hash(password, salt);
  }

  async comparePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  generateTokenPair(userId, email, role = 'admin') {
    const payload = { userId, email, role };
    
    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload)
    };
  }
}

module.exports = new AuthService();
