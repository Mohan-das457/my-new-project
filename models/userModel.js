class UserModel {
    constructor(db) {
        this.db = db;
        this.tableName = 'users';
    }

    async createUser(userData) {
        const { username, password } = userData;
        const query = `INSERT INTO ${this.tableName} (username, password) VALUES (?, ?)`;
        const result = await this.db.run(query, [username, password]);
        return result.lastID;
    }

    async findUserByUsername(username) {
        const query = `SELECT * FROM ${this.tableName} WHERE username = ?`;
        const user = await this.db.get(query, [username]);
        return user;
    }

    async getUserById(userId) {
        const query = `SELECT * FROM ${this.tableName} WHERE id = ?`;
        const user = await this.db.get(query, [userId]);
        return user;
    }
}

module.exports = UserModel;