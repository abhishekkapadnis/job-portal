package com.example.jobportal.service;

import com.example.jobportal.entity.Application;
import com.example.jobportal.entity.Job;
import com.example.jobportal.entity.User;
import com.example.jobportal.repository.ApplicationRepository;
import com.example.jobportal.repository.JobRepository;
import com.example.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Creates a new application with duplicate check and resume data mapping.
     */
    @Transactional
    public Application createApplication(Map<String, Object> payload) {
        Long jobId = Long.valueOf(payload.get("jobId").toString());
        Long userId = Long.valueOf(payload.get("jobSeekerId").toString());

        // 1. Duplicate Prevention
        if (applicationRepository.findByJobIdAndJobSeekerId(jobId, userId).isPresent()) {
            throw new RuntimeException("Error: You have already applied for this position.");
        }

        // 2. Object Retrieval
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found with ID: " + jobId));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

        // 3. Application Population
        Application app = new Application();
        app.setJob(job);
        app.setJobSeeker(user);
        app.setStatus("PENDING");
        app.setAppliedAt(LocalDateTime.now());
        
        // Mapping incoming resume data from React payload
        app.setSeekerSkills((String) payload.get("seekerSkills"));
        app.setEducation((String) payload.get("education"));
        app.setExperience((String) payload.get("experience"));

        return applicationRepository.save(app);
    }

    /**
     * Admin logic: Updates status (ACCEPTED/REJECTED) and saves "Smart Advice".
     */
    @Transactional
    public Application updateApplicationStatus(Long id, Map<String, String> payload) {
        Application app = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        if (payload.containsKey("status")) {
            app.setStatus(payload.get("status"));
        }
        
        if (payload.containsKey("feedback")) {
            app.setFeedback(payload.get("feedback"));
        }

        return applicationRepository.save(app);
    }

    /**
     * Fetches applications based on user role.
     */
    public List<Application> getApplicationsByRole(Long userId, String role) {
        if ("ROLE_ADMIN".equals(role) || "ADMIN".equals(role)) {
            return applicationRepository.findAll();
        }
        return applicationRepository.findByJobSeekerId(userId);
    }

    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }
}