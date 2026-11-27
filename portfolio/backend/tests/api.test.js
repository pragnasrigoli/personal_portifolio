import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_key_for_integration_tests_12345';
process.env.ADMIN_EMAIL = 'admin.test@example.com';
process.env.ADMIN_PASSWORD = 'StrongTestPassword123!';
process.env.ADMIN_NAME = 'Test Admin';

const { default: app } = await import('../app.js');
const { connectDB, disconnectDB } = await import('../config/db.js');
const { seedAdminFromEnv, seedPublicDataIfEmpty } = await import('../services/seedService.js');

let mongoServer;
let adminToken;
let createdProjectId;

describe('Portfolio Full-Stack API Integration Tests', () => {
  before(async () => {
    mongoServer = await MongoMemoryServer.create({
      instance: {
        launchTimeout: 60000,
      },
    });
    const uri = mongoServer.getUri();
    await connectDB(uri);
    await seedPublicDataIfEmpty();
    await seedAdminFromEnv();
  });

  after(async () => {
    await disconnectDB();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it('GET /api/health returns healthy status', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, 'ok');
  });

  it('GET /api/portfolio returns seeded portfolio info', async () => {
    const res = await request(app).get('/api/portfolio');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.name);
    assert.ok(Array.isArray(res.body.data.skills));
    assert.equal(res.body.data.skills.length, 5);
  });

  it('GET /api/projects returns at least 3 seeded projects and supports search/filter', async () => {
    const allRes = await request(app).get('/api/projects');
    assert.equal(allRes.status, 200);
    assert.ok(allRes.body.data.length >= 3);

    const filteredRes = await request(app).get('/api/projects?technology=PostgreSQL');
    assert.equal(filteredRes.status, 200);
    assert.ok(filteredRes.body.data.length >= 1);

    const searchRes = await request(app).get('/api/projects?search=CloudPulse');
    assert.equal(searchRes.status, 200);
    assert.equal(searchRes.body.data.length, 1);
  });

  it('Rejects unauthenticated access to protected admin routes', async () => {
    const projectRes = await request(app).post('/api/projects').send({ title: 'Unauthorized' });
    assert.equal(projectRes.status, 401);

    const contactRes = await request(app).get('/api/contact');
    assert.equal(contactRes.status, 401);

    const portfolioRes = await request(app).put('/api/portfolio').send({ name: 'Hacker' });
    assert.equal(portfolioRes.status, 401);
  });

  it('POST /api/auth/login authenticates valid admin and rejects invalid password', async () => {
    const badRes = await request(app).post('/api/auth/login').send({
      email: process.env.ADMIN_EMAIL,
      password: 'WrongPassword123',
    });
    assert.equal(badRes.status, 401);

    const okRes = await request(app).post('/api/auth/login').send({
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    });
    assert.equal(okRes.status, 200);
    assert.equal(okRes.body.success, true);
    assert.ok(okRes.body.token);
    adminToken = okRes.body.token;

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.admin.email, process.env.ADMIN_EMAIL);
  });

  it('CRUD /api/projects works end-to-end with admin JWT', async () => {
    const createRes = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Test Distributed Logger',
        description: 'A real-time distributed logging pipeline built for testing CRUD endpoints.',
        technologies: ['Node.js', 'MongoDB', 'React.js'],
        category: 'Backend',
        featured: false,
      });

    assert.equal(createRes.status, 201);
    createdProjectId = createRes.body.data._id;

    const getOneRes = await request(app).get(`/api/projects/${createdProjectId}`);
    assert.equal(getOneRes.status, 200);
    assert.equal(getOneRes.body.data.title, 'Test Distributed Logger');

    const updateRes = await request(app)
      .put(`/api/projects/${createdProjectId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Updated Distributed Logger', featured: true });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.body.data.title, 'Updated Distributed Logger');
    assert.equal(updateRes.body.data.featured, true);

    const deleteRes = await request(app)
      .delete(`/api/projects/${createdProjectId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(deleteRes.status, 200);
  });

  it('POST /api/contact validates, sanitizes, stores messages, and GET /api/contact retrieves them', async () => {
    const invalidRes = await request(app).post('/api/contact').send({
      name: 'A',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'Short',
    });
    assert.equal(invalidRes.status, 400);

    const validRes = await request(app).post('/api/contact').send({
      name: 'Jane Recruiter',
      email: 'jane@example.com',
      subject: 'Senior Full-Stack Role',
      message: '<script>alert(1)</script>We loved your portfolio and would like to schedule an interview.',
    });
    assert.equal(validRes.status, 201);
    assert.equal(validRes.body.success, true);

    const listRes = await request(app)
      .get('/api/contact')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.data.length, 1);
    assert.equal(listRes.body.data[0].email, 'jane@example.com');
    assert.ok(!listRes.body.data[0].message.includes('<script>'));
  });

  it('PUT /api/portfolio updates portfolio info when authenticated', async () => {
    const res = await request(app)
      .put('/api/portfolio')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Alex Developer',
        location: 'San Francisco, CA',
      });

    assert.equal(res.status, 200);
    assert.equal(res.body.data.name, 'Alex Developer');
    assert.equal(res.body.data.location, 'San Francisco, CA');
  });
});
