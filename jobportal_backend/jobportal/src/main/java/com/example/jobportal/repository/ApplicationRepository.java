package com.example.jobportal.repository;

import com.example.jobportal.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    
   
    Optional<Application> findByJobIdAndJobSeekerId(Long jobId, Long jobSeekerId);

    
    List<Application> findByJobSeekerId(Long jobSeekerId);

   
    List<Application> findByJobId(Long jobId);
}