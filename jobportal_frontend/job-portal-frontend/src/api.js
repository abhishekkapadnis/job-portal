import axios from 'axios';

// 1. Change to 8081 (or 8085 if you changed it in properties)
const API_BASE_URL = "http://localhost:8081/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// --- AUTHENTICATION API ---
// Updated paths to match your UserController @RequestMapping("/api/users")
export const loginUser = (creds) => api.post('/users/login', creds);
export const registerUser = (userData) => api.post('/users/register', userData);

// --- JOB API ---
export const fetchJobs = () => api.get('/jobs');
export const searchJobs = (title) => api.get(`/jobs/search?title=${title}`);
export const postJob = (jobData) => api.post('/jobs', jobData);
export const deleteJob = (id) => api.delete(`/jobs/${id}`);

// --- APPLICATIONS API ---
export const fetchAllApplications = () => api.get('/applications');

/**
 * Submits application data. 
 * Expected payload: { jobId: 1, jobSeekerId: 2, seekerSkills: "Java, React" }
 */
export const applyToJob = (applicationData) => api.post('/applications/apply', applicationData);

/**
 * Updated to send status in the Request Body to match your @RequestBody Map in Java
 */
export const updateApplicationStatus = (id, status) => 
    api.put(`/applications/${id}/status`, { status: status });

export default api;