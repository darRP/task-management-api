const mockUsers = [
  {
    id: 1,
    username: 'admin',
    password: '$2b$10$rQ8K8K8K8K8K8K8K8K8K8O8K8K8K8K8K8K8K8K8K8K8K8K8K8K',
    role: 'ADMIN',
    must_change_password: false,
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    username: 'ejecutor',
    password: '$2b$10$rQ8K8K8K8K8K8K8K8K8K8O8K8K8K8K8K8K8K8K8K8K8K8K8K',
    role: 'EJECUTOR',
    must_change_password: false,
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    username: 'auditor',
    password: '$2b$10$rQ8K8K8K8K8K8K8K8K8K8O8K8K8K8K8K8K8K8K8K8K8K8K8K',
    role: 'AUDITOR',
    must_change_password: false,
    created_at: new Date().toISOString()
  }
];

const mockTasks = [
  {
    id: 1,
    title: 'Tarea de prueba',
    description: 'Descripción de prueba',
    due_date: '2024-12-31',
    status: 'ASIGNADO',
    assigned_to: 2,
    created_at: new Date().toISOString()
  }
];

const mockComments = [];

const mockPool = {
  query: jest.fn()
};

const setupMockQuery = (mockData) => {
  mockPool.query.mockResolvedValue({ rows: mockData || [] });
};

const resetMock = () => {
  mockPool.query.mockReset();
  mockUsers.length = 3;
  mockTasks.length = 1;
  mockComments.length = 0;
};

module.exports = {
  mockPool,
  mockUsers,
  mockTasks,
  mockComments,
  setupMockQuery,
  resetMock
};
