package com.example.jobportal.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // React must send the key "name"
    @NotBlank(message = "Name is required")
    private String name;

    // React must send the key "email"
    @Column(unique = true, nullable = false)
    @Email(message = "Enter a valid email")
    @NotBlank(message = "Email is required")
    private String email;

    // React must send the key "password"
    @NotBlank(message = "Password is required")
    private String password;

    // React must send the key "role" (ADMIN or JOB_SEEKER)
    @NotBlank(message = "Role is required")
    private String role; 

    // REQUIRED: Default constructor for Hibernate
    public User() {}

    // Constructor with fields (Optional but helpful)
    public User(String name, String email, String password, String role) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }

    // --- GETTERS AND SETTERS (Do not change these names) ---
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}