// File: src/main/java/com/cognita/service/AuthService.java
package com.cognita.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.cognita.dto.AuthResponse;
import com.cognita.dto.UserDTO;
import com.cognita.model.User;
import com.cognita.repository.UserRepository;
import com.cognita.security.JwtTokenProvider;

import java.util.Optional;
import java.util.UUID;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    /**
     * Login user with email and password
     */
    public AuthResponse login(String email, String password) {
        // Find user by email
        Optional<User> userOptional = userRepository.findByEmail(email);
        
        if (!userOptional.isPresent()) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        User user = userOptional.get();

        // Verify password
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        // Generate JWT token
        String token = jwtTokenProvider.generateToken(user.getId(), user.getEmail());

        // Return response
        return new AuthResponse(
                token,
                new UserDTO(
                        user.getId(),
                        user.getEmail(),
                        user.getFullName()
                )
        );
    }

    /**
     * Register a new user
     */
    public AuthResponse register(String fullName, String email, String password) {
        // Check if email already exists
        if (userRepository.findByEmail(email).isPresent()) {
            throw new IllegalArgumentException("Email already registered");
        }

        // Validate input
        if (fullName == null || fullName.trim().isEmpty()) {
            throw new IllegalArgumentException("Full name is required");
        }
        if (password == null || password.length() < 8) {
            throw new IllegalArgumentException("Password must be at least 8 characters");
        }

        // Create new user
        User user = new User();
        user.setId(UUID.randomUUID().toString());
        user.setFullName(fullName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));

        // Save user to database
        userRepository.save(user);

        // Generate JWT token
        String token = jwtTokenProvider.generateToken(user.getId(), user.getEmail());

        // Return response
        return new AuthResponse(
                token,
                new UserDTO(
                        user.getId(),
                        user.getEmail(),
                        user.getFullName()
                )
        );
    }

    /**
     * Verify JWT token
     */
    public boolean verifyToken(String token) {
        try {
            return jwtTokenProvider.validateToken(token);
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Get user by ID
     */
    public Optional<User> getUserById(String userId) {
        return userRepository.findById(userId);
    }
}
