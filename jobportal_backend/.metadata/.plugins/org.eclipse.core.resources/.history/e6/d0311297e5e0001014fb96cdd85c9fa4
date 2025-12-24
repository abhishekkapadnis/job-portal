package com.example.jobportal.repository;

import com.example.jobportal.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    
    // Existing check for duplicates
    Optional<Application> findByJobIdAndJobSeekerId(Long jobId, Long jobSeekerId);

    // NEW: Find all applications for a specific Job Seeker
    // This helps the JobSeeker.js component show only "My Applications"
    List<Application> findByJobSeekerId(Long jobSeekerId);

    // NEW: Find all applications for a specific Job
    // Useful for the Admin/Recruiter to see who applied for a specific post
    List<Application> findByJobId(Long jobId);
}