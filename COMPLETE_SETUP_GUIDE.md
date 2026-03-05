# Complete Backend + Frontend Setup Guide

This guide walks you through setting up the complete Cognita authentication system with React frontend and Spring Boot backend.

## Prerequisites

- Node.js (v14+)
- Java JDK (11 or 17)
- Maven (3.6+)
- MySQL (5.7+)
- A code editor (VS Code recommended)

## Part 1: React Frontend Setup (COMPLETED)

The React frontend is already configured with:
- ✅ API service layer (`src/services/api.ts`)
- ✅ Authentication service (`src/services/authService.ts`)
- ✅ Auth context for state management (`src/context/AuthContext.tsx`)
- ✅ Login & Register forms (`src/pages/AuthPage.tsx`)
- ✅ Protected dashboard page (`src/pages/Dashboard.tsx`)
- ✅ Route protection (`src/Components/ProtectedRoute.tsx`)
- ✅ React Router integration (`src/App.tsx`)

**Frontend is running on:** `http://localhost:3000`

### Frontend Environment Configuration

File: `.env`
```properties
REACT_APP_API_URL=http://localhost:8080
```

Change the backend URL here if needed.

## Part 2: Spring Boot Backend Setup (TO DO)

Follow these steps to create your backend:

### Step 1: Create Spring Boot Project

1. Go to https://start.spring.io/
2. Fill in the form:
   - **Group:** com.cognita
   - **Artifact:** cognita-backend
   - **Name:** Cognita Backend
   - **Package name:** com.cognita
   - **Packaging:** JAR
   - **Java:** 17 (or your preferred version)

3. **Add Dependencies:**
   - Spring Web
   - Spring Data JPA
   - Spring Security
   - MySQL Driver (or H2 for development)
   - Validation

4. Click "Generate" to download the project

5. Extract and open in your IDE

### Step 2: Configure application.properties

Create/Edit: `src/main/resources/application.properties`

```properties
# Server
server.port=8080
server.servlet.context-path=/

# MySQL Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/cognita_db
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
spring.jpa.properties.hibernate.format_sql=true

# JWT
jwt.secret=your_super_secret_key_that_is_at_least_256_bits_long_change_in_production_12345678
jwt.expiration=86400000

# Logging
logging.level.root=INFO
logging.level.com.cognita=DEBUG
```

⚠️ **IMPORTANT:** Change `jwt.secret` to a long random string in production!

### Step 3: Add JWT Dependency

Edit `pom.xml` and add these dependencies:

```xml
<!-- JJWT for JWT handling -->
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.12.3</version>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-impl</artifactId>
    <version>0.12.3</version>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-jackson</artifactId>
    <version>0.12.3</version>
    <scope>runtime</scope>
</dependency>

<!-- Lombok (optional, reduces boilerplate) -->
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <optional>true</optional>
</dependency>
```

Then run: `mvn clean install`

### Step 4: Create Database

Open MySQL and run:

```sql
CREATE DATABASE cognita_db;
USE cognita_db;

CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);

-- Optional: Add test user
INSERT INTO users (id, full_name, email, password) VALUES 
('test-user-1', 'Test User', 'test@cognita.com', '$2a$10$slYQmyNdGzin7olVN3p5Be7DlH.PKZbv5H8KnzzVgXXbVxzy');
```

☝️ The password is a bcrypt hash of "Password123!" - you can generate your own hashes online.

### Step 5: Create Project Structure

Create these packages in `src/main/java/com/cognita/`:

```
com/cognita/
├── config/
├── controller/
├── dto/
├── model/
├── repository/
├── security/
├── service/
└── CognitaApplication.java
```

### Step 6: Copy Sample Code

The project includes sample implementation files:
1. `SAMPLE_User.java` → `src/main/java/com/cognita/model/User.java`
2. `SAMPLE_UserRepository.java` → `src/main/java/com/cognita/repository/UserRepository.java`
3. `SAMPLE_DTOs.java` → `src/main/java/com/cognita/dto/` (split into separate files)
4. `SAMPLE_JwtTokenProvider.java` → `src/main/java/com/cognita/security/JwtTokenProvider.java`
5. `SAMPLE_AuthService.java` → `src/main/java/com/cognita/service/AuthService.java`
6. `SAMPLE_AuthController.java` → `src/main/java/com/cognita/controller/AuthController.java`
7. `SAMPLE_SecurityConfig.java` → `src/main/java/com/cognita/config/SecurityConfig.java`

### Step 7: Create Main Application Class

File: `src/main/java/com/cognita/CognitaApplication.java`

```java
package com.cognita;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CognitaApplication {
    public static void main(String[] args) {
        SpringApplication.run(CognitaApplication.class, args);
    }
}
```

### Step 8: Start the Backend

```bash
cd cognita-backend
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

## Part 3: Testing the Integration

### Test 1: Register New User

**Open Postman or use cURL:**

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@cognita.com",
    "password": "Password123!",
    "confirmPassword": "Password123!"
  }'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "generated-uuid",
    "email": "john@cognita.com",
    "fullName": "John Doe"
  }
}
```

### Test 2: Login

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@cognita.com",
    "password": "Password123!"
  }'
```

### Test 3: Test in React App

1. Frontend is running at: `http://localhost:3000`
2. Click "Create an account"
3. Enter the same credentials from your test
4. Should register and redirect to dashboard
5. Click logout and try logging in

## Part 4: Project Architecture

```
Backend                           Frontend
(Spring Boot)                    (React)
    │                               │
    ├─ REST API Endpoints           ├─ AuthPage (Login/Register)
    │  └─ /api/auth/login           │
    │  └─ /api/auth/register        ├─ Dashboard (Protected)
    │  └─ /api/auth/verify          │
    │                               ├─ AuthContext (State)
    ├─ Security                     │
    │  └─ JWT Tokens                ├─ API Service (axios)
    │  └─ CORS                      │
    │                               ├─ Protected Routes
    ├─ Database                     │
    │  └─ User Table                └─ localStorage (Tokens)
    │
```

## Troubleshooting

### Issue: CORS Error
**Solution:** Ensure `@CrossOrigin` is on the controller and CORS is configured in SecurityConfig

### Issue: "Email already registered"
**Solution:** The user already exists in the database. Use a different email.

### Issue: "Invalid credentials"
**Solution:** Check that password is hashed with BCrypt in the database. Test with plain text first, then hash it.

### Issue: Token invalid after login
**Solution:** Check that `jwt.secret` in `application.properties` is long enough (256 bits minimum)

### Issue: React shows "Backend connection refused"
**Solution:** 
1. Check backend is running on port 8080
2. Check `.env` has correct `REACT_APP_API_URL`
3. Restart React dev server: `npm start`

### Issue: Database connection refused
**Solution:**
1. Check MySQL is running
2. Verify credentials in `application.properties`
3. Check database `cognita_db` exists

## Security Checklist

Before deployment:

- [ ] Change `jwt.secret` to a strong random value
- [ ] Change database password
- [ ] Update CORS origins from localhost to your domain
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Add input validation
- [ ] Add logging of authentication attempts
- [ ] Use environment variables for secrets
- [ ] Test with invalid inputs
- [ ] Test error handling
- [ ] Review error messages (don't expose internal errors)

## Next Steps

1. ✅ Frontend is ready to use
2. ⏳ Set up Spring Boot backend (follow Part 2)
3. ⏳ Configure database
4. ⏳ Test integration
5. ⏳ Add more endpoints for your app
6. ⏳ Deploy to production

## Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [JWT Introduction](https://jwt.io/)
- [Spring Security Guide](https://spring.io/projects/spring-security)
- [React Router Documentation](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)

## File Reference

All configuration and sample code files are in the project root:
- `BACKEND_SETUP.md` - Detailed backend setup
- `FRONTEND_API_INTEGRATION.md` - How frontend integrates with API
- `SPRING_BOOT_QUICK_START.md` - Quick reference for backend
- `SAMPLE_*.java` - Code templates for each component
- `.env` - Frontend environment variables
- `package.json` - Frontend dependencies

## Support

If you encounter issues:
1. Check the error message carefully
2. Review the relevant documentation file
3. Check database and backend logs
4. Verify all endpoints match the expected format
5. Test endpoints with Postman before React

Happy coding! 🚀
