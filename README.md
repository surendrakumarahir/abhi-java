# Bookshop Website - Login System

This is a complete login system for a bookshop website with a Node.js API backend and a beautiful frontend.

## Features

- ✅ Login page with sample credentials
- ✅ Signup functionality
- ✅ RESTful API for authentication
- ✅ Dashboard page with user information
- ✅ Token-based authentication
- ✅ Responsive design

## Sample Login Credentials

You can use any of these credentials to login:

1. **Admin User**
   - Email: `admin@bookshop.com`
   - Password: `admin123`

2. **John Doe**
   - Email: `john@bookshop.com`
   - Password: `john123`

3. **Jane Smith**
   - Email: `jane@bookshop.com`
   - Password: `jane123`

4. **Book Lover**
   - Email: `booklover@bookshop.com`
   - Password: `books123`

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the API Server

```bash
npm start
```

The server will start on `http://localhost:3000`

### 3. Open the Login Page

Open `login.html` in your web browser. You can:
- Double-click the file to open it
- Or use a local server like Live Server in VS Code

## API Endpoints

### POST /api/login
Login endpoint that accepts email/username and password.

**Request:**
```json
{
  "email": "admin@bookshop.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "token_1_1234567890",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@bookshop.com",
    "name": "Admin User"
  }
}
```

### POST /api/signup
Create a new user account.

**Request:**
```json
{
  "name": "New User",
  "email": "newuser@bookshop.com",
  "username": "newuser",
  "password": "password123"
}
```

### GET /api/user
Get current user information (requires authentication token).

### GET /api/health
Health check endpoint.

## Project Structure

```
.
├── login.html          # Login and signup page
├── dashboard.html      # User dashboard after login
├── server.js           # Node.js Express API server
├── package.json        # Node.js dependencies
└── README.md          # This file
```

## How It Works

1. User enters credentials on `login.html`
2. Frontend sends POST request to `/api/login`
3. Server validates credentials against sample user database
4. If valid, server returns a token and user data
5. Frontend stores token in localStorage
6. User is redirected to `dashboard.html`
7. Dashboard displays user information and stats

## Development

For development with auto-reload, use:

```bash
npm run dev
```

(Requires nodemon to be installed)

## Notes

- This is a demo application with in-memory user storage
- In production, use a real database (MongoDB, PostgreSQL, etc.)
- Use JWT tokens instead of simple token strings
- Implement proper password hashing (bcrypt)
- Add rate limiting and security measures

