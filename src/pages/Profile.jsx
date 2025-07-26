import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Edit2, 
  Camera,
  Award,
  TrendingUp,
  Clock,
  CheckCircle2
} from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: '+1 234 567 8900',
    location: 'New York, NY',
    bio: 'Passionate about creating amazing user experiences and building scalable applications.',
    department: 'Engineering',
    joinDate: '2023-01-15',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS']
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally save to backend
    setIsEditing(false);
  };

  const getUserStats = () => {
    if (user.role === 'admin') {
      return [
        { icon: User, label: 'Employees Managed', value: '24', color: 'primary' },
        { icon: CheckCircle2, label: 'Projects Completed', value: '15', color: 'success' },
        { icon: TrendingUp, label: 'Success Rate', value: '94%', color: 'info' },
        { icon: Award, label: 'Awards', value: '5', color: 'warning' }
      ];
    } else if (user.role === 'manager') {
      return [
        { icon: User, label: 'Team Members', value: '8', color: 'primary' },
        { icon: CheckCircle2, label: 'Projects Led', value: '12', color: 'success' },
        { icon: TrendingUp, label: 'Team Performance', value: '87%', color: 'info' },
        { icon: Clock, label: 'On-time Delivery', value: '92%', color: 'warning' }
      ];
    } else {
      return [
        { icon: CheckCircle2, label: 'Tasks Completed', value: '89', color: 'success' },
        { icon: Clock, label: 'On-time Rate', value: '96%', color: 'info' },
        { icon: TrendingUp, label: 'Performance', value: '92%', color: 'warning' },
        { icon: Award, label: 'Achievements', value: '7', color: 'primary' }
      ];
    }
  };

  const getRecentActivities = () => {
    if (user.role === 'admin') {
      return [
        { action: 'Approved new employee onboarding', time: '2 hours ago' },
        { action: 'Generated monthly performance report', time: '5 hours ago' },
        { action: 'Reviewed project budget allocation', time: '1 day ago' },
        { action: 'Conducted team meeting', time: '2 days ago' }
      ];
    } else if (user.role === 'manager') {
      return [
        { action: 'Assigned new task to team member', time: '1 hour ago' },
        { action: 'Reviewed code submission', time: '3 hours ago' },
        { action: 'Updated project timeline', time: '6 hours ago' },
        { action: 'Held sprint planning meeting', time: '1 day ago' }
      ];
    } else {
      return [
        { action: 'Completed API integration task', time: '30 minutes ago' },
        { action: 'Submitted code for review', time: '2 hours ago' },
        { action: 'Updated task status to completed', time: '4 hours ago' },
        { action: 'Attended team standup meeting', time: '1 day ago' }
      ];
    }
  };

  const userStats = getUserStats();
  const recentActivities = getRecentActivities();

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="glass-card p-4 fade-in-up">
            <h1 className="text-main mb-2">
              <User size={32} className="me-2" />
              My Profile
            </h1>
            <p className="text-secondary mb-0">Manage your personal information and preferences</p>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Profile Information */}
        <div className="col-lg-4 mb-4">
          <div className="glass-card p-4 text-center h-100 fade-in-up">
            <div className="position-relative mb-3">
              <img
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1"
                alt="Profile"
                className="rounded-circle mb-3"
                style={{ width: '120px', height: '120px', objectFit: 'cover' }}
              />
              <button className="btn glass-button btn-sm position-absolute" style={{ bottom: '10px', right: '35%' }}>
                <Camera size={16} />
              </button>
            </div>
            <h3 className="text-main mb-1">{formData.name}</h3>
            <p className="text-secondary mb-2">{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</p>
            <span className="badge badge-primary mb-3">{formData.department}</span>
            
            <div className="text-start">
              <div className="d-flex align-items-center text-secondary mb-2">
                <Mail size={16} className="me-2" />
                <span>{formData.email}</span>
              </div>
              <div className="d-flex align-items-center text-secondary mb-2">
                <Phone size={16} className="me-2" />
                <span>{formData.phone}</span>
              </div>
              <div className="d-flex align-items-center text-secondary mb-2">
                <MapPin size={16} className="me-2" />
                <span>{formData.location}</span>
              </div>
              <div className="d-flex align-items-center text-secondary mb-3">
                <Calendar size={16} className="me-2" />
                <span>Joined {formData.joinDate}</span>
              </div>
            </div>

            <button
              className="btn glass-button primary w-100"
              onClick={() => setIsEditing(true)}
            >
              <Edit2 size={16} className="me-2" />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats and Details */}
        <div className="col-lg-8 mb-4">
          <div className="row mb-4">
            {userStats.map((stat, index) => (
              <div key={index} className="col-md-6 col-xl-3 mb-3">
                <div className="stats-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <stat.icon size={32} className="mb-2" />
                  <div className="stats-number">{stat.value}</div>
                  <div className="stats-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="row">
            {/* About Me */}
            <div className="col-md-6 mb-4">
              <div className="glass-card p-4 h-100 fade-in-up">
                <h4 className="text-main mb-3">About Me</h4>
                <p className="text-secondary mb-3">{formData.bio}</p>
                <h6 className="text-main mb-2">Skills</h6>
                <div className="d-flex flex-wrap gap-1">
                  {formData.skills.map((skill, index) => (
                    <span key={index} className="badge badge-glass">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="col-md-6 mb-4">
              <div className="glass-card p-4 h-100 fade-in-up">
                <h4 className="text-main mb-3">Recent Activities</h4>
                <div className="activities-list">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="activity-item mb-3 pb-3 border-bottom border-light-subtle">
                      <div className="d-flex align-items-start">
                        <div className="activity-dot bg-primary me-3 mt-1"></div>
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
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content modal-glass">
              <div className="modal-header">
                <h5 className="modal-title text-main">Edit Profile</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setIsEditing(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label text-main">Full Name</label>
                        <input
                          type="text"
                          className="form-control glass-input"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label text-main">Email</label>
                        <input
                          type="email"
                          className="form-control glass-input"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label text-main">Phone</label>
                        <input
                          type="tel"
                          className="form-control glass-input"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label text-main">Location</label>
                        <input
                          type="text"
                          className="form-control glass-input"
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-main">Bio</label>
                    <textarea
                      className="form-control glass-input"
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      rows="3"
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-main">Skills (comma separated)</label>
                    <input
                      type="text"
                      className="form-control glass-input"
                      name="skills"
                      value={formData.skills.join(', ')}
                      onChange={(e) => setFormData(prev => ({ ...prev, skills: e.target.value.split(',').map(s => s.trim()) }))}
                    />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn glass-button"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn glass-button primary"
                  onClick={handleSubmit}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;