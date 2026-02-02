const request = require('supertest');
const app = require('../app');
const { mockPool, setupMockQuery } = require('./setup');
const { mockUsers, mockTasks } = require('./__mocks__/db');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET || 'test_secret_key_for_jwt',
    { expiresIn: '1h' }
  );
};

describe('Tasks - Creación de tarea', () => {
  let adminToken;
  let ejecutorToken;

  beforeEach(() => {
    adminToken = generateToken(mockUsers[0]);
    ejecutorToken = generateToken(mockUsers[1]);
    jest.clearAllMocks();
  });

  test('POST /tasks - Crear tarea exitosamente (ADMIN)', async () => {
    mockPool.query
      .mockResolvedValueOnce({ rows: [mockUsers[1]] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ 
        rows: [{ 
          id: 2,
          title: 'Nueva tarea',
          description: 'Descripción de la nueva tarea',
          due_date: '2024-12-31',
          status: 'ASIGNADO',
          assigned_to: 2,
          created_at: new Date().toISOString()
        }] 
      }); // Tarea creada

    const response = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Nueva tarea',
        description: 'Descripción de la nueva tarea',
        dueDate: '2024-12-31',
        assignedUserId: 2
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe('Nueva tarea');
    expect(response.body.data.status).toBe('ASIGNADO');
    expect(response.body.data.assigned_to).toBe(2);
  });

  test('POST /tasks - Error: Solo ADMIN puede crear tareas', async () => {
    const response = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${ejecutorToken}`)
      .send({
        title: 'Nueva tarea',
        description: 'Descripción',
        dueDate: '2024-12-31',
        assignedUserId: 2
      });

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('Solo los administradores');
  });

  test('POST /tasks - Error: No se puede asignar a usuario no EJECUTOR', async () => {
    mockPool.query.mockResolvedValueOnce({ rows: [mockUsers[0]] });

    const response = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Nueva tarea',
        description: 'Descripción',
        dueDate: '2024-12-31',
        assignedUserId: 1
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('Solo se pueden asignar tareas a usuarios con rol EJECUTOR');
  });

  test('POST /tasks - Error: Usuario asignado no existe', async () => {
    mockPool.query.mockResolvedValueOnce({ rows: [] });

    const response = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Nueva tarea',
        description: 'Descripción',
        dueDate: '2024-12-31',
        assignedUserId: 999 // No existe
      });

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('El usuario asignado no existe');
  });

  test('POST /tasks - Error: Campos requeridos faltantes', async () => {
    const response = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Nueva tarea'
        // Faltan description, dueDate, assignedUserId
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test('POST /tasks - Error: Sin autenticación', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({
        title: 'Nueva tarea',
        description: 'Descripción',
        dueDate: '2024-12-31',
        assignedUserId: 2
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });
});

describe('Tasks - Validación de roles', () => {
  let adminToken;
  let ejecutorToken;
  let auditorToken;

  beforeEach(() => {
    adminToken = generateToken(mockUsers[0]);
    ejecutorToken = generateToken(mockUsers[1]);
    auditorToken = generateToken(mockUsers[2]); // AUDITOR
    jest.clearAllMocks();
  });

  test('GET /tasks - Todos los roles pueden listar tareas', async () => {
    mockPool.query
      .mockResolvedValueOnce({ rows: mockTasks }) // Tareas
      .mockResolvedValueOnce({ rows: [] }); // Comentarios

    const tokens = [adminToken, ejecutorToken, auditorToken];
    
    for (const token of tokens) {
      const response = await request(app)
        .get('/tasks')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
    }
  });

  test('PUT /tasks/:id - Solo ADMIN puede actualizar tareas', async () => {
    mockPool.query
      .mockResolvedValueOnce({ rows: [mockTasks[0]] }) // Tarea existe
      .mockResolvedValueOnce({ rows: [] }); // Comentarios

    const responseEjecutor = await request(app)
      .put('/tasks/1')
      .set('Authorization', `Bearer ${ejecutorToken}`)
      .send({
        title: 'Título actualizado'
      });

    expect(responseEjecutor.status).toBe(403);
    expect(responseEjecutor.body.success).toBe(false);

    // AUDITOR intenta actualizar
    const responseAuditor = await request(app)
      .put('/tasks/1')
      .set('Authorization', `Bearer ${auditorToken}`)
      .send({
        title: 'Título actualizado'
      });

    expect(responseAuditor.status).toBe(403);
    expect(responseAuditor.body.success).toBe(false);
  });

  test('DELETE /tasks/:id - Solo ADMIN puede eliminar tareas', async () => {
    mockPool.query
      .mockResolvedValueOnce({ rows: [mockTasks[0]] }) // Tarea existe
      .mockResolvedValueOnce({ rows: [] }); // Comentarios

    const responseEjecutor = await request(app)
      .delete('/tasks/1')
      .set('Authorization', `Bearer ${ejecutorToken}`);

    expect(responseEjecutor.status).toBe(403);
    expect(responseEjecutor.body.success).toBe(false);

    // AUDITOR intenta eliminar
    const responseAuditor = await request(app)
      .delete('/tasks/1')
      .set('Authorization', `Bearer ${auditorToken}`);

    expect(responseAuditor.status).toBe(403);
    expect(responseAuditor.body.success).toBe(false);
  });
});
