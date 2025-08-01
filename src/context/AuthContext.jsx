import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Hierarchical mock users data
  const mockUsers = [
    { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Admin User', email: 'admin@company.com' },
    { id: 2, username: 'manager', password: 'manager123', role: 'manager', name: 'John Manager', email: 'manager@company.com' },
    { id: 3, username: 'employee', password: 'employee123', role: 'employee', name: 'Jane Employee', email: 'employee@company.com', managerId: 2 },
    { id: 4, username: 'employee2', password: 'employee123', role: 'employee', name: 'Sarah Wilson', email: 'sarah@company.com', managerId: 2 },
    { id: 5, username: 'manager2', password: 'manager123', role: 'manager', name: 'Emily Chen', email: 'emily@company.com' },
    { id: 6, username: 'employee3', password: 'employee123', role: 'employee', name: 'Mike Johnson', email: 'mike@company.com', managerId: 5 }
  ];

  // Mock projects assigned to managers
  const mockProjects = [
    { id: 1, name: 'E-commerce Platform', managerId: 2 },
    { id: 2, name: 'Mobile App Development', managerId: 2 },
    { id: 3, name: 'Data Analytics Dashboard', managerId: 5 },
    { id: 4, name: 'AI Chatbot Integration', managerId: 5 }
  ];

  // Mock tasks assigned to employees under projects
  const mockTasks = [
    { id: 1, title: 'Design Landing Page', projectId: 1, assignedTo: 3, status: 'Completed', progress: 100 },
    { id: 2, title: 'API Integration', projectId: 1, assignedTo: 4, status: 'In Progress', progress: 60 },
    { id: 3, title: 'Database Schema Update', projectId: 2, assignedTo: 3, status: 'Pending', progress: 0 },
    { id: 4, title: 'User Authentication', projectId: 2, assignedTo: 4, status: 'In Progress', progress: 40 },
    { id: 5, title: 'Data Model Design', projectId: 3, assignedTo: 6, status: 'Completed', progress: 100 },
    { id: 6, title: 'Bot Training', projectId: 4, assignedTo: 6, status: 'Pending', progress: 0 }
  ];

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    const foundUser = mockUsers.find(u => u.username === username && u.password === password);
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    setUser,
    login,
    logout,
    loading,
    mockUsers,
    mockProjects,
    mockTasks
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};