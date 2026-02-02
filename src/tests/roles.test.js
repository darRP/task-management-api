const request = require('supertest');
const app = require('../app');
const { mockPool } = require('./setup');
const { mockUsers } = require('./__mocks__/db');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET || 'test_secret_key_for_jwt',
    { expiresIn: '1h' }
  );
};

describe('Roles - Validación de acceso por rol', () => {
  let adminToken;
  let ejecutorToken;
  let auditorToken;

  beforeEach(() => {
    adminToken = generateToken(mockUsers[0]);
    ejecutorToken = generateToken(mockUsers[1]);
    auditorToken = generateToken(mockUsers[2]); // AUDITOR
    jest.clearAllMocks();
  });

  describe('GET /auth/admin-only', () => {
    test('ADMIN puede acceder', async () => {
      const response = await request(app)
        .get('/auth/admin-only')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('ADMIN');
    });

    test('EJECUTOR NO puede acceder', async () => {
      const response = await request(app)
        .get('/auth/admin-only')
        .set('Authorization', `Bearer ${ejecutorToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Acceso denegado');
    });

    test('AUDITOR NO puede acceder', async () => {
      const response = await request(app)
        .get('/auth/admin-only')
        .set('Authorization', `Bearer ${auditorToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Acceso denegado');
    });
  });

  describe('GET /auth/ejecutor-only', () => {
    test('EJECUTOR puede acceder', async () => {
      const response = await request(app)
        .get('/auth/ejecutor-only')
        .set('Authorization', `Bearer ${ejecutorToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('EJECUTOR');
    });

    test('ADMIN NO puede acceder', async () => {
      const response = await request(app)
        .get('/auth/ejecutor-only')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });

    test('AUDITOR NO puede acceder', async () => {
      const response = await request(app)
        .get('/auth/ejecutor-only')
        .set('Authorization', `Bearer ${auditorToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /auth/auditor-only', () => {
    test('AUDITOR puede acceder', async () => {
      const response = await request(app)
        .get('/auth/auditor-only')
        .set('Authorization', `Bearer ${auditorToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('AUDITOR');
    });

    test('ADMIN NO puede acceder', async () => {
      const response = await request(app)
        .get('/auth/auditor-only')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });

    test('EJECUTOR NO puede acceder', async () => {
      const response = await request(app)
        .get('/auth/auditor-only')
        .set('Authorization', `Bearer ${ejecutorToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /auth/multi-role', () => {
    test('ADMIN puede acceder', async () => {
      const response = await request(app)
        .get('/auth/multi-role')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    test('EJECUTOR puede acceder', async () => {
      const response = await request(app)
        .get('/auth/multi-role')
        .set('Authorization', `Bearer ${ejecutorToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    test('AUDITOR NO puede acceder', async () => {
      const response = await request(app)
        .get('/auth/multi-role')
        .set('Authorization', `Bearer ${auditorToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });
  });
});

describe('Roles - Acceso no autorizado', () => {
  test('Sin token - Error 401', async () => {
    const response = await request(app)
      .get('/auth/admin-only');

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test('Token inválido - Error 401', async () => {
    const response = await request(app)
      .get('/auth/admin-only')
      .set('Authorization', 'Bearer token_invalido_12345');

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test('Token expirado - Error 401', async () => {
    const expiredToken = jwt.sign(
      { id: 1, username: 'admin', role: 'ADMIN' },
      process.env.JWT_SECRET || 'test_secret_key_for_jwt',
      { expiresIn: '-1h' }
    );

    const response = await request(app)
      .get('/auth/admin-only')
      .set('Authorization', `Bearer ${expiredToken}`);

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });
});
