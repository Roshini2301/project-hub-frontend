import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  CheckSquare, 
  Clock, 
  TrendingUp, 
  AlertCircle, 
  Calendar,
  Target,
  Award
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const getStatsData = () => {
    if (user.role === 'admin') {
      return [
        { icon: Users, value: '24', label: 'Total Employees', color: 'primary' },
        { icon: CheckSquare, value: '156', label: 'Active Projects', color: 'success' },
        { icon: Clock, value: '89', label: 'Pending Tasks', color: 'warning' },
        { icon: TrendingUp, value: '94%', label: 'Success Rate', color: 'info' }
      ];
    } else if (user.role === 'manager') {
      return [
        { icon: Users, value: '8', label: 'Team Members', color: 'primary' },
        { icon: CheckSquare, value: '12', label: 'Active Projects', color: 'success' },
        { icon: Clock, value: '23', label: 'Pending Tasks', color: 'warning' },
        { icon: Target, value: '87%', label: 'Team Progress', color: 'info' }
      ];
    } else {
      return [
        { icon: CheckSquare, value: '5', label: 'Active Tasks', color: 'primary' },
        { icon: Clock, value: '3', label: 'Pending', color: 'warning' },
        { icon: Award, value: '12', label: 'Completed', color: 'success' },
        { icon: TrendingUp, value: '92%', label: 'Performance', color: 'info' }
      ];
    }
  };

  const getRecentActivities = () => {
    if (user.role === 'admin') {
      return [
        { action: 'New employee John Doe added', time: '2 hours ago', type: 'success' },
        { action: 'Project Alpha milestone completed', time: '4 hours ago', type: 'success' },
        { action: 'Task deadline approaching for Project Beta', time: '6 hours ago', type: 'warning' },
        { action: 'Monthly report generated', time: '1 day ago', type: 'info' }
      ];
    } else if (user.role === 'manager') {
      return [
        { action: 'Team meeting scheduled for tomorrow', time: '1 hour ago', type: 'info' },
        { action: 'Sarah completed UI design task', time: '3 hours ago', type: 'success' },
        { action: 'Code review requested for Feature X', time: '5 hours ago', type: 'warning' },
        { action: 'Sprint planning completed', time: '1 day ago', type: 'success' }
      ];
    } else {
      return [
        { action: 'New task assigned: API Integration', time: '30 minutes ago', type: 'info' },
        { action: 'Code review feedback received', time: '2 hours ago', type: 'warning' },
        { action: 'Task completed: Database Schema', time: '4 hours ago', type: 'success' },
        { action: 'Meeting with team lead scheduled', time: '1 day ago', type: 'info' }
      ];
    }
  };

  const getUpcomingTasks = () => {
    if (user.role === 'admin') {
      return [
        { title: 'Review Q4 Performance Reports', due: '2024-01-15', priority: 'high' },
        { title: 'Annual Budget Planning', due: '2024-01-20', priority: 'high' },
        { title: 'Team Restructuring Meeting', due: '2024-01-18', priority: 'medium' }
      ];
    } else if (user.role === 'manager') {
      return [
        { title: 'Sprint Review Meeting', due: '2024-01-16', priority: 'high' },
        { title: 'Performance Evaluations', due: '2024-01-22', priority: 'medium' },
        { title: 'Client Presentation Prep', due: '2024-01-19', priority: 'high' }
      ];
    } else {
      return [
        { title: 'Complete API Documentation', due: '2024-01-17', priority: 'high' },
        { title: 'Bug Fix: Login Issue', due: '2024-01-16', priority: 'high' },
        { title: 'Update User Interface', due: '2024-01-20', priority: 'medium' }
      ];
    }
  };

  const statsData = getStatsData();
  const recentActivities = getRecentActivities();
  const upcomingTasks = getUpcomingTasks();

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="glass-card p-4 fade-in-up">
            <h1 className="text-main mb-2">Welcome back, {user.name}!</h1>
            <p className="text-secondary mb-0">Here's what's happening with your projects today.</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        {statsData.map((stat, index) => (
          <div key={index} className="col-xl-3 col-md-6 mb-4">
            <div className="stats-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <stat.icon size={48} className="mb-3" />
              <div className="stats-number">{stat.value}</div>
              <div className="stats-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row">
        {/* Recent Activities */}
        <div className="col-lg-6 mb-4">
          <div className="glass-card p-4 h-100 fade-in-up">
            <h3 className="text-main mb-4">
              <AlertCircle size={24} className="me-2" />
              Recent Activities
            </h3>
            <div className="activities-list">
              {recentActivities.map((activity, index) => (
                <div key={index} className="activity-item mb-3 pb-3 border-bottom border-light-subtle">
                  <div className="d-flex align-items-start">
                    <div className={`badge-${activity.type} me-3 mt-1`}>
                      <div className="activity-dot"></div>
                    </div>
                    <div className="flex-grow-1">
                      <p className="text-main mb-1">{activity.action}</p>
                      <small className="text-secondary">{activity.time}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="col-lg-6 mb-4">
          <div className="glass-card p-4 h-100 fade-in-up">
            <h3 className="text-main mb-4">
              <Calendar size={24} className="me-2" />
              Upcoming Tasks
            </h3>
            <div className="tasks-list">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="task-item mb-3 p-3 glass-card">
                  <div className="d-flex justify-content-between align-items-start">
                    <div className="flex-grow-1">
                      <h6 className="text-main mb-1">{task.title}</h6>
                      <small className="text-secondary">Due: {task.due}</small>
                    </div>
                    <span className={`badge badge-${task.priority === 'high' ? 'warning' : 'primary'}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="row">
        <div className="col-12">
          <div className="glass-card p-4 fade-in-up">
            <h3 className="text-main mb-4">
              <TrendingUp size={24} className="me-2" />
              Progress Overview
            </h3>
            <div className="row">
              <div className="col-md-4 mb-3">
                <div className="progress-item">
                  <div className="d-flex justify-content-between text-main mb-2">
                    <span>Project Alpha</span>
                    <span>85%</span>
                  </div>
                  <div className="progress-glass">
                    <div className="progress-fill" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="progress-item">
                  <div className="d-flex justify-content-between text-main mb-2">
                    <span>Project Beta</span>
                    <span>62%</span>
                  </div>
                  <div className="progress-glass">
                    <div className="progress-fill" style={{ width: '62%' }}></div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="progress-item">
                  <div className="d-flex justify-content-between text-main mb-2">
                    <span>Project Gamma</span>
                    <span>94%</span>
                  </div>
                  <div className="progress-glass">
                    <div className="progress-fill" style={{ width: '94%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;