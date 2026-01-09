# Attendance Backend

## Overview
This project is an attendance management backend application built with Node.js. It provides functionalities for user authentication, including login and registration, and manages user attendance records.

## Project Structure
```
attendance-backend
├── server.js
├── package.json
├── controllers
│   └── authController.js
├── routes
│   └── userRoutes.js
├── models
│   └── userModel.js
├── middleware
│   └── authMiddleware.js
├── config
│   └── db.js
├── tests
│   └── auth.test.js
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd attendance-backend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
1. Start the server:
   ```
   node server.js
   ```
2. The server will run on `http://localhost:3000`.

## API Endpoints
- **POST /api/login**: Authenticate a user and return a token.
- **POST /api/register**: Register a new user.

## Testing
To run the tests, use the following command:
```
npm test
```

## License
This project is licensed under the MIT License.