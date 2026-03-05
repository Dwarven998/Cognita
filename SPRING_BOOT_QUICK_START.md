# Spring Boot Backend Implementation Summary

This file provides a quick reference for implementing the backend to work with the React frontend.

## Quick Start

### 1. Create Spring Boot Project

Use Spring Initializr (https://start.spring.io/):
- Project: Maven Project
- Language: Java
- Spring Boot: 2.7.x or 3.x
- Package: JAR
- Java: 11 or 17

**Dependencies to add:**
```
spring-boot-starter-web
spring-boot-starter-data-jpa
spring-boot-starter-security
spring-boot-starter-validation
mysql-connector-java (or h2-database for dev)
jjwt (JWT library - add separately)
```

### 2. Database Setup

Create database:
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
```

### 3. Configuration Files

**application.properties:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/cognita_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false

jwt.secret=your_secret_key_minimum_256_bits_for_security_change_this_in_production
jwt.expiration=86400000

server.port=8080
```

**pom.xml JWT Dependency:**
```xml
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
```

### 4. Implementation Checklist

- [x] User Entity Model
- [x] UserRepository (Spring Data JPA)
- [x] DTOs (LoginRequest, RegisterRequest, AuthResponse, UserDTO)
- [x] JwtTokenProvider (Generate & Validate JWT)
- [x] AuthService (Login & Register Logic)
- [x] AuthController (API Endpoints)
- [x] SecurityConfig (Spring Security, CORS, JWT)
- [ ] Main Application Class
- [ ] Exception Handler (Optional but recommended)

### 5. Code Structure

```
com/
└── cognita/
    ├── CognitaApplication.java          [Main Class]
    ├── controller/
    │   └── AuthController.java          [See SAMPLE_AuthController.java]
    ├── service/
    │   ├── AuthService.java             [See SAMPLE_AuthService.java]
    │   └── UserService.java             [Optional]
    ├── model/
    │   └── User.java                    [See SAMPLE_User.java]
    ├── repository/
    │   └── UserRepository.java          [See SAMPLE_UserRepository.java]
    ├── dto/
    │   ├── LoginRequest.java
    │   ├── RegisterRequest.java
    │   ├── AuthResponse.java
    │   └── UserDTO.java                 [See SAMPLE_DTOs.java]
    ├── security/
    │   └── JwtTokenProvider.java        [See SAMPLE_JwtTokenProvider.java]
    └── config/
        └── SecurityConfig.java          [See SAMPLE_SecurityConfig.java]
```

### 6. Essential Code Files

The following files are included with sample implementations:
1. `SAMPLE_AuthController.java` - API endpoints
2. `SAMPLE_AuthService.java` - Authentication logic
3. `SAMPLE_User.java` - Entity model
4. `SAMPLE_DTOs.java` - Request/Response objects
5. `SAMPLE_JwtTokenProvider.java` - JWT handling
6. `SAMPLE_UserRepository.java` - Database queries
7. `SAMPLE_SecurityConfig.java` - Spring Security setup

Simply copy these files to your project structure and rename them (remove SAMPLE_ prefix).

### 7. Main Application Class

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

### 8. Testing the Backend

**Using cURL:**

Login:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@cognita.com",
    "password": "Password123!"
  }'
```

Register:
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

**Using Postman:**
1. Import the endpoints
2. Set `Content-Type: application/json`
3. Copy request bodies from above
4. Send requests

### 9. Integration with React

Once backend is running on `http://localhost:8080`:

1. React app is on `http://localhost:3000`
2. React makes requests to `http://localhost:8080/api/auth/*`
3. Backend responds with JWT token
4. React stores token in `localStorage`
5. All subsequent requests include `Authorization: Bearer {token}` header

### 10. Expected Flow

```
React Frontend                      Spring Boot Backend
        |                                   |
        |--- POST /api/auth/login ------→  |
        |  (email, password)                 |
        |                            [Validate credentials]
        |                            [Generate JWT token]
        |← (token, user data) -------       |
        |                                   |
        | [Store token in localStorage]     |
        |                                   |
        |--- GET /api/protected --------→  |
        |  (with Authorization header)      |
        |                            [Validate JWT token]
        |← (protected data) ---------       |
        |                                   |
```

## Common Implementation Mistakes

1. **Wrong Password Encoding**
   - ✗ Storing passwords as plain text
   - ✓ Use `BCryptPasswordEncoder`

2. **Missing CORS Configuration**
   - ✗ Will get CORS errors from React
   - ✓ Enable CORS for `http://localhost:3000`

3. **Response Format Mismatch**
   - ✗ Returning different JSON structure than React expects
   - ✓ Match exact format: `{token, user: {id, email, fullName}}`

4. **Token Not in Bearer Format**
   - ✗ Sending token without "Bearer " prefix
   - ✓ Use format: `Authorization: Bearer <token>`

5. **Expiration Not Set**
   - ✗ Tokens that never expire
   - ✓ Set `jwt.expiration` in properties

6. **Error Response Format**
   - ✗ Returning HTML error pages
   - ✓ Return JSON: `{message, errors}`

## Production Considerations

1. **Change JWT Secret**
   - Generate a strong random key
   - Store in environment variable, not in code

2. **Use HTTPS**
   - Never send tokens over HTTP in production

3. **Add Refresh Tokens**
   - Implement token refresh mechanism
   - Short-lived access tokens (15 min)
   - Longer-lived refresh tokens (7 days)

4. **Rate Limiting**
   - Prevent brute force attacks
   - Limit login attempts

5. **Logging & Monitoring**
   - Log authentication attempts
   - Monitor for suspicious activity

6. **Input Validation**
   - Validate all inputs
   - Check email format
   - Enforce password requirements

## Deployment

For production deployment:
1. Use property files or environment variables for sensitive data
2. Configure proper CORS origins (not localhost)
3. Use HTTPS/SSL certificates
4. Set up database backups
5. Enable monitoring and logging
6. Implement rate limiting
7. Add security headers

## Support Files

All sample code files are in the project root:
- BACKEND_SETUP.md - Detailed setup instructions
- FRONTEND_API_INTEGRATION.md - How frontend uses the API
- SAMPLE_*.java - Code templates for each component

Copy these files and adapt them to your project structure.
