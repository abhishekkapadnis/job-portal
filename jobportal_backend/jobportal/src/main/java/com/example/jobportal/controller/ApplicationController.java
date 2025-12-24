package com.example.jobportal.controller;

import com.example.jobportal.entity.Application;
import com.example.jobportal.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:3000") // Allows React to connect
public class ApplicationController {

    @Autowired 
    private ApplicationService applicationService;

    // GET all applications (Admin uses this)
    @GetMapping
    public List<Application> getAllApplications() {
        return applicationService.getAllApplications();
    }

    // POST a new application (Job Seeker uses this)
    @PostMapping("/apply")
    public ResponseEntity<?> applyForJob(@RequestBody Map<String, Object> payload) {
        try {
            // We pass the entire Map to the service to handle the logic
            Application application = applicationService.createApplication(payload);
            return ResponseEntity.ok(application);
        } catch (RuntimeException e) {
            // This catches "Job not found" or "Already applied" errors
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Server Error: " + e.getMessage());
        }
    }

    // PUT to update application status and feedback (Admin uses this)
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        try {
            Application updatedApp = applicationService.updateApplicationStatus(id, payload);
            return ResponseEntity.ok(updatedApp);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error updating status");
        }
    }
}