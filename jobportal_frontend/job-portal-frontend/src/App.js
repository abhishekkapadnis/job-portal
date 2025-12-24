import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import AdminPanel from './components/AdminPanel';
import JobSeeker from './components/JobSeeker'; 
import AlertBox from './components/AlertBox';
import Login from './components/Login';
import Register from './components/Register';
import LandingPage from './components/LandingPage'; // Import the new Landing Page
import './App.css';

// --- AXIOS INTERCEPTOR ---
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.clear();
      window.location.reload(); 
    }
    return Promise.reject(error);
  }
);

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // NEW: State to manage the cover page view
  const [view, setView] = useState('LANDING'); 
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [alert, setAlert] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);

  const API_BASE = "http://localhost:8081/api";

  const triggerAlert = (message, type = 'info') => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 4000);
  };

  const loadData = useCallback(async () => {
    if (!user) return;
    try {
      const results = await Promise.allSettled([
        axios.get(`${API_BASE}/jobs`),
        axios.get(`${API_BASE}/applications`)
      ]);

      if (results[0].status === 'fulfilled') {
        const sanitizedJobs = results[0].value.data.map(job => ({
          ...job,
          title: job.title || "Untitled Role",
          companyName: job.companyName || job.company_name || "Private Company",
          location: job.location || "Remote",
          salary: job.salary || "Competitive",
          skills: job.skills || ""
        }));
        setJobs(sanitizedJobs);
      }

      if (results[1].status === 'fulfilled') {
        const appsData = results[1].value.data;
        if (user.role === 'ADMIN') {
          setApplications(appsData);
        } else {
          setApplications(appsData.filter(app => app.jobSeeker?.id === user.id));
        }
      } else {
        console.warn("Applications blocked (403). Check backend security config.");
      }
    } catch (error) { 
      console.error("Error loading data", error); 
    }
  }, [user, API_BASE]);

  useEffect(() => { 
    loadData(); 
  }, [loadData]);

  const handleApply = async (jobId, resumeData) => {
    try {
      await axios.post(`${API_BASE}/applications/apply`, { 
        jobId, 
        jobSeekerId: user.id, 
        seekerSkills: resumeData.skills,
        education: resumeData.education, 
        experience: resumeData.experience 
      });
      triggerAlert("Application Sent Successfully!", "success");
      loadData();
    } catch (e) { 
      triggerAlert(e.response?.data || "Apply failed", "error"); 
    }
  };

  const updateStatus = async (id, status, feedback = "") => {
    try {
      await axios.put(`${API_BASE}/applications/${id}/status`, { 
        status, 
        feedback 
      });
      triggerAlert(status === 'REJECTED' ? "Feedback sent" : `Status: ${status}`, "success");
      loadData();
    } catch (e) { 
      triggerAlert("Update failed", "error"); 
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setApplications([]);
    setJobs([]);
    setView('LANDING'); // Return to cover page on logout
    triggerAlert("Logged out successfully", "success");
  };

  // --- AUTHENTICATION & COVER PAGE LOGIC ---
  if (!user) {
    if (view === 'LANDING') {
      return (
        <LandingPage 
          onGetStarted={() => setView('LOGIN')} 
          onRegister={() => setView('REGISTER')} 
        />
      );
    }
    
    if (view === 'REGISTER' || isRegistering) {
      return (
        <Register 
          onSwitch={() => { setIsRegistering(false); setView('LOGIN'); }} 
          triggerAlert={triggerAlert} 
        />
      );
    }

    return (
      <Login 
        onLogin={(u) => setUser(u)} 
        onSwitch={() => { setIsRegistering(true); setView('REGISTER'); }} 
        triggerAlert={triggerAlert} 
      />
    );
  }

  // --- MAIN APP CONTENT ---
  return (
    <div className="App">
      {alert && <AlertBox message={alert.message} type={alert.type} onClose={() => setAlert(null)} />}
      <header className="header-bar">
        <div className="header-content">
          <h1 className="logo">JobPortal</h1>
          <div className="user-nav">
            <div className="user-info-block">
              <span className="u-name">{user.name}</span>
              <span className="u-role" style={{ color: '#0073b1', fontWeight: 'bold' }}>
                {user.role?.replace('ROLE_', '').replace('_', ' ')}
              </span>
            </div>
            <button className="btn-logout-pill" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>
      <main className="container" style={{ marginTop: '20px' }}>
        {user.role === 'ADMIN' ? (
          <AdminPanel jobs={jobs} applications={applications} refreshData={loadData} onUpdateStatus={updateStatus} userName={user.name} />
        ) : (
          <JobSeeker jobs={jobs} applications={applications} onApply={handleApply} userName={user.name} />
        )}
      </main>
    </div>
  );
}

export default App;