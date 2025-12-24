package com.example.jobportal.controller;

import com.example.jobportal.entity.User;
import com.example.jobportal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        try {
            // Ensure the role is saved exactly as the frontend expects
            if (user.getRole() == null || user.getRole().isEmpty()) {
                user.setRole("JOB_SEEKER");
            }
            User savedUser = userService.saveUser(user);
            savedUser.setPassword(null); 
            return ResponseEntity.ok(savedUser);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Registration failed: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> loginRequest) {
        String email = loginRequest.get("email");
        String password = loginRequest.get("password");

        User authenticatedUser = userService.login(email, password);

        if (authenticatedUser != null) {
            Map<String, Object> response = new HashMap<>();
            authenticatedUser.setPassword(null); 
            
            // 1. Send the user object
            response.put("user", authenticatedUser);
            
            // 2. CRITICAL FIX: Send a token key
            // App.js looks for 'res.data.token'. Without this, you get 403 errors.
            response.put("token", "dummy-jwt-token-for-development"); 
            
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(401).body("Invalid email or password");
        }
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }
}