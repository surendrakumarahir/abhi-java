const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static files

// Sample users database (in production, use a real database)
const users = [
    {
        id: 1,
        username: 'admin',
        email: 'admin@bookshop.com',
        password: 'admin123',
        name: 'Admin User'
    },
    {
        id: 2,
        username: 'john_doe',
        email: 'john@bookshop.com',
        password: 'john123',
        name: 'John Doe'
    },
    {
        id: 3,
        username: 'jane_smith',
        email: 'jane@bookshop.com',
        password: 'jane123',
        name: 'Jane Smith'
    },
    {
        id: 4,
        username: 'booklover',
        email: 'booklover@bookshop.com',
        password: 'books123',
        name: 'Book Lover'
    }
];

// Login API endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Email and password are required'
        });
    }

    // Find user by email or username
    const user = users.find(u => 
        u.email === email || u.username === email
    );

    // Check if user exists and password matches
    if (!user || user.password !== password) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email/username or password'
        });
    }

    // Generate a simple token (in production, use JWT)
    const token = `token_${user.id}_${Date.now()}`;

    // Return success response with user data
    res.json({
        success: true,
        message: 'Login successful',
        token: token,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            name: user.name
        }
    });
});

// Signup API endpoint
app.post('/api/signup', (req, res) => {
    const { name, email, username, password } = req.body;

    // Validate input
    if (!name || !email || !username || !password) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required'
        });
    }

    // Check if user already exists
    const existingUser = users.find(u => 
        u.email === email || u.username === username
    );

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: 'User with this email or username already exists'
        });
    }

    // Create new user
    const newUser = {
        id: users.length + 1,
        username: username,
        email: email,
        password: password,
        name: name
    };

    users.push(newUser);

    // Generate token
    const token = `token_${newUser.id}_${Date.now()}`;

    // Return success response
    res.status(201).json({
        success: true,
        message: 'Account created successfully',
        token: token,
        user: {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
            name: newUser.name
        }
    });
});

// Get user info endpoint (for protected routes)
app.get('/api/user', (req, res) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'No token provided'
        });
    }

    // Simple token validation (in production, use JWT verification)
    const tokenParts = token.split('_');
    if (tokenParts.length < 2) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token'
        });
    }

    const userId = parseInt(tokenParts[1]);
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'User not found'
        });
    }

    res.json({
        success: true,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            name: user.name
        }
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Bookshop API is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Bookshop API server is running on http://localhost:3000`);
    console.log(`📚 Sample login credentials:`);
    console.log(`   - Email: admin@bookshop.com | Password: admin123`);
    console.log(`   - Email: john@bookshop.com | Password: john123`);
    console.log(`   - Email: jane@bookshop.com | Password: jane123`);
    console.log(`   - Email: booklover@bookshop.com | Password: books123`);
});

