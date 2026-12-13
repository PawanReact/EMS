
package com.example.exampleSpring.controller;

import com.example.exampleSpring.entity.User;
import com.example.exampleSpring.service.AuthService;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Open Login Page
    @GetMapping("/login")
    public String loginPage() {
        return "login";
    }

    // Open Registration Page
    @GetMapping("/register")
    public String registerPage() {
        return "register";
    }

    // Register User

    @PostMapping("/api/auth/register")
    public String registerUser(
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam String password,
            Model model) {

        try {
            User user = new User();

            user.setName(name);
            user.setEmail(email);
            user.setPassword(password);

            authService.registerUser(user);

            model.addAttribute(
                    "success",
                    "Registration successful! Please login."
            );

            return "redirect:/login?registered";

        } catch (RuntimeException e) {

            model.addAttribute("error", e.getMessage());

            return "register";
        }
    }

}
