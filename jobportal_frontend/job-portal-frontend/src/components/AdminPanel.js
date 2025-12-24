import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const AdminPanel = ({ applications, refreshData, onUpdateStatus, userName }) => {
    const [jobs, setJobs] = useState([]);
    const [expandedAppId, setExpandedAppId] = useState(null);
    const [feedback, setFeedback] = useState({});
    const [filterStatus, setFilterStatus] = useState('ALL');
    
    // Updated state to match your Java Entity requirements
    const [form, setForm] = useState({ 
        title: '', 
        companyName: '', 
        location: '', 
        skills: '', 
        salary: '', 
        minMatch: 50,
        description: '' // Added to match @Column(columnDefinition = "TEXT")
    });

    const API_BASE = "http://localhost:8081/api";

    // Filter applications by Admin's name AND the selected status
    const myApplications = applications.filter(app => {
        const isMine = app.job?.postedBy === userName;
        const statusMatch = filterStatus === 'ALL' || app.status === filterStatus;
        return isMine && statusMatch;
    });

    const fetchJobs = useCallback(async () => {
        try {
            const res = await axios.get(`${API_BASE}/jobs`);
            const myJobs = res.data.filter(j => j.postedBy === userName);
            setJobs(myJobs);
        } catch (e) { console.error("Fetch jobs failed", e); }
    }, [userName]);

    useEffect(() => {
        fetchJobs();
    }, [fetchJobs, applications]);

    const postJob = async (e) => {
        e.preventDefault();
        try {
            // Mapping React state to Java Job Entity fields exactly
            const jobData = { 
                ...form, 
                postedBy: userName,
                minMatch: parseInt(form.minMatch) || 0 
            }; 
            await axios.post(`${API_BASE}/jobs`, jobData);
            setForm({ title: '', companyName: '', location: '', skills: '', salary: '', minMatch: 50, description: '' });
            fetchJobs();
            refreshData(); // Triggers the loadData in App.js
            alert("Job Posted Successfully!");
        } catch (e) { 
            console.error("Post failed", e); 
            alert("Error: Make sure backend is running and description is provided.");
        }
    };

    const deleteJob = async (id) => {
        if (window.confirm("Delete this posting?")) {
            try {
                await axios.delete(`${API_BASE}/jobs/${id}`);
                fetchJobs();
                refreshData();
            } catch (e) { console.error("Delete failed", e); }
        }
    };

    const getMatch = (app) => {
        const req = (app.job?.skills || "").toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        const has = (app.seekerSkills || "").toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        const matches = has.filter(s => req.includes(s));
        const score = req.length > 0 ? Math.round((matches.length / req.length) * 100) : 0;
        return { score, matches };
    };

    const generateSmartAdvice = (app) => {
        const req = (app.job?.skills || "").toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        const has = (app.seekerSkills || "").toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        const missing = req.filter(s => !has.includes(s));

        if (missing.length > 0) {
            return `To improve your chances, we recommend learning: ${missing.join(', ')}. Your current skills are a ${getMatch(app).score}% match.`;
        }
        return "Your technical skills match well! Focus on your project portfolio and soft skills for the interview.";
    };

    return (
        <div className="admin-grid">
            {/* CANDIDATE RANKING TABLE */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h2 style={{ fontSize: '1.2rem' }}>Candidate Ranking</h2>
                    <select 
                        value={filterStatus} 
                        onChange={(e) => setFilterStatus(e.target.value)}
                        style={{ padding: '5px', borderRadius: '4px', fontSize: '0.8rem' }}
                    >
                        <option value="ALL">All Applications</option>
                        <option value="PENDING">Pending Only</option>
                        <option value="ACCEPTED">Accepted</option>
                        <option value="REJECTED">Rejected</option>
                    </select>
                </div>

                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Applicant</th>
                            <th>Match</th>
                            <th>Status</th>
                            <th style={{ textAlign: 'right' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myApplications.map(app => {
                            const { score, matches } = getMatch(app);
                            const isExpanded = expandedAppId === app.id;

                            return (
                                <React.Fragment key={app.id}>
                                    <tr className="ranking-row">
                                        <td>
                                            <span className="applicant-name">{app.jobSeeker?.name}</span>
                                            <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                                                {(app.seekerSkills || "").split(',').map((s, i) => (
                                                    <span key={i} className={`skill-pill ${matches.includes(s.trim().toLowerCase()) ? 'match' : ''}`} style={{ fontSize: '0.65rem' }}>
                                                        {s.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                            <button 
                                                onClick={() => setExpandedAppId(isExpanded ? null : app.id)}
                                                style={{ background: 'none', border: 'none', color: '#0073b1', fontSize: '0.7rem', cursor: 'pointer', padding: '5px 0', fontWeight: 'bold' }}
                                            >
                                                {isExpanded ? "Hide Details ▲" : "View Resume & Education ▼"}
                                            </button>
                                        </td>
                                        <td><strong>{score}%</strong></td>
                                        <td><span className={`status-badge ${app.status.toLowerCase()}`}>{app.status}</span></td>
                                        <td style={{ textAlign: 'right' }}>
                                            {app.status === 'PENDING' && (
                                                <div style={{ display: 'flex', gap: '5px', justifyContent: 'flex-end' }}>
                                                    <button className="status-badge accepted" onClick={() => onUpdateStatus(app.id, 'ACCEPTED', feedback[app.id])}>Hire</button>
                                                    <button className="status-badge rejected" onClick={() => onUpdateStatus(app.id, 'REJECTED', feedback[app.id])}>Reject</button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                    {isExpanded && (
                                        <tr>
                                            <td colSpan="4" style={{ background: '#f8f9fa', padding: '15px', borderLeft: '4px solid #0073b1' }}>
                                                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
                                                    <div>
                                                        <p style={{ fontSize: '0.85rem', marginBottom: '10px' }}><strong>🎓 Education:</strong><br/>{app.education || "N/A"}</p>
                                                        <p style={{ fontSize: '0.85rem' }}><strong>💼 Experience:</strong><br/>{app.experience || "N/A"}</p>
                                                    </div>
                                                    <div>
                                                        <label style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Career Guidance Templates:</label>
                                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', margin: '8px 0' }}>
                                                            <button 
                                                                onClick={() => setFeedback({ ...feedback, [app.id]: generateSmartAdvice(app) })}
                                                                style={{ fontSize: '0.65rem', padding: '4px 8px', cursor: 'pointer', borderRadius: '12px', background: '#0073b1', color: 'white', border: 'none' }}
                                                            >
                                                                ✨ Auto-Smart Advice
                                                            </button>
                                                            <button 
                                                                onClick={() => setFeedback({ ...feedback, [app.id]: "Strong profile, but we went with a more experienced candidate." })}
                                                                style={{ fontSize: '0.65rem', padding: '4px 8px', cursor: 'pointer', borderRadius: '12px', background: '#eee', border: '1px solid #ccc' }}
                                                            >
                                                                Experience Issue
                                                            </button>
                                                        </div>
                                                        <textarea 
                                                            style={{ width: '100%', height: '70px', borderRadius: '4px', border: '1px solid #ccc', padding: '8px', fontSize: '0.85rem' }}
                                                            placeholder="Click a template above or type advice..."
                                                            value={feedback[app.id] || ""}
                                                            onChange={(e) => setFeedback({ ...feedback, [app.id]: e.target.value })}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* SIDEBAR: FULL POSTING FORM */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="card">
                    <h2 style={{ fontSize: '1.1rem', marginBottom: '15px' }}>Post New Job</h2>
                    <form onSubmit={postJob} className="admin-form">
                        <div className="form-group">
                            <label>Job Title</label>
                            <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Company</label>
                            <input type="text" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} required />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <div className="form-group">
                                <label>Location</label>
                                <input type="text" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Salary</label>
                                <input type="text" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Skills (comma separated)</label>
                            <input type="text" placeholder="Java, React, Python" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea 
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} 
                                value={form.description} 
                                onChange={e => setForm({ ...form, description: e.target.value })} 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <label>Min Match Required (%)</label>
                            <input type="number" value={form.minMatch} onChange={e => setForm({ ...form, minMatch: e.target.value })} />
                        </div>
                        <button type="submit" className="btn-submit" style={{ marginTop: '10px' }}>Create Posting</button>
                    </form>
                </div>

                <div className="card">
                    <h2 style={{ fontSize: '1.1rem' }}>Active Postings ({jobs.length})</h2>
                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                        {jobs.map(job => (
                            <div key={job.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
                                <div>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{job.title}</span>
                                    <p style={{ fontSize: '0.7rem', color: '#666', margin: 0 }}>{job.location}</p>
                                </div>
                                <button onClick={() => deleteJob(job.id)} style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer', fontSize: '0.75rem' }}>Delete</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;