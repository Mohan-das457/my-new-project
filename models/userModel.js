const bcrypt = require('bcrypt');

// Simple in-memory user storage
const users = [];

class UserModel {
    constructor() {
        this.users = users;
    }

    async createUser(userData) {
        const { email, password } = userData;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = {
            _id: Date.now().toString(),
            email,
            password: hashedPassword,
            createdAt: new Date()
        };
        this.users.push(user);
        return user;
    }

    async findByEmail(email) {
        return this.users.find(user => user.email === email);
    }

    async getUserById(userId) {
        return this.users.find(user => user._id === userId);
    }
}

module.exports = UserModel;