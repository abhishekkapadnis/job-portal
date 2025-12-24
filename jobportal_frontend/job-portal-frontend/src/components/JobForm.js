import React, { useState } from 'react';
import { postJob } from '../api';

const JobForm = ({ onJobAdded }) => {
    const [jobData, setJobData] = useState({ 
        title: '', 
        description: '', 
        companyName: '', 
        skills: '' 
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await postJob(jobData);
            onJobAdded();
            setJobData({ title: '', description: '', companyName: '', skills: '' });
        } catch (error) {
            console.error("Error posting job", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input type="text" placeholder="Job Title" value={jobData.title} onChange={(e) => setJobData({...jobData, title: e.target.value})} required />
            <input type="text" placeholder="Company Name" value={jobData.companyName} onChange={(e) => setJobData({...jobData, companyName: e.target.value})} required />
            <input type="text" placeholder="Skills (e.g. Java, Python, React)" value={jobData.skills} onChange={(e) => setJobData({...jobData, skills: e.target.value})} required />
            <textarea placeholder="Job Description" value={jobData.description} onChange={(e) => setJobData({...jobData, description: e.target.value})} required style={{ padding: '10px', height: '100px' }} />
            <button type="submit" className="apply-btn">Post Job</button>
        </form>
    );
};

export default JobForm;