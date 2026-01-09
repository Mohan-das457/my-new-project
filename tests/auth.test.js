const request = require('supertest');
const app = require('../server'); // Assuming server.js exports the Express app
const UserModel = require('../models/userModel');

describe('Authentication Tests', () => {
    beforeAll(async () => {
        // Setup code to run before tests, e.g., connecting to the database
    });

    afterAll(async () => {
        // Cleanup code to run after tests, e.g., closing the database connection
    });

    test('User can register', async () => {
        const response = await request(app)
            .post('/api/register') // Adjust the route as necessary
            .send({
                username: 'testuser',
                password: 'testpassword'
            });
        
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('token');
    });

    test('User can login', async () => {
        const response = await request(app)
            .post('/api/login') // Adjust the route as necessary
            .send({
                username: 'testuser',
                password: 'testpassword'
            });
        
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('token');
    });

    test('Login fails with wrong password', async () => {
        const response = await request(app)
            .post('/api/login') // Adjust the route as necessary
            .send({
                username: 'testuser',
                password: 'wrongpassword'
            });
        
        expect(response.status).toBe(401);
        expect(response.body).toHaveProperty('message', 'Invalid credentials');
    });
});