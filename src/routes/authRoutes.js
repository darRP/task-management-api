const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

router.post('/login', authController.login.bind(authController));
router.post('/logout', authenticate, authController.logout.bind(authController));
router.get('/profile', authenticate, authController.getProfile.bind(authController));
router.put('/change-password', authenticate, authController.changePassword.bind(authController));

router.get(
  '/admin-only',
  authenticate,
  authorize('ADMIN'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Acceso permitido solo para ADMIN',
      user: req.user
    });
  }
);

router.get(
  '/ejecutor-only',
  authenticate,
  authorize('EJECUTOR'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Acceso permitido solo para EJECUTOR',
      user: req.user
    });
  }
);

router.get(
  '/auditor-only',
  authenticate,
  authorize('AUDITOR'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Acceso permitido solo para AUDITOR',
      user: req.user
    });
  }
);

router.get(
  '/multi-role',
  authenticate,
  authorize('ADMIN', 'EJECUTOR'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Acceso permitido para ADMIN o EJECUTOR',
      user: req.user
    });
  }
);

module.exports = router;
