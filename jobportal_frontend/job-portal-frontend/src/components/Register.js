import React, { useState } from 'react';
import axios from 'axios';

const Register = ({ onSwitch, triggerAlert }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'JOB_SEEKER' 
  });
  
  // State for password visibility toggle
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Points to /api/users/register as defined in your WebSecurityConfig permitAll()
      await axios.post("http://localhost:8081/api/users/register", {
        name: formData.name,
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role
      });

      triggerAlert("Registration Successful! Please sign in.", "success");
      onSwitch(); 
    } catch (err) {
      const errorMsg = err.response?.data || "Registration failed. Try again.";
      triggerAlert(errorMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <div className="auth-header" style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.8rem', color: '#0073b1', fontWeight: '800' }}>Join JobPortal</h2>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Make the most of your professional life</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Full Name Field */}
          <div className="form-group" style={{ marginBottom: '1.2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Full Name</label>
            <input
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
            />
          </div>

          {/* Email Field */}
          <div className="form-group" style={{ marginBottom: '1.2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Email Address</label>
            <input
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
            />
          </div>

          {/* Password Field with Show/Hide Toggle */}
          <div className="form-group" style={{ marginBottom: '1.2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Password (6+ characters)</label>
            <div style={{ position: 'relative' }}>
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength="6"
                value={formData.password}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.8rem', paddingRight: '60px', borderRadius: '6px', border: '1px solid #ddd' }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ 
                  position: 'absolute', 
                  right: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  background: 'none', 
                  border: 'none', 
                  color: '#0073b1', 
                  fontSize: '0.75rem', 
                  fontWeight: '700', 
                  cursor: 'pointer' 
                }}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          {/* Role Selection */}
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>I am a:</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd', backgroundColor: 'white' }}
            >
              <option value="JOB_SEEKER">Job Seeker</option>
              <option value="ADMIN">Recruiter / Admin</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ 
              width: '100%', 
              padding: '0.9rem', 
              backgroundColor: '#0073b1', 
              color: 'white', 
              border: 'none', 
              borderRadius: '25px', 
              fontWeight: '700', 
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '1rem'
            }}
          >
            {loading ? "Joining..." : "Agree & Join"}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem' }}>
          <p>
            Already on JobPortal?{' '}
            <span onClick={onSwitch} style={{ color: '#0073b1', fontWeight: '700', cursor: 'pointer' }}>
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;