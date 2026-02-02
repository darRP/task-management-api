const { mockPool, setupMockQuery, resetMock } = require('./__mocks__/db');

jest.mock('../config/db', () => mockPool);

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_secret_key_for_jwt';
process.env.JWT_EXPIRES_IN = '1h';

beforeEach(() => {
  resetMock();
  jest.clearAllMocks();
  mockPool.query.mockClear();
});

afterEach(() => {
  jest.clearAllMocks();
  mockPool.query.mockClear();
});

module.exports = {
  mockPool,
  setupMockQuery,
  resetMock
};
