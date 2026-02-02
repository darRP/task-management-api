const request = require('supertest');
const app = require('../app');
const { mockPool } = require('./setup');
const { mockUsers } = require('./__mocks__/db');
const bcrypt = require('bcrypt');

describe('Auth - Login', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    const hashedPassword = await bcrypt.hash('admin123', 10);
    mockUsers[0].password = hashedPassword;
  });

  test('POST /auth/login - Login exitoso con credenciales válidas', async () => {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const userWithHashedPassword = {
      ...mockUsers[0],
      password: hashedPassword
    };
    
    mockPool.query.mockResolvedValueOnce({ rows: [userWithHashedPassword] });

    const response = await request(app)
      .post('/auth/login')
      .send({
        username: 'admin',
        password: 'admin123'
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('token');
    expect(response.body.data).toHaveProperty('user');
    expect(response.body.data.user.username).toBe('admin');
    expect(response.body.data.user.role).toBe('ADMIN');
  });

  test('POST /auth/login - Error con credenciales inválidas (usuario no existe)', async () => {
    setupMockQuery([]);

    const response = await request(app)
      .post('/auth/login')
      .send({
        username: 'usuario_inexistente',
        password: 'password123'
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Credenciales inválidas');
  });

  test('POST /auth/login - Error con contraseña incorrecta', async () => {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const userWithHashedPassword = {
      ...mockUsers[0],
      password: hashedPassword
    };
    
    mockPool.query.mockResolvedValueOnce({ rows: [userWithHashedPassword] });

    const response = await request(app)
      .post('/auth/login')
      .send({
        username: 'admin',
        password: 'contraseña_incorrecta'
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Credenciales inválidas');
  });

  test('POST /auth/login - Error sin username', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({
        password: 'admin123'
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Usuario y contraseña son requeridos');
  });

  test('POST /auth/login - Error sin password', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({
        username: 'admin'
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Usuario y contraseña son requeridos');
  });

  test('POST /auth/login - Retorna must_change_password cuando es true', async () => {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const userWithTempPassword = {
      ...mockUsers[0],
      password: hashedPassword,
      must_change_password: true
    };
    
    mockPool.query.mockResolvedValueOnce({ rows: [userWithTempPassword] });

    const response = await request(app)
      .post('/auth/login')
      .send({
        username: 'admin',
        password: 'admin123'
      });

    expect(response.status).toBe(200);
    expect(response.body.data.must_change_password).toBe(true);
  });
});

describe('Auth - Acceso no autorizado', () => {
  test('GET /auth/profile - Error sin token', async () => {
    const response = await request(app)
      .get('/auth/profile');

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test('GET /auth/profile - Error con token inválido', async () => {
    const response = await request(app)
      .get('/auth/profile')
      .set('Authorization', 'Bearer token_invalido');

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test('GET /auth/profile - Error con formato de token incorrecto', async () => {
    const response = await request(app)
      .get('/auth/profile')
      .set('Authorization', 'InvalidFormat token123');

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });
});
