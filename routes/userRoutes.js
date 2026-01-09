const express = require('express');
const AuthController = require('../controllers/authController');

const router = express.Router();
const authController = new AuthController();

const setUserRoutes = (app) => {
    router.post('/login', authController.login);
    router.post('/register', authController.register);

    app.use('/api/users', router);
};

module.exports = setUserRoutes;