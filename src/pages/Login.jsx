import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

const LoginPage = () => {
  const [userType, setUserType] = useState('manager');
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleUserTypeChange = (type) => {
    setUserType(type);
    setError('');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const { username, password, confirmPassword, fullName } = formData;

    try {
      if (isSignup) {
        if (!fullName) throw new Error('Full name is required for signup');
        if (password !== confirmPassword) throw new Error('Passwords do not match');

        const res = await fetch('http://localhost:8080/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username,
            password,
            fullName,
            role: userType
          })
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(typeof data === 'string' ? data : (data.message || 'Signup failed'));
        }

        setUser(data);
        navigate('/');
      } else {
        const res = await fetch('http://localhost:8080/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(errorText || 'Login failed');
        }

        const data = await res.json();
        setUser(data);
        navigate('/');
      }
    } catch (err) {
      console.error('Login/Signup Error:', err);
      setError(err.message || 'Something went wrong');
      if (isSignup) setIsSignup(false);
    } finally {
      setIsLoading(false);
    }
  };

  const userTypes = [
    { id: 'manager', label: 'Manager', icon: '🧑‍💼', description: 'Manage projects and teams' },
    { id: 'employee', label: 'Employee', icon: '👷‍♂️', description: 'Work on assigned tasks' },
    { id: 'admin', label: 'Admin', icon: '🛡️', description: 'Platform administrator' }
  ];

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1 className="login-title">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="login-subtitle">
            {isSignup
              ? 'Join ProjectHub and start your journey'
              : 'Sign in to your ProjectHub account'}
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="user-type-selector">
          {userTypes.map((type) => (
            <button
              key={type.id}
              className={`user-type-btn ${userType === type.id ? 'active' : ''}`}
              onClick={() => handleUserTypeChange(type.id)}
              type="button"
            >
              <span className="user-type-icon">{type.icon}</span>
              <span className="user-type-label">{type.label}</span>
            </button>
          ))}
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {isSignup && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                className="form-input"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-input"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          {isSignup && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-input"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
              />
            </div>
          )}

          <button type="submit" className="login-submit" disabled={isLoading}>
            {isLoading
              ? (isSignup ? 'Creating Account...' : 'Signing In...')
              : `${isSignup ? 'Create Account as' : 'Sign In as'} ${userTypes.find(t => t.id === userType)?.label}`}
          </button>
        </form>

        <div className="mt-4 text-center">
          <div className="glass-card p-3">
            <h6 className="text-white mb-3">Demo Credentials</h6>
            <div className="text-light small">
              <div><strong>Admin:</strong> admin / admin123</div>
              <div><strong>Manager:</strong> manager / manager123</div>
              <div><strong>Employee:</strong> employee / employee123</div>
            </div>
          </div>
        </div>

        <div className="auth-switch">
          <p>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}
            <button type="button" className="switch-btn" onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>

        <div className="login-footer">
          <Link to="/" className="back-to-home">← Back to Home</Link>
        </div>
      </div>

      {isLoading && (
        <div className="modal">
          <div className="modal-content">
            <div className="loading-animation">
              <div>{userTypes.find(t => t.id === userType)?.icon}</div>
              <div>{isSignup ? 'Creating your account...' : 'Signing you in...'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
