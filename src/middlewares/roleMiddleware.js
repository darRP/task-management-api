const { AuthorizationError } = require('../utils/errors');

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        throw new AuthorizationError('Usuario no autenticado');
      }

      const userRole = req.user.role;

      if (!allowedRoles.includes(userRole)) {
        throw new AuthorizationError(
          `Acceso denegado. Roles permitidos: ${allowedRoles.join(', ')}`
        );
      }

      next();
    } catch (error) {
      if (error instanceof AuthorizationError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message
        });
      }

      return res.status(403).json({
        success: false,
        message: 'Error de autorización'
      });
    }
  };
};

module.exports = authorize;
