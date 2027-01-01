const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
  it('serves the home page as HTML', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/text\/html/);
  });

  it('includes the expected title and welcome content', async () => {
    const response = await request(app).get('/');

    expect(response.text).toContain('<title>My Node App</title>');
    expect(response.text).toContain('<h1>Welcome!</h1>');
    expect(response.text).toContain('Your Node.js app is running.');
  });
});

describe('GET /missing-page', () => {
  it('returns 404 for an unknown page', async () => {
    const response = await request(app).get('/missing-page');

    expect(response.status).toBe(404);
  });
});