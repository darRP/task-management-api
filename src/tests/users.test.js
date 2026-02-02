const request = require('supertest');
const app = require('../app');
const { mockPool, setupMockQuery } = require('./setup');
const { mockUsers } = require('./__mocks__/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET || 'test_secret_key_for_jwt',
    { expiresIn: '1h' }
  );
};

describe('Users - Creación de usuario', () => {
  let adminToken;

  beforeEach(async () => {
    adminToken = generateToken(mockUsers[0]);
    jest.clearAllMocks();
  });

  test('POST /users - Crear usuario EJECUTOR exitosamente (ADMIN)', async () => {
    mockPool.query
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ 
        rows: [{ 
          id: 4, 
          username: 'nuevo_ejecutor',
          role: 'EJECUTOR',
          must_change_password: true,
          created_at: new Date().toISOString()
        }] 
      });

    const response = await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        username: 'nuevo_ejecutor',
        role: 'EJECUTOR'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.username).toBe('nuevo_ejecutor');
    expect(response.body.data.role).toBe('EJECUTOR');
    expect(response.body).toHaveProperty('tempPassword');
  });

  test('POST /users - Crear usuario AUDITOR exitosamente (ADMIN)', async () => {
    mockPool.query
      .mockResolvedValueOnce({ rows: [] }) // Username no existe
      .mockResolvedValueOnce({ 
        rows: [{ 
          id: 5, 
          username: 'nuevo_auditor',
          role: 'AUDITOR',
          must_change_password: false,
          created_at: new Date().toISOString()
        }] 
      }); // Usuario creado

    const response = await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        username: 'nuevo_auditor',
        role: 'AUDITOR',
        password: 'password123'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.role).toBe('AUDITOR');
    expect(response.body.data.must_change_password).toBe(false);
  });

  test('POST /users - Error: No se puede crear usuario ADMIN', async () => {
    const response = await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        username: 'nuevo_admin',
        role: 'ADMIN'
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Solo se pueden crear usuarios con rol EJECUTOR o AUDITOR');
  });

  test('POST /users - Error: Username ya existe', async () => {
    mockPool.query.mockResolvedValueOnce({ rows: [mockUsers[0]] }); // Username existe

    const response = await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        username: 'admin', // Ya existe
        role: 'EJECUTOR'
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('El nombre de usuario ya existe');
  });

  test('POST /users - Error: Solo ADMIN puede crear usuarios', async () => {
    const ejecutorToken = generateToken(mockUsers[1]);

    const response = await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${ejecutorToken}`)
      .send({
        username: 'nuevo_usuario',
        role: 'EJECUTOR'
      });

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('Solo los administradores');
  });

  test('POST /users - Error: Sin autenticación', async () => {
    const response = await request(app)
      .post('/users')
      .send({
        username: 'nuevo_usuario',
        role: 'EJECUTOR'
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test('POST /users - Error: Campos requeridos faltantes', async () => {
    const response = await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        username: 'nuevo_usuario'
        // Falta role
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
