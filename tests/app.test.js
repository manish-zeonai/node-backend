const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
  it('should return a welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('testing');
  });
});

describe('GET /task', () => {
  it('should return task JSON', async () => {
    const res = await request(app).get('/task');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('task');
  });
});

describe('GET /metrics', () => {
  it('should return prometheus metrics', async () => {
    const res = await request(app).get('/metrics');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/text/);
  });
});
