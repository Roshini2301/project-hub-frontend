import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
  Folder, Plus, Edit2, Eye, Calendar, Users,
  TrendingUp, Clock, CheckCircle, Trash2
} from 'lucide-react';

const ProjectManagement = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedProject, setSelectedProject] = useState(null);

  const [formData, setFormData] = useState({
    name: '', description: '', status: 'Planning', priority: 'Medium',
    startDate: '', endDate: '', budget: '', teamSize: '', manager: '', client: ''
  });

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/projects');
      setProjects(res.data);
    } catch (err) {
      console.error('Error fetching projects:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openModal = (mode, project = null) => {
    setModalMode(mode);
    setSelectedProject(project);
    if (mode === 'add') {
      setFormData({
        name: '', description: '', status: 'Planning', priority: 'Medium',
        startDate: '', endDate: '', budget: '', teamSize: '', manager: '', client: ''
      });
    } else if (project) {
      setFormData({ ...project });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalMode === 'add') {
        const res = await axios.post('http://localhost:8080/api/projects', formData);
        setProjects(prev => [...prev, res.data]);
      } else {
        const res = await axios.put(`http://localhost:8080/api/projects/${selectedProject.id}`, formData);
        setProjects(prev => prev.map(p => (p.id === selectedProject.id ? res.data : p)));
      }
      closeModal();
    } catch (err) {
      console.error('Error saving project:', err);
      alert('Could not save project.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/projects/${id}`);
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const getBadgeClass = (type, value) => {
    const map = {
      status: {
        'Planning': 'badge-blue',
        'In Progress': 'badge-cyan',
        'Completed': 'badge-green',
        'On Hold': 'badge-yellow',
        'Cancelled': 'badge-red'
      },
      priority: {
        'High': 'badge-red',
        'Medium': 'badge-yellow',
        'Low': 'badge-green'
      }
    };
    return map[type]?.[value] || 'badge-gray';
  };

  const filteredProjects = user.role === 'employee'
    ? projects.filter(p => p.teamSize > 0)
    : projects;

  return (
    <div className="bg-dark px-4 py-5 text-main" style={{ minHeight: '100vh' }}>
      <style>{`
        .bg-dark {
          background: linear-gradient(to bottom right, #0f0f0f, #1a1a1a);
        }
        .text-main {
          color: #f5f5f5;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(8px);
          transition: transform 0.3s ease;
        }
        .glass-card:hover {
          transform: translateY(-4px);
        }
        .fade-in-up {
          animation: fadeInUp 0.6s ease-out both;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .badge-blue { background-color: #007bff; }
        .badge-cyan { background-color: #17a2b8; }
        .badge-green { background-color: #28a745; }
        .badge-yellow { background-color: #ffc107; color: #111; }
        .badge-red { background-color: #dc3545; }
        .badge-gray { background-color: #6c757d; }
        .badge {
          padding: 0.25em 0.6em;
          border-radius: 0.4rem;
          font-size: 0.75rem;
          margin-right: 0.25rem;
        }
        .btn-dark-glass {
          background-color: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.15);
          color: #f5f5f5;
        }
        .btn-dark-glass:hover {
          background-color: rgba(255,255,255,0.1);
        }
        .modal-content {
          background: rgba(30,30,30,0.95);
          color: #fff;
          border-radius: 12px;
        }
        .form-control, .form-select {
          background-color: #1f1f1f;
          color: #fff;
          border: 1px solid #444;
        }
      `}</style>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fade-in-up"><Folder className="me-2" />Project Management</h3>
        {(user.role === 'admin' || user.role === 'manager') && (
          <button className="btn btn-dark-glass fade-in-up" onClick={() => openModal('add')}>
            <Plus className="me-2" />New Project
          </button>
        )}
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="glass-card p-3 text-center fade-in-up">
            <Folder size={28} className="mb-2" />
            <div>{filteredProjects.length}</div>
            <small>Total Projects</small>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-3 text-center fade-in-up">
            <TrendingUp size={28} className="mb-2" />
            <div>{filteredProjects.filter(p => p.status === 'In Progress').length}</div>
            <small>In Progress</small>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-3 text-center fade-in-up">
            <CheckCircle size={28} className="mb-2" />
            <div>{filteredProjects.filter(p => p.status === 'Completed').length}</div>
            <small>Completed</small>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-3 text-center fade-in-up">
            <Clock size={28} className="mb-2" />
            <div>{filteredProjects.filter(p => p.status === 'On Hold').length}</div>
            <small>On Hold</small>
          </div>
        </div>
      </div>

      <div className="row">
        {filteredProjects.map(project => (
          <div className="col-md-4 mb-4 fade-in-up" key={project.id}>
            <div className="glass-card p-3 h-100 d-flex flex-column">
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="text-main">{project.name}</h5>
                  <span className={`badge ${getBadgeClass('status', project.status)}`}>{project.status}</span>
                  <span className={`badge ${getBadgeClass('priority', project.priority)}`}>{project.priority}</span>
                </div>
                <div className="dropdown">
                  <button className="btn btn-dark-glass btn-sm" data-bs-toggle="dropdown">•••</button>
                  <ul className="dropdown-menu">
                    <li><button className="dropdown-item" onClick={() => openModal('view', project)}><Eye size={14} className="me-2" />View</button></li>
                    <li><button className="dropdown-item" onClick={() => openModal('edit', project)}><Edit2 size={14} className="me-2" />Edit</button></li>
                    <li><button className="dropdown-item text-danger" onClick={() => handleDelete(project.id)}><Trash2 size={14} className="me-2" />Delete</button></li>
                  </ul>
                </div>
              </div>
              <p className="mt-2">{project.description}</p>
              <div className="d-flex justify-content-between mt-auto">
                <span><Users size={14} className="me-1" />{project.teamSize}</span>
                <span><Calendar size={14} className="me-1" />{project.endDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    {modalMode === 'add' ? 'Add Project' : modalMode === 'edit' ? 'Edit Project' : 'Project Details'}
                  </h5>
                  <button type="button" className="btn-close" onClick={closeModal}></button>
                </div>
                <div className="modal-body">
                  {modalMode === 'view' ? (
                    <>
                      <h5>{selectedProject.name}</h5>
                      <p>{selectedProject.description}</p>
                      <p>Status: {selectedProject.status}</p>
                      <p>Priority: {selectedProject.priority}</p>
                      <p>Budget: ${selectedProject.budget}</p>
                      <p>Manager: {selectedProject.manager}</p>
                      <p>Client: {selectedProject.client}</p>
                    </>
                  ) : (
                    <>
                      {['name', 'description', 'manager', 'client'].map(field => (
                        <div className="mb-2" key={field}>
                          <label className="form-label text-capitalize">{field}</label>
                          <input type={field === 'description' ? 'textarea' : 'text'} className="form-control" name={field} value={formData[field]} onChange={handleInputChange} required />
                        </div>
                      ))}
                      <div className="row">
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Status</label>
                          <select className="form-select" name="status" value={formData.status} onChange={handleInputChange}>
                            <option>Planning</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                            <option>On Hold</option>
                            <option>Cancelled</option>
                          </select>
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Priority</label>
                          <select className="form-select" name="priority" value={formData.priority} onChange={handleInputChange}>
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                          </select>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Start Date</label>
                          <input type="date" className="form-control" name="startDate" value={formData.startDate} onChange={handleInputChange} required />
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">End Date</label>
                          <input type="date" className="form-control" name="endDate" value={formData.endDate} onChange={handleInputChange} required />
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Budget</label>
                          <input type="number" className="form-control" name="budget" value={formData.budget} onChange={handleInputChange} required />
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Team Size</label>
                          <input type="number" className="form-control" name="teamSize" value={formData.teamSize} onChange={handleInputChange} required />
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>Close</button>
                  {modalMode !== 'view' && <button type="submit" className="btn btn-primary">{modalMode === 'add' ? 'Create' : 'Update'}</button>}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectManagement;
