const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');

class AuthController {
    constructor() {
        this.userModel = new UserModel();
    }

    async login(req, res) {
        const { email, password } = req.body;

        try {
            const user = await this.userModel.findByEmail(email);
            if (!user) {
                return res.status(401).json({ message: 'Invalid email or password' });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid email or password' });
            }

            const token = this.generateToken(user);
            return res.status(200).json({ token, user: { id: user._id, email: user.email } });
        } catch (error) {
            console.error('Login error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    async register(req, res) {
        const { email, password } = req.body;

        try {
            const existingUser = await this.userModel.findByEmail(email);
            if (existingUser) {
                return res.status(400).json({ message: 'User already exists' });
            }

            const user = await this.userModel.createUser({ email, password });
            const token = this.generateToken(user);
            return res.status(201).json({ token, user: { id: user._id, email: user.email } });
        } catch (error) {
            console.error('Registration error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    generateToken(user) {
        const secret = process.env.JWT_SECRET || 'your-secret-key';
        return jwt.sign({ userId: user._id, email: user.email }, secret, { expiresIn: '24h' });
    }
}

module.exports = AuthController;