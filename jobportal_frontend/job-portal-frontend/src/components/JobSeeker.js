import React, { useState, useEffect } from 'react';

const JobSeeker = ({ jobs = [], applications = [], onApply, userName }) => {
    const [searchTerm, setSearchTerm] = useState('');
    
    // --- PROFILE STATES (Sync with LocalStorage) ---
    const [mySkills, setMySkills] = useState(() => {
        const saved = localStorage.getItem(`skills_${userName}`);
        return saved ? JSON.parse(saved) : [];
    });
    
    const [myEducation, setMyEducation] = useState(() => {
        return localStorage.getItem(`edu_${userName}`) || '';
    });
    
    const [myExperience, setMyExperience] = useState(() => {
        return localStorage.getItem(`exp_${userName}`) || '';
    });

    const [skillInput, setSkillInput] = useState('');
    const [isEditingProfile, setIsEditingProfile] = useState(false);

    // --- MODAL STATES ---
    const [showModal, setShowModal] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [resumeData, setResumeData] = useState({ education: '', experience: '' });

    

    // Persistence Effect
    useEffect(() => {
        localStorage.setItem(`skills_${userName}`, JSON.stringify(mySkills));
        localStorage.setItem(`edu_${userName}`, myEducation);
        localStorage.setItem(`exp_${userName}`, myExperience);
    }, [mySkills, myEducation, myExperience, userName]);

    const calculateMatch = (jobSkills) => {
        if (!jobSkills || mySkills.length === 0) return 0;
        const req = jobSkills.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        const match = mySkills.filter(s => req.includes(s.toLowerCase()));
        return Math.round((match.length / req.length) * 100);
    };

    const handleOpenApply = (job) => {
        setSelectedJob(job);
        setResumeData({
            education: myEducation,
            experience: myExperience
        });
        setShowModal(true);
    };

    const handleFinalSubmit = () => {
        onApply(selectedJob.id, {
            skills: mySkills.join(', '),
            education: resumeData.education,
            experience: resumeData.experience
        });
        setShowModal(false);
    };

    // --- SAFE FILTERING LOGIC ---
    // Added fallbacks for company_name (snake_case) or companyName (camelCase)
    const filteredJobs = jobs.filter(j => {
        const title = (j.title || "").toLowerCase();
        const company = (j.companyName || j.company_name || "").toLowerCase();
        const search = (searchTerm || "").toLowerCase();
        return title.includes(search) || company.includes(search);
    });

    return (
        <div className="container">
            <div className="admin-grid" style={{ gridTemplateColumns: '300px 1fr', gap: '20px' }}>
                
                {/* LEFT SIDEBAR: PROFILE */}
                <aside>
                    <div className="card profile-card" style={{ padding: '0', overflow: 'hidden', marginBottom: '20px' }}>
                        <div style={{ height: '60px', backgroundColor: '#0073b1' }}></div>
                        <div className="profile-avatar">👤</div>
                        <div style={{ textAlign: 'center', padding: '10px 15px 15px' }}>
                            <h3 style={{ margin: '0', fontSize: '1.1rem' }}>{userName}</h3>
                            <button 
                                className="edit-profile-btn"
                                onClick={() => setIsEditingProfile(!isEditingProfile)}
                            >
                                {isEditingProfile ? "✅ Save Changes" : "✏️ Edit Profile"}
                            </button>
                        </div>

                        <div style={{ padding: '0 15px 15px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
                            <h4 style={{ fontSize: '0.8rem', color: '#666', marginBottom: '10px' }}>RESUME PREVIEW</h4>
                            {isEditingProfile ? (
                                <div className="profile-edit-fields">
                                    <label>Education</label>
                                    <textarea 
                                        value={myEducation} 
                                        onChange={(e) => setMyEducation(e.target.value)}
                                        placeholder="Add your degree..."
                                    />
                                    <label style={{ marginTop: '10px' }}>Experience</label>
                                    <textarea 
                                        value={myExperience} 
                                        onChange={(e) => setMyExperience(e.target.value)}
                                        placeholder="Add your work history..."
                                    />
                                </div>
                            ) : (
                                <div className="profile-display-fields">
                                    <div className="profile-info-item">
                                        <strong>Edu:</strong> {myEducation || <span className="placeholder">Not set</span>}
                                    </div>
                                    <div className="profile-info-item" style={{ marginTop: '8px' }}>
                                        <strong>Exp:</strong> {myExperience || <span className="placeholder">Not set</span>}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="card">
                        <h4 style={{ marginBottom: '12px', fontSize: '0.9rem' }}>My Skills</h4>
                        <form onSubmit={e => {
                            e.preventDefault();
                            const val = skillInput.trim();
                            if(val && !mySkills.find(s => s.toLowerCase() === val.toLowerCase())) {
                                setMySkills([...mySkills, val]);
                            }
                            setSkillInput('');
                        }} style={{ display: 'flex', gap: '5px', marginBottom: '12px' }}>
                            <input 
                                type="text" 
                                value={skillInput} 
                                onChange={e => setSkillInput(e.target.value)} 
                                placeholder="Add skill..." 
                                style={{ padding: '6px', fontSize: '0.8rem', flex: 1, borderRadius: '4px', border: '1px solid #ddd' }}
                            />
                            <button type="submit" className="btn-submit" style={{ width: '40px' }}>+</button>
                        </form>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                            {mySkills.map((s, i) => (
                                <span key={i} className="skill-pill match" style={{ fontSize: '0.75rem' }}>
                                    {s} 
                                    <button onClick={() => setMySkills(mySkills.filter(x => x !== s))}>×</button>
                                </span>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* MAIN FEED: JOBS */}
                <main>
                    <div className="card" style={{ marginBottom: '15px', padding: '12px 20px' }}>
                        <input 
                            type="text" 
                            placeholder="🔍 Search by title or company..." 
                            value={searchTerm} 
                            onChange={e => setSearchTerm(e.target.value)} 
                            style={{ border: 'none', outline: 'none', fontSize: '0.95rem', width: '100%' }}
                        />
                    </div>

                    {filteredJobs.length > 0 ? (
                        filteredJobs.map(job => {
                            const score = calculateMatch(job.skills);
                            const isEligible = score >= (job.minMatch || 0);
                            const existingApp = applications?.find(a => a.job?.id === job.id);

                            return (
                                <div key={job.id} className="job-card" style={{ 
                                    borderLeft: `5px solid ${existingApp ? (existingApp.status === 'REJECTED' ? '#f43f5e' : '#22c55e') : (isEligible ? '#22c55e' : '#f43f5e')}`,
                                    backgroundColor: 'white', padding: '20px', borderRadius: '8px', marginBottom: '15px'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <h3 style={{ color: '#0073b1', margin: 0 }}>{job.title || "Untitled Role"}</h3>
                                            <p style={{ fontWeight: '600', margin: '4px 0' }}>{job.companyName || job.company_name || "Private Company"}</p>
                                            <p style={{ fontSize: '0.8rem', color: '#666' }}>📍 {job.location || "Remote"} • 💰 {job.salary || "Competitive"}</p>
                                        </div>
                                        
                                        {existingApp ? (
                                            <span className={`status-badge ${existingApp.status.toLowerCase()}`}>
                                                {existingApp.status}
                                            </span>
                                        ) : (
                                            <button 
                                                className="btn-submit" 
                                                disabled={!isEligible}
                                                onClick={() => handleOpenApply(job)}
                                                style={{ width: 'auto', padding: '8px 16px', opacity: isEligible ? 1 : 0.5 }}
                                            >
                                                {isEligible ? "Apply Now" : "Locked 🔒"}
                                            </button>
                                        )}
                                    </div>

                                    {existingApp?.status === 'REJECTED' && existingApp.feedback && (
                                        <div className="guidance-box" style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff1f2', borderLeft: '3px solid #f43f5e', fontSize: '0.85rem' }}>
                                            <strong>Career Guidance:</strong> {existingApp.feedback}
                                        </div>
                                    )}
                                    
                                    <div className="match-bar-container" style={{ marginTop: '15px' }}>
                                        <div className="match-bar" style={{ height: '8px', backgroundColor: '#eee', borderRadius: '4px', overflow: 'hidden', flex: 1 }}>
                                            <div style={{ width: `${score}%`, backgroundColor: isEligible ? '#22c55e' : '#f43f5e', height: '100%', transition: 'width 0.3s' }}></div>
                                        </div>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', marginLeft: '10px' }}>{score}% Match</span>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
                            <p style={{ color: '#666' }}>No matching jobs found in your area.</p>
                        </div>
                    )}
                </main>
            </div>

            {/* APPLICATION MODAL */}
            {showModal && (
                <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', zIndex: 1000 }}>
                    <div className="card modal-content" style={{ maxWidth: '500px', margin: 'auto', padding: '30px' }}>
                        <h3>Applying for {selectedJob?.title}</h3>
                        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '15px' }}>Your profile details have been auto-filled. Customize them for this application:</p>
                        
                        <div className="form-group" style={{ marginBottom: '15px' }}>
                            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Education</label>
                            <textarea 
                                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd', minHeight: '80px' }}
                                value={resumeData.education}
                                onChange={e => setResumeData({...resumeData, education: e.target.value})}
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '15px' }}>
                            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Experience</label>
                            <textarea 
                                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd', minHeight: '80px' }}
                                value={resumeData.experience}
                                onChange={e => setResumeData({...resumeData, experience: e.target.value})}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                            <button className="btn-submit" onClick={handleFinalSubmit} style={{ flex: 2 }}>Send Application</button>
                            <button className="btn-logout-pill" style={{ flex: 1, border: '1px solid #ddd' }} onClick={() => setShowModal(false)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobSeeker;