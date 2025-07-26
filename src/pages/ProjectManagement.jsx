import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Folder, 
  Plus, 
  Edit2, 
  Eye, 
  Calendar, 
  Users, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Target
} from 'lucide-react';

const ProjectManagement = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'E-commerce Platform',
      description: 'Building a modern e-commerce platform with React and Node.js',
      status: 'In Progress',
      priority: 'High',
      progress: 75,
      startDate: '2024-01-01',
      endDate: '2024-03-15',
      budget: 50000,
      teamSize: 6,
      manager: 'John Manager',
      client: 'Tech Corp',
      tasks: { total: 24, completed: 18, inProgress: 4, pending: 2 }
    },
    {
      id: 2,
      name: 'Mobile App Development',
      description: 'Cross-platform mobile app using React Native',
      status: 'Planning',
      priority: 'Medium',
      progress: 25,
      startDate: '2024-02-01',
      endDate: '2024-05-30',
      budget: 30000,
      teamSize: 4,
      manager: 'Sarah Wilson',
      client: 'StartupXYZ',
      tasks: { total: 16, completed: 4, inProgress: 2, pending: 10 }
    },
    {
      id: 3,
      name: 'Data Analytics Dashboard',
      description: 'Business intelligence dashboard for data visualization',
      status: 'Completed',
      priority: 'Low',
      progress: 100,
      startDate: '2023-10-01',
      endDate: '2023-12-31',
      budget: 25000,
      teamSize: 3,
      manager: 'Mike Johnson',
      client: 'Analytics Inc',
      tasks: { total: 12, completed: 12, inProgress: 0, pending: 0 }
    },
    {
      id: 4,
      name: 'AI Chatbot Integration',
      description: 'Implementing AI-powered chatbot for customer support',
      status: 'On Hold',
      priority: 'Medium',
      progress: 40,
      startDate: '2024-01-15',
      endDate: '2024-04-15',
      budget: 40000,
      teamSize: 5,
      manager: 'Emily Chen',
      client: 'Support Solutions',
      tasks: { total: 20, completed: 8, inProgress: 0, pending: 12 }
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'Planning',
    priority: 'Medium',
    startDate: '',
    endDate: '',
    budget: '',
    teamSize: '',
    manager: '',
    client: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const openModal = (mode, project = null) => {
    setModalMode(mode);
    setSelectedProject(project);
    if (mode === 'add') {
      setFormData({
        name: '',
        description: '',
        status: 'Planning',
        priority: 'Medium',
        startDate: '',
        endDate: '',
        budget: '',
        teamSize: '',
        manager: '',
        client: ''
      });
    } else if (project) {
      setFormData({
        name: project.name,
        description: project.description,
        status: project.status,
        priority: project.priority,
        startDate: project.startDate,
        endDate: project.endDate,
        budget: project.budget,
        teamSize: project.teamSize,
        manager: project.manager,
        client: project.client
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newProject = {
        id: projects.length + 1,
        ...formData,
        progress: 0,
        tasks: { total: 0, completed: 0, inProgress: 0, pending: 0 }
      };
      setProjects([...projects, newProject]);
    } else if (modalMode === 'edit') {
      setProjects(projects.map(proj => 
        proj.id === selectedProject.id ? { ...proj, ...formData } : proj
      ));
    }
    closeModal();
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Planning': 'badge-primary',
      'In Progress': 'badge-success',
      'Completed': 'badge-success',
      'On Hold': 'badge-warning',
      'Cancelled': 'badge-danger'
    };
    return statusClasses[status] || 'badge-primary';
  };

  const getPriorityBadge = (priority) => {
    const priorityClasses = {
      'High': 'badge-warning',
      'Medium': 'badge-primary',
      'Low': 'badge-success'
    };
    return priorityClasses[priority] || 'badge-primary';
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'success';
    if (progress >= 50) return 'warning';
    return 'primary';
  };

  const canManageProject = (project) => {
    return user.role === 'admin' || (user.role === 'manager' && project.manager === user.name);
  };

  const filteredProjects = user.role === 'employee' 
    ? projects.filter(project => project.teamSize > 0) // Employee sees all projects they might be assigned to
    : projects;

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="glass-card p-4 fade-in-up">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="text-main mb-2">
                  <Folder size={32} className="me-2" />
                  Project Management
                </h1>
                <p className="text-secondary mb-0">Track and manage all your projects in one place</p>
              </div>
              {(user.role === 'admin' || user.role === 'manager') && (
                <button
                  className="btn glass-button primary"
                  onClick={() => openModal('add')}
                >
                  <Plus size={20} className="me-2" />
                  New Project
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Project Stats */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <Folder size={48} className="mb-3" />
            <div className="stats-number">{filteredProjects.length}</div>
            <div className="stats-label">Total Projects</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <TrendingUp size={48} className="mb-3" />
            <div className="stats-number">{filteredProjects.filter(p => p.status === 'In Progress').length}</div>
            <div className="stats-label">In Progress</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <CheckCircle size={48} className="mb-3" />
            <div className="stats-number">{filteredProjects.filter(p => p.status === 'Completed').length}</div>
            <div className="stats-label">Completed</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <Clock size={48} className="mb-3" />
            <div className="stats-number">{filteredProjects.filter(p => p.status === 'On Hold').length}</div>
            <div className="stats-label">On Hold</div>
          </div>
        </div>
      </div>

      {/* Project Cards */}
      <div className="row">
        {filteredProjects.map((project) => (
          <div key={project.id} className="col-lg-6 col-xl-4 mb-4">
            <div className="glass-card p-4 h-100 fade-in-up">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h5 className="text-main mb-1">{project.name}</h5>
                  <div className="d-flex gap-2 mb-2">
                    <span className={`badge ${getStatusBadge(project.status)}`}>
                      {project.status}
                    </span>
                    <span className={`badge ${getPriorityBadge(project.priority)}`}>
                      {project.priority}
                    </span>
                  </div>
                </div>
                <div className="dropdown">
                  <button
                    className="btn glass-button btn-sm"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    •••
                  </button>
                  <ul className="dropdown-menu glass-card">
                    <li>
                      <button
                        className="dropdown-item text-main"
                        onClick={() => openModal('view', project)}
                      >
                        <Eye size={16} className="me-2" />
                        View Details
                      </button>
                    </li>
                    {canManageProject(project) && (
                      <li>
                        <button
                          className="dropdown-item text-main"
                          onClick={() => openModal('edit', project)}
                        >
                          <Edit2 size={16} className="me-2" />
                          Edit Project
                        </button>
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              <p className="text-secondary mb-3">{project.description}</p>

              <div className="mb-3">
                <div className="d-flex justify-content-between text-main mb-2">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="progress-glass">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="row text-center mb-3">
                <div className="col-4">
                  <div className="glass-card p-2">
                    <div className="text-success">{project.tasks.completed}</div>
                    <small className="text-secondary">Completed</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="glass-card p-2">
                    <div className="text-warning">{project.tasks.inProgress}</div>
                    <small className="text-secondary">In Progress</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="glass-card p-2">
                    <div className="text-info">{project.tasks.pending}</div>
                    <small className="text-secondary">Pending</small>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center text-secondary">
                <div className="d-flex align-items-center">
                  <Users size={16} className="me-1" />
                  <span>{project.teamSize}</span>
                </div>
                <div className="d-flex align-items-center">
                  <Calendar size={16} className="me-1" />
                  <span>{project.endDate}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content modal-glass">
              <div className="modal-header">
                <h5 className="modal-title text-main">
                  {modalMode === 'add' ? 'Create New Project' : 
                   modalMode === 'edit' ? 'Edit Project' : 'Project Details'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                {modalMode === 'view' ? (
                  <div>
                    <div className="row mb-4">
                      <div className="col-md-8">
                        <h3 className="text-main mb-2">{selectedProject?.name}</h3>
                        <p className="text-secondary mb-3">{selectedProject?.description}</p>
                        <div className="d-flex gap-2 mb-3">
                          <span className={`badge ${getStatusBadge(selectedProject?.status)}`}>
                            {selectedProject?.status}
                          </span>
                          <span className={`badge ${getPriorityBadge(selectedProject?.priority)}`}>
                            {selectedProject?.priority}
                          </span>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="glass-card p-3 text-center">
                          <div className="text-main display-6">{selectedProject?.progress}%</div>
                          <div className="text-secondary">Complete</div>
                        </div>
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-md-6">
                        <div className="glass-card p-3">
                          <div className="d-flex align-items-center mb-2">
                            <Calendar size={20} className="me-2 text-primary" />
                            <h6 className="text-main mb-0">Timeline</h6>
                          </div>
                          <div className="text-secondary">
                            <div>Start: {selectedProject?.startDate}</div>
                            <div>End: {selectedProject?.endDate}</div>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="glass-card p-3">
                          <div className="d-flex align-items-center mb-2">
                            <Target size={20} className="me-2 text-primary" />
                            <h6 className="text-main mb-0">Budget & Team</h6>
                          </div>
                          <div className="text-secondary">
                            <div>Budget: ${selectedProject?.budget?.toLocaleString()}</div>
                            <div>Team Size: {selectedProject?.teamSize} members</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-md-6">
                        <div className="glass-card p-3">
                          <h6 className="text-main mb-2">Project Manager</h6>
                          <div className="text-secondary">{selectedProject?.manager}</div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="glass-card p-3">
                          <h6 className="text-main mb-2">Client</h6>
                          <div className="text-secondary">{selectedProject?.client}</div>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card p-3">
                      <h6 className="text-main mb-3">Task Summary</h6>
                      <div className="row text-center">
                        <div className="col-3">
                          <div className="text-success display-6">{selectedProject?.tasks.completed}</div>
                          <div className="text-secondary">Completed</div>
                        </div>
                        <div className="col-3">
                          <div className="text-warning display-6">{selectedProject?.tasks.inProgress}</div>
                          <div className="text-secondary">In Progress</div>
                        </div>
                        <div className="col-3">
                          <div className="text-info display-6">{selectedProject?.tasks.pending}</div>
                          <div className="text-secondary">Pending</div>
                        </div>
                        <div className="col-3">
                          <div className="text-main display-6">{selectedProject?.tasks.total}</div>
                          <div className="text-secondary">Total</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Project Name</label>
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
                          <label className="form-label text-main">Client</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            name="client"
                            value={formData.client}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label text-main">Description</label>
                      <textarea
                        className="form-control glass-input"
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows="3"
                        required
                      ></textarea>
                    </div>
                    <div className="row">
                      <div className="col-md-4">
                        <div className="mb-3">
                          <label className="form-label text-main">Status</label>
                          <select
                            className="form-control glass-input"
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="Planning">Planning</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="On Hold">On Hold</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="mb-3">
                          <label className="form-label text-main">Priority</label>
                          <select
                            className="form-control glass-input"
                            name="priority"
                            value={formData.priority}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="mb-3">
                          <label className="form-label text-main">Project Manager</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            name="manager"
                            value={formData.manager}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Start Date</label>
                          <input
                            type="date"
                            className="form-control glass-input"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">End Date</label>
                          <input
                            type="date"
                            className="form-control glass-input"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Budget ($)</label>
                          <input
                            type="number"
                            className="form-control glass-input"
                            name="budget"
                            value={formData.budget}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Team Size</label>
                          <input
                            type="number"
                            className="form-control glass-input"
                            name="teamSize"
                            value={formData.teamSize}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </form>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn glass-button"
                  onClick={closeModal}
                >
                  {modalMode === 'view' ? 'Close' : 'Cancel'}
                </button>
                {modalMode !== 'view' && (
                  <button
                    type="submit"
                    className="btn glass-button primary"
                    onClick={handleSubmit}
                  >
                    {modalMode === 'add' ? 'Create Project' : 'Update Project'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectManagement;