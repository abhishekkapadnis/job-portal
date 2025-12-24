import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLogin, onSwitch, triggerAlert }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 1. POST to backend
      const res = await axios.post("http://localhost:8081/api/users/login", { 
        email: email.trim().toLowerCase(), 
        password 
      });

      // 2. DATA EXTRACTION
      // We look for the user object and the JWT token
      const userData = res.data.user || res.data;
      const token = res.data.token; 

      // 3. VALIDATION: Ensure role exists to prevent 403s later
      if (!userData.role) {
        console.warn("User role is missing from response!");
      }

      // 4. PERSISTENCE: Clear old data first, then set new
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      localStorage.setItem('user', JSON.stringify(userData));
      if (token) {
        localStorage.setItem('token', token);
      }

      // 5. UPDATE APP STATE
      // This triggers App.js to reload and the Axios Interceptor to use the new token
      onLogin(userData);
      
      triggerAlert(`Welcome back, ${userData.name}!`, "success");
    } catch (err) {
      console.error("Login error:", err);
      const errorMsg = err.response?.data?.message || err.response?.data || "Invalid credentials.";
      triggerAlert(errorMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', backgroundColor: '#fff' }}>
        <div className="auth-header" style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.8rem', color: '#0073b1', fontWeight: '800' }}>Sign in</h2>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Stay updated on your professional world</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Email Address</label>
            <input 
              id="email"
              type="email" 
              placeholder="name@example.com" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd', boxSizing: 'border-box' }}
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Password</label>
            <div className="password-input-wrapper" style={{ position: 'relative' }}>
              <input 
                id="password"
                type={showPassword ? "text" : "password"} 
                placeholder="Enter your password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                style={{ width: '100%', padding: '0.8rem', paddingRight: '60px', borderRadius: '6px', border: '1px solid #ddd', boxSizing: 'border-box' }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#0073b1', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ 
              width: '100%', 
              padding: '0.8rem', 
              backgroundColor: '#0073b1', 
              color: 'white', 
              border: 'none', 
              borderRadius: '25px', 
              fontWeight: '700', 
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '1rem'
            }}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="auth-footer" style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem' }}>
          <p>
            New to JobPortal?{' '}
            <span onClick={onSwitch} style={{ color: '#0073b1', fontWeight: '700', cursor: 'pointer' }}>
              Join now
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;