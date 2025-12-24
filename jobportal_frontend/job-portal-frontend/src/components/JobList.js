import React from 'react';

const JobList = ({ jobs, user, applications, onApply }) => {
  
  // Helper to find status of application for current user
  const getApplicationStatus = (jobId) => {
    const userApp = applications?.find(app => 
      (app.job?.id === jobId || app.jobId === jobId) && 
      (app.jobSeeker?.id === user?.id || app.userId === user?.id)
    );
    return userApp ? userApp.status.toUpperCase() : null;
  };

  return (
    <div className="job-list-container">
      <div className="section-header" style={{ marginBottom: '2rem' }}>
        <h2 className="section-title" style={{ fontSize: '1.8rem', fontWeight: '800' }}>
          Available Opportunities
        </h2>
        <p style={{ color: '#64748b' }}>Explore roles that match your skills and aspirations.</p>
      </div>

      <div className="jobs-grid">
        {jobs.length > 0 ? (
          jobs.map((job) => {
            const status = getApplicationStatus(job.id);

            return (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '4px', color: '#1e293b' }}>
                      {job.title}
                    </h3>
                    <p className="company-name" style={{ color: '#2563eb', fontWeight: '600', fontSize: '0.95rem' }}>
                      {job.company || job.companyName}
                    </p>
                  </div>
                  <div className="job-badges" style={{ textAlign: 'right' }}>
                    <span className="job-category" style={{ display: 'block', marginBottom: '5px' }}>
                      {job.category || 'General'}
                    </span>
                    <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#059669' }}>
                      💰 {job.salary}
                    </span>
                  </div>
                </div>
                
                <div className="job-info" style={{ padding: '1rem 0', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9', margin: '1rem 0' }}>
                  <p style={{ marginBottom: '8px', fontSize: '0.9rem' }}>
                    <strong>📍 Location:</strong> {job.location}
                  </p>
                  <p style={{ marginBottom: '12px', fontSize: '0.9rem' }}>
                    <strong>🛠 Skills:</strong> <span className="skills-text">{job.skills}</span>
                  </p>
                  <p className="description-text" style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.5' }}>
                    {job.description?.length > 120 ? `${job.description.substring(0, 120)}...` : job.description}
                  </p>
                </div>
                
                {user?.role === 'JOB_SEEKER' && (
                  <div className="job-footer">
                    {!status ? (
                      <button 
                        onClick={() => onApply(job.id)} 
                        className="btn-primary" 
                        style={{ width: '100%' }}
                      >
                        Apply Now
                      </button>
                    ) : (
                      <div className="status-box">
                        <span className={`status-pill ${status.toLowerCase()}`} style={{ width: '100%', justifyContent: 'center', padding: '8px' }}>
                          {status === 'PENDING' && '⏳ Application Pending'}
                          {status === 'ACCEPTED' && '✅ Application Accepted'}
                          {status === 'REJECTED' && '❌ Application Rejected'}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="admin-card" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: '#64748b', fontSize: '1.1rem' }}>No jobs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobList;