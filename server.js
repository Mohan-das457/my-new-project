const express = require('express');
const { connectDB } = require('./config/db');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Connect to database
connectDB();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json());

// Routes
userRoutes(app);

// Export app for testing
module.exports = app;

// Start the server only if not in test mode
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}