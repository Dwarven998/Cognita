# Cognita API Integration Guide

This guide explains how your React frontend integrates with the Spring Boot backend for authentication.

## Overview

The React application uses:
- **axios**: For making HTTP requests to the backend
- **React Router**: For navigation between pages
- **Context API**: For managing authentication state globally
- **JWT Tokens**: For securing API requests

## File Structure

```
src/
├── services/
│   ├── api.ts              # Axios configuration with interceptors
│   └── authService.ts      # Authentication API calls
├── context/
│   └── AuthContext.tsx     # Global auth state management
├── Components/
│   └── ProtectedRoute.tsx  # Route protection wrapper
├── pages/
│   ├── AuthPage.tsx        # Login & Register combined page
│   └── Dashboard.tsx       # Protected dashboard page
└── App.tsx                 # Main routing configuration
```

## How It Works

### 1. API Service Layer (`src/services/api.ts`)

The base API configuration that:
- Creates an axios instance pointing to your backend URL
- Automatically adds JWT token to all requests via interceptors
- Stores the URL in environment variables (`.env`)

```typescript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### 2. Authentication Service (`src/services/authService.ts`)

Provides functions to:
- `login(email, password)` - Login user
- `register(fullName, email, password, confirmPassword)` - Register user
- `getCurrentUser()` - Get stored user from localStorage
- `getToken()` - Get stored JWT token
- `logout()` - Clear stored credentials

**Important**: The response from your backend must match this format:
```typescript
{
  token: "jwt_token_here",
  user: {
    id: "user_id",
    email: "user@example.com",
    fullName: "User Name"
  }
}
```

### 3. Authentication Context (`src/context/AuthContext.tsx`)

Manages global auth state and provides:
- `user` - Current logged-in user
- `token` - JWT token
- `isLoading` - Loading state
- `login()` - Login function
- `register()` - Register function  
- `logout()` - Logout function

Usage in components:
```typescript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, login, logout } = useAuth();
  
  // Use auth data
}
```

### 4. Protected Routes (`src/Components/ProtectedRoute.tsx`)

Wraps components to prevent unauthorized access:
```typescript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

If user is not authenticated, they're redirected to `/login`.

### 5. Auth Page (`src/pages/AuthPage.tsx`)

Contains both Login and Register forms that:
- Validate input on the frontend
- Call `authService.login()` or `authService.register()`
- Display error messages from the backend
- Redirect to `/dashboard` on success

### 6. Dashboard (`src/pages/Dashboard.tsx`)

Protected page that:
- Shows user information
- Can only be accessed by authenticated users
- Provides logout functionality

## API Endpoints Expected

Your Spring Boot backend should provide these endpoints:

### POST `/api/auth/login`
**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "User Name"
  }
}
```

**Error Response (401/400):**
```json
{
  "message": "Invalid credentials",
  "errors": {}
}
```

### POST `/api/auth/register`
**Request:**
```json
{
  "fullName": "User Name",
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Success Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "User Name"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "message": "Email already exists",
  "errors": {
    "email": "This email is already registered"
  }
}
```

## Flow Diagram

```
User visits /login
    ↓
Enters credentials & clicks "Log in"
    ↓
LoginForm calls useAuth().login(email, password)
    ↓
authService.login() makes POST request to /api/auth/login
    ↓
Backend validates credentials & returns JWT token
    ↓
Token stored in localStorage
    ↓
Navigate to /dashboard
    ↓
ProtectedRoute checks for token
    ↓
Dashboard displays (token exists)
```

## Key API Request/Response Pattern

All requests after login include the JWT token:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

This is added automatically by the axios interceptor in `api.ts`.

## Error Handling

The forms display error messages from the backend response:

```typescript
catch (error: any) {
  const errorMessage = error.message || 'Default error message';
  setGlobalError(errorMessage);
}
```

Your backend error response structure:
```json
{
  "message": "User-friendly error message",
  "errors": {
    "fieldName": "Specific field error"
  }
}
```

## Configuration

### Change Backend URL

Edit `.env` file:
```properties
REACT_APP_API_URL=http://your-backend-url:8080
```

The app will use `http://localhost:8080` by default.

## Testing the Integration

1. **Start React frontend:**
   ```bash
   npm start
   ```
   Open http://localhost:3000

2. **Start Spring Boot backend:**
   ```bash
   mvn spring-boot:run
   ```
   Backend runs on http://localhost:8080

3. **Test Login:**
   - Go to login page
   - Enter correct credentials
   - Should navigate to dashboard

4. **Test Error Handling:**
   - Try invalid credentials
   - Should see error message

## Common Issues

### "Cannot reach backend" or CORS errors
- Check backend is running on http://localhost:8080
- Verify CORS is enabled in Spring Security configuration
- Check `@CrossOrigin` annotation in controller

### Token not being sent
- Open browser DevTools
- Go to Application → LocalStorage
- Check if 'token' key exists
- Verify Authorization header in Network requests

### Redirect loops
- Check if token is valid
- Verify backend is validating tokens
- Check ProtectedRoute component logic

### Password not matching error
- Frontend validates password match before sending
- Check password strength requirements (8+ characters)
- Verify Spring Boot also validates

## Next Steps

1. Implement the Spring Boot backend using the provided sample files
2. Update `.env` with your backend URL
3. Test login/register flows
4. Add additional endpoints as needed
5. Implement protected API endpoints (not just auth)

## Additional Features to Add

- [ ] Refresh token mechanism
- [ ] Remember me functionality  
- [ ] Password reset endpoint
- [ ] Email verification
- [ ] 2FA (Two-Factor Authentication)
- [ ] User profile update endpoint
- [ ] Change password endpoint
- [ ] Delete account endpoint

Refer to `BACKEND_SETUP.md` for detailed backend implementation instructions.
