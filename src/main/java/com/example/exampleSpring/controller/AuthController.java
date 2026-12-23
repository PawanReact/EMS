package com.example.exampleSpring.controller;

import com.example.exampleSpring.dto.RegistrationRequestDTO;
import com.example.exampleSpring.entity.User;
import com.example.exampleSpring.repository.UserRepository;
import com.example.exampleSpring.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final UserRepository userRepository;

    public AuthController(
            AuthService authService,
            UserRepository userRepository) {

        this.authService = authService;
        this.userRepository = userRepository;
    }

    // Register New User
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(
            @Valid @RequestBody RegistrationRequestDTO request) {

        try {

            User savedUser = authService.registerUser(request);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(Map.of(
                            "message", "Registration successful",
                            "id", savedUser.getId(),
                            "name", savedUser.getName(),
                            "email", savedUser.getEmail()
                    ));

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(Map.of(
                            "message", e.getMessage()
                    ));
        }
    }

    // Get Current Logged-in User
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(
            Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated() ||
                "anonymousUser".equals(authentication.getPrincipal())) {

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "message", "User is not authenticated"
                    ));
        }

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return ResponseEntity.ok(
                Map.of(
                        "id", user.getId(),
                        "name", user.getName(),
                        "email", user.getEmail(),
                        "role", user.getRole(),
                        "authenticated", true
                )
        );
    }

    // Check Authentication Status
    @GetMapping("/status")
    public ResponseEntity<?> checkAuthStatus(
            Authentication authentication) {

        boolean authenticated =
                authentication != null &&
                        authentication.isAuthenticated() &&
                        !"anonymousUser".equals(
                                authentication.getPrincipal()
                        );

        return ResponseEntity.ok(
                Map.of(
                        "authenticated", authenticated
                )
        );
    }
}
