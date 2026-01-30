const express = require('express');
const AuthController = require('../controllers/authController');

const router = express.Router();
const authController = new AuthController();

const setUserRoutes = (app) => {
    router.post('/login', (req, res) => authController.login(req, res));
    router.post('/register', (req, res) => authController.register(req, res));

    app.use('/api', router);
};

module.exports = setUserRoutes;