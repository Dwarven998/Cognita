# Spring Boot Backend Setup Guide

This guide will help you set up a Spring Boot backend for the Cognita authentication system.

## Project Structure

```
src/
├── main/
│   ├── java/
│   │   └── com/cognita/
│   │       ├── controller/
│   │       │   └── AuthController.java
│   │       ├── service/
│   │       │   ├── AuthService.java
│   │       │   └── UserService.java
│   │       ├── model/
│   │       │   ├── User.java
│   │       │   ├── LoginRequest.java
│   │       │   ├── RegisterRequest.java
│   │       │   └── AuthResponse.java
│   │       ├── repository/
│   │       │   └── UserRepository.java
│   │       ├── security/
│   │       │   ├── JwtTokenProvider.java
│   │       │   └── JwtAuthenticationFilter.java
│   │       └── CognitaApplication.java
│   └── resources/
│       └── application.properties
```

## Dependencies (pom.xml)

Add these dependencies to your `pom.xml`:

```xml
<!-- Spring Web -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>

<!-- Spring Data JPA -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>

<!-- Spring Security -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>

<!-- JWT Library -->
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

<!-- MySQL Driver (or use H2 for development) -->
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>

<!-- Lombok (Optional, for reducing boilerplate) -->
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <optional>true</optional>
</dependency>

<!-- Validation -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

## Application Properties (application.properties)

```properties
# Server Configuration
server.port=8080
server.servlet.context-path=/

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/cognita_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# JWT Configuration
jwt.secret=your_secret_key_here_minimum_256_bits_for_security
jwt.expiration=86400000

# CORS Configuration
cors.allowed-origins=http://localhost:3000
cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
cors.allowed-headers=*
cors.max-age=3600
```

## Database Schema

```sql
CREATE DATABASE cognita_db;
USE cognita_db;

CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE INDEX idx_email ON users(email);
```

## API Endpoints

### 1. Login
- **URL**: `/api/auth/login`
- **Method**: POST
- **Request Body**:
```json
{
  "email": "student@cognita.com",
  "password": "Password123!"
}
```
- **Response** (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "student@cognita.com",
    "fullName": "John Doe"
  }
}
```
- **Error Response** (401/400):
```json
{
  "message": "Invalid credentials",
  "errors": {}
}
```

### 2. Register
- **URL**: `/api/auth/register`
- **Method**: POST
- **Request Body**:
```json
{
  "fullName": "John Doe",
  "email": "john@cognita.com",
  "password": "Password123!",
  "confirmPassword": "Password123!"
}
```
- **Response** (201 Created):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "john@cognita.com",
    "fullName": "John Doe"
  }
}
```
- **Error Response** (400 Bad Request):
```json
{
  "message": "Email already exists",
  "errors": {
    "email": "This email is already registered"
  }
}
```

## Key Features

1. **JWT Authentication**: Secure token-based authentication
2. **Password Hashing**: Bcrypt password encryption
3. **CORS Configuration**: Allow requests from React frontend
4. **Input Validation**: Request validation for security
5. **Error Handling**: Comprehensive error messages
6. **Database Integration**: User data persistence

## Testing the API

Use Postman or curl:

```bash
# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@cognita.com","password":"Password123!"}'

# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"John Doe","email":"john@cognita.com","password":"Password123!","confirmPassword":"Password123!"}'
```

## Next Steps

1. Create the Spring Boot project using Spring Initializr
2. Set up the database and configure the connection
3. Implement the User model and Repository
4. Create the AuthService with login/register logic
5. Create the AuthController with the endpoints
6. Configure JWT security
7. Test with the React frontend

## Common Issues

### CORS Errors
Make sure your backend is configured to accept requests from `http://localhost:3000`

### JWT Token Invalid
- Check that the JWT secret matches between frontend and backend
- Verify the token hasn't expired
- Ensure the Authorization header format is `Bearer {token}`

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in application.properties
- Ensure the database exists

## Security Considerations

1. Always use HTTPS in production
2. Store JWT secret in environment variables, not in code
3. Implement refresh token mechanism for long sessions
4. Add rate limiting to prevent brute force attacks
5. Log authentication attempts
6. Validate all user inputs
7. Use strong password requirements
