package com.example.jobportal.repository;

import com.example.jobportal.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {
    // This automagically creates the SQL query to search for titles!
    List<Job> findByTitleContainingIgnoreCase(String title);
}