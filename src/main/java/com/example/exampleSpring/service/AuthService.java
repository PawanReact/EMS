package com.example.exampleSpring.service;
import com.example.exampleSpring.dto.RegistrationRequestDTO;
import com.example.exampleSpring.entity.User;

public interface AuthService {

    User registerUser(RegistrationRequestDTO request);

}
