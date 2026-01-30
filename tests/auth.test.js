const request = require('supertest');
const app = require('../server');

describe('Authentication Tests', () => {
    test('User can register', async () => {
        const response = await request(app)
            .post('/api/register')
            .send({
                email: 'test@example.com',
                password: 'testpassword'
            });
        
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('token');
    });

    test('User can login', async () => {
        const response = await request(app)
            .post('/api/login')
            .send({
                email: 'test@example.com',
                password: 'testpassword'
            });
        
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('token');
    });

    test('Login fails with wrong password', async () => {
        const response = await request(app)
            .post('/api/login')
            .send({
                email: 'test@example.com',
                password: 'wrongpassword'
            });
        
        expect(response.status).toBe(401);
        expect(response.body).toHaveProperty('message', 'Invalid email or password');
    });
});