import axios from 'axios';


const API_BASE_URL = "http://localhost:8081/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});


export const loginUser = (creds) => api.post('/users/login', creds);
export const registerUser = (userData) => api.post('/users/register', userData);


export const fetchJobs = () => api.get('/jobs');
export const searchJobs = (title) => api.get(`/jobs/search?title=${title}`);
export const postJob = (jobData) => api.post('/jobs', jobData);
export const deleteJob = (id) => api.delete(`/jobs/${id}`);


export const fetchAllApplications = () => api.get('/applications');


export const applyToJob = (applicationData) => api.post('/applications/apply', applicationData);


export const updateApplicationStatus = (id, status) => 
    api.put(`/applications/${id}/status`, { status: status });

export default api;