class AuthController {
    constructor(userModel) {
        this.userModel = userModel;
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

            // Generate and return a token (implementation not shown)
            const token = this.generateToken(user);
            return res.status(200).json({ token });
        } catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    }

    generateToken(user) {
        // Implementation for generating a token (e.g., using jsonwebtoken)
    }
}

export default AuthController;