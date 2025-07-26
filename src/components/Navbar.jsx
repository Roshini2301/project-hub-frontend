import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Users, BarChart3, CheckSquare, User, LogOut, Home, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const navigate = (window && window.location) ? (path) => { window.location.href = path; } : () => {};

  const isActive = (path) => location.pathname === path;

  const getNavItems = () => {
    const baseItems = [
      { path: '/dashboard', label: 'Dashboard', icon: Home },
      { path: '/projects', label: 'Projects', icon: BarChart3 },
      { path: '/tasks', label: 'Tasks', icon: CheckSquare },
    ];

    if (user.role === 'admin') {
      baseItems.push({ path: '/employees', label: 'Employees', icon: Users });
    }

    baseItems.push({ path: '/profile', label: 'Profile', icon: User });

    return baseItems;
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top glass-navbar">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/dashboard">
          <BarChart3 className="me-2" size={24} />
          ProjectHub
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {getNavItems().map(({ path, label, icon: Icon }) => (
              <li className="nav-item" key={path}>
                <Link 
                  className={`nav-link ${isActive(path) ? 'active' : ''}`} 
                  to={path}
                >
                  <Icon size={18} className="me-2" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="navbar-nav align-items-center flex-row gap-3">
            <button
              className="btn btn-link nav-link text-white p-0 me-3"
              style={{ fontSize: 20 }}
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
            </button>
            {user && (
              <button
                className="btn btn-outline-light ms-2"
                onClick={() => { logout(); navigate('/login'); }}
                title="Logout"
              >
                Logout
              </button>
            )}
            {!user && (
              <Link className="btn btn-outline-light ms-2" to="/login">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;