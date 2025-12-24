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
@CrossOrigin(origins = "http://localhost:3000") 
public class ApplicationController {

    @Autowired 
    private ApplicationService applicationService;

   
    @GetMapping
    public List<Application> getAllApplications() {
        return applicationService.getAllApplications();
    }

    
    @PostMapping("/apply")
    public ResponseEntity<?> applyForJob(@RequestBody Map<String, Object> payload) {
        try {
          
            Application application = applicationService.createApplication(payload);
            return ResponseEntity.ok(application);
        } catch (RuntimeException e) {
           
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Server Error: " + e.getMessage());
        }
    }

    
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