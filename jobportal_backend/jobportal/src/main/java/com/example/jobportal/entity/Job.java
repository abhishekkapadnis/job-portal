package com.example.jobportal.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

@Entity
@Table(name = "jobs")
public class Job {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    
    // FORCED JSON NAME: Matches React 'job.companyName'
    @JsonProperty("companyName") 
    @Column(name = "company_name") 
    private String companyName; 
    
    private String location;
    private String category;
    private String skills;
    private String salary;
    
    // FORCED JSON NAME: Matches React 'job.postedBy'
    @JsonProperty("postedBy")
    private String postedBy; 

    @Column(columnDefinition = "TEXT") 
    private String description;
    
    // FORCED JSON NAME: Matches React 'job.minMatch'
    @JsonProperty("minMatch")
    private Integer minMatch;

    @OneToMany(mappedBy = "job", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("job")
    private List<Application> applications;

    public Job() {}

    // --- Getters and Setters ---

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getPostedBy() { return postedBy; }
    public void setPostedBy(String postedBy) { this.postedBy = postedBy; }

    public Integer getMinMatch() { return minMatch; }
    public void setMinMatch(Integer minMatch) { this.minMatch = minMatch; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getSkills() { return skills; }
    public void setSkills(String skills) { this.skills = skills; }

    public String getSalary() { return salary; }
    public void setSalary(String salary) { this.salary = salary; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public List<Application> getApplications() { return applications; }
    public void setApplications(List<Application> applications) { this.applications = applications; }
}