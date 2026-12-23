package com.example.exampleSpring.service;

import com.example.exampleSpring.dto.RegistrationRequestDTO;
import com.example.exampleSpring.entity.User;
import com.example.exampleSpring.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthServiceImpl(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public User registerUser(RegistrationRequestDTO request) {

        // Step 1: Normalize Email
        String email = request.getEmail()
                .trim()
                .toLowerCase();

        // Step 2: Check Duplicate Email
        if (userRepository.existsByEmail(email)) {

            throw new IllegalArgumentException(
                    "Email already registered!"
            );
        }

        // Step 3: Create New User
        User user = new User();

        user.setName(request.getName().trim());
        user.setEmail(email);

        // Step 4: Encrypt Password
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        // Step 5: Set Additional Details
        user.setMobile(request.getMobile());
        user.setAddress(request.getAddress());
        user.setCity(request.getCity());
        user.setState(request.getState());
        user.setZip(request.getZip());

        // Step 6: Assign Default Role
        user.setRole("ROLE_USER");

        // Step 7: Save User
        return userRepository.save(user);
    }
}
