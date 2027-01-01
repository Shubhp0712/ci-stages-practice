const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
  it('returns an ok status', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/text\/html/);
    expect(response.text).toContain('<h1>Welcome!</h1>');
  });
});