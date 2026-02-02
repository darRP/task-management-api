const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');
const { invalidatedTokens } = require('../config/database');
const userService = require('./userService');
const { AuthenticationError, ValidationError } = require('../utils/errors');

class AuthService {
  generateToken(user) {
    const payload = {
      id: user.id,
      username: user.username,
      role: user.role
    };

    return jwt.sign(payload, jwtConfig.secret, {
      expiresIn: jwtConfig.expiresIn
    });
  }

  verifyToken(token) {
    try {
      if (invalidatedTokens.has(token)) {
        throw new AuthenticationError('Token invalidado');
      }

      return jwt.verify(token, jwtConfig.secret);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new AuthenticationError('Token expirado');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new AuthenticationError('Token inválido');
      }
      throw error;
    }
  }

  async login(username, password) {
    if (!username || !password) {
      throw new ValidationError('Usuario y contraseña son requeridos');
    }

    const user = await userService.findByUsername(username);
    
    if (!user) {
      throw new AuthenticationError('Credenciales inválidas');
    }

    const isPasswordValid = await userService.validatePassword(password, user.password);
    
    if (!isPasswordValid) {
      throw new AuthenticationError('Credenciales inválidas');
    }

    const token = this.generateToken(user);
    const sanitizedUser = userService.sanitizeUser(user);

    return {
      user: sanitizedUser,
      token,
      must_change_password: user.must_change_password || false
    };
  }

  logout(token) {
    if (!token) {
      throw new ValidationError('Token es requerido');
    }
    
    invalidatedTokens.add(token);
    
    return { message: 'Sesión cerrada exitosamente' };
  }
}

module.exports = new AuthService();
