import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  CheckSquare, 
  Plus, 
  Edit2, 
  Calendar, 
  User, 
  Clock,
  AlertCircle,
  CheckCircle2,
  Play,
  Pause,
  Filter
} from 'lucide-react';

const TaskManagement = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Design Landing Page',
      description: 'Create a modern landing page design for the new product launch',
      status: 'Completed',
      priority: 'High',
      assignedTo: 'Sarah Wilson',
      project: 'E-commerce Platform',
      dueDate: '2024-01-15',
      createdDate: '2024-01-10',
      completedDate: '2024-01-14',
      estimatedHours: 8,
      actualHours: 6,
      tags: ['design', 'ui/ux', 'frontend']
    },
    {
      id: 2,
      title: 'API Integration',
      description: 'Integrate payment gateway API for checkout process',
      status: 'In Progress',
      priority: 'High',
      assignedTo: 'John Doe',
      project: 'E-commerce Platform',
      dueDate: '2024-01-20',
      createdDate: '2024-01-12',
      completedDate: null,
      estimatedHours: 12,
      actualHours: 8,
      tags: ['backend', 'api', 'payment']
    },
    {
      id: 3,
      title: 'Database Schema Update',
      description: 'Update database schema to support new user features',
      status: 'Pending',
      priority: 'Medium',
      assignedTo: 'Mike Johnson',
      project: 'Mobile App Development',
      dueDate: '2024-01-25',
      createdDate: '2024-01-15',
      completedDate: null,
      estimatedHours: 4,
      actualHours: 0,
      tags: ['database', 'schema', 'backend']
    },
    {
      id: 4,
      title: 'User Authentication',
      description: 'Implement secure user authentication system',
      status: 'In Progress',
      priority: 'High',
      assignedTo: 'Emily Chen',
      project: 'Mobile App Development',
      dueDate: '2024-01-18',
      createdDate: '2024-01-08',
      completedDate: null,
      estimatedHours: 16,
      actualHours: 12,
      tags: ['auth', 'security', 'backend']
    },
    {
      id: 5,
      title: 'Unit Tests',
      description: 'Write comprehensive unit tests for core functionality',
      status: 'Pending',
      priority: 'Low',
      assignedTo: 'Jane Employee',
      project: 'Data Analytics Dashboard',
      dueDate: '2024-01-30',
      createdDate: '2024-01-16',
      completedDate: null,
      estimatedHours: 6,
      actualHours: 0,
      tags: ['testing', 'quality', 'automation']
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedTask, setSelectedTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
    priority: 'Medium',
    assignedTo: '',
    project: '',
    dueDate: '',
    estimatedHours: '',
    tags: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const openModal = (mode, task = null) => {
    setModalMode(mode);
    setSelectedTask(task);
    if (mode === 'add') {
      setFormData({
        title: '',
        description: '',
        status: 'Pending',
        priority: 'Medium',
        assignedTo: '',
        project: '',
        dueDate: '',
        estimatedHours: '',
        tags: ''
      });
    } else if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        assignedTo: task.assignedTo,
        project: task.project,
        dueDate: task.dueDate,
        estimatedHours: task.estimatedHours,
        tags: task.tags.join(', ')
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTask(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newTask = {
        id: tasks.length + 1,
        ...formData,
        createdDate: new Date().toISOString().split('T')[0],
        completedDate: null,
        actualHours: 0,
        tags: formData.tags.split(',').map(tag => tag.trim())
      };
      setTasks([...tasks, newTask]);
    } else if (modalMode === 'edit') {
      setTasks(tasks.map(task => 
        task.id === selectedTask.id ? { 
          ...task, 
          ...formData,
          tags: formData.tags.split(',').map(tag => tag.trim())
        } : task
      ));
    }
    closeModal();
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { 
        ...task, 
        status: newStatus,
        completedDate: newStatus === 'Completed' ? new Date().toISOString().split('T')[0] : null
      } : task
    ));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 size={20} className="text-success" />;
      case 'In Progress':
        return <Play size={20} className="text-warning" />;
      case 'Pending':
        return <Clock size={20} className="text-info" />;
      default:
        return <AlertCircle size={20} className="text-secondary" />;
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Pending': 'badge-primary',
      'In Progress': 'badge-warning',
      'Completed': 'badge-success',
      'On Hold': 'badge-secondary'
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

  const canManageTask = (task) => {
    return user.role === 'admin' || 
           (user.role === 'manager') ||
           (user.role === 'employee' && task.assignedTo === user.name);
  };

  const getFilteredTasks = () => {
    let filtered = tasks;
    
    // Role-based filtering
    if (user.role === 'employee') {
      filtered = filtered.filter(task => task.assignedTo === user.name);
    }
    
    // Status filtering
    if (filter !== 'all') {
      filtered = filtered.filter(task => task.status.toLowerCase() === filter);
    }
    
    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="glass-card p-4 fade-in-up">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="text-main mb-2">
                  <CheckSquare size={32} className="me-2" />
                  Task Management
                </h1>
                <p className="text-secondary mb-0">Track and manage all your tasks efficiently</p>
              </div>
              <div className="d-flex gap-2">
                <div className="dropdown">
                  <button
                    className="btn glass-button"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    <Filter size={20} className="me-2" />
                    Filter: {filter === 'all' ? 'All' : filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                  <ul className="dropdown-menu glass-card">
                    <li><button className="dropdown-item text-main" onClick={() => setFilter('all')}>All Tasks</button></li>
                    <li><button className="dropdown-item text-main" onClick={() => setFilter('pending')}>Pending</button></li>
                    <li><button className="dropdown-item text-main" onClick={() => setFilter('in progress')}>In Progress</button></li>
                    <li><button className="dropdown-item text-main" onClick={() => setFilter('completed')}>Completed</button></li>
                  </ul>
                </div>
                {(user.role === 'admin' || user.role === 'manager') && (
                  <button
                    className="btn glass-button primary"
                    onClick={() => openModal('add')}
                  >
                    <Plus size={20} className="me-2" />
                    New Task
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Task Stats */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <CheckSquare size={48} className="mb-3" />
            <div className="stats-number">{filteredTasks.length}</div>
            <div className="stats-label">Total Tasks</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <Clock size={48} className="mb-3" />
            <div className="stats-number">{filteredTasks.filter(t => t.status === 'Pending').length}</div>
            <div className="stats-label">Pending</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <Play size={48} className="mb-3" />
            <div className="stats-number">{filteredTasks.filter(t => t.status === 'In Progress').length}</div>
            <div className="stats-label">In Progress</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <CheckCircle2 size={48} className="mb-3" />
            <div className="stats-number">{filteredTasks.filter(t => t.status === 'Completed').length}</div>
            <div className="stats-label">Completed</div>
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="row">
        <div className="col-12">
          <div className="glass-card p-4 fade-in-up">
            <div className="row">
              {filteredTasks.map((task) => (
                <div key={task.id} className="col-lg-6 col-xl-4 mb-4">
                  <div className="glass-card p-3 h-100">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="flex-grow-1">
                        <h5 className="text-main mb-1">{task.title}</h5>
                        <div className="d-flex gap-2 mb-2">
                          <span className={`badge ${getStatusBadge(task.status)}`}>
                            {getStatusIcon(task.status)}
                            <span className="ms-1">{task.status}</span>
                          </span>
                          <span className={`badge ${getPriorityBadge(task.priority)}`}>
                            {task.priority}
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
                          {canManageTask(task) && (
                            <>
                              <li>
                                <button
                                  className="dropdown-item text-main"
                                  onClick={() => openModal('edit', task)}
                                >
                                  <Edit2 size={16} className="me-2" />
                                  Edit Task
                                </button>
                              </li>
                              {task.status !== 'Completed' && (
                                <li>
                                  <button
                                    className="dropdown-item text-main"
                                    onClick={() => updateTaskStatus(task.id, 'Completed')}
                                  >
                                    <CheckCircle2 size={16} className="me-2" />
                                    Mark Complete
                                  </button>
                                </li>
                              )}
                              {task.status === 'Pending' && (
                                <li>
                                  <button
                                    className="dropdown-item text-main"
                                    onClick={() => updateTaskStatus(task.id, 'In Progress')}
                                  >
                                    <Play size={16} className="me-2" />
                                    Start Task
                                  </button>
                                </li>
                              )}
                            </>
                          )}
                        </ul>
                      </div>
                    </div>

                    <p className="text-secondary mb-3">{task.description}</p>

                    <div className="mb-3">
                      <div className="d-flex align-items-center text-secondary mb-1">
                        <User size={16} className="me-2" />
                        <span>{task.assignedTo}</span>
                      </div>
                      <div className="d-flex align-items-center text-secondary mb-1">
                        <Calendar size={16} className="me-2" />
                        <span>Due: {task.dueDate}</span>
                      </div>
                    </div>

                    <div className="glass-card p-2 mb-3">
                      <div className="text-center">
                        <div className="text-main">{task.project}</div>
                        <small className="text-secondary">Project</small>
                      </div>
                    </div>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {task.tags.map((tag, index) => (
                        <span key={index} className="badge badge-glass">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="d-flex justify-content-between align-items-center text-secondary">
                      <div>
                        <small>Est: {task.estimatedHours}h</small>
                      </div>
                      <div>
                        <small>Actual: {task.actualHours}h</small>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content modal-glass">
              <div className="modal-header">
                <h5 className="modal-title text-main">
                  {modalMode === 'add' ? 'Create New Task' : 'Edit Task'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label text-main">Task Title</label>
                        <input
                          type="text"
                          className="form-control glass-input"
                          name="title"
                          value={formData.title}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label text-main">Project</label>
                        <select
                          className="form-control glass-input"
                          name="project"
                          value={formData.project}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select Project</option>
                          <option value="E-commerce Platform">E-commerce Platform</option>
                          <option value="Mobile App Development">Mobile App Development</option>
                          <option value="Data Analytics Dashboard">Data Analytics Dashboard</option>
                          <option value="AI Chatbot Integration">AI Chatbot Integration</option>
                        </select>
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
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="On Hold">On Hold</option>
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
                        <label className="form-label text-main">Assigned To</label>
                        <select
                          className="form-control glass-input"
                          name="assignedTo"
                          value={formData.assignedTo}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select Employee</option>
                          <option value="John Doe">John Doe</option>
                          <option value="Sarah Wilson">Sarah Wilson</option>
                          <option value="Mike Johnson">Mike Johnson</option>
                          <option value="Emily Chen">Emily Chen</option>
                          <option value="Jane Employee">Jane Employee</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label text-main">Due Date</label>
                        <input
                          type="date"
                          className="form-control glass-input"
                          name="dueDate"
                          value={formData.dueDate}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label text-main">Estimated Hours</label>
                        <input
                          type="number"
                          className="form-control glass-input"
                          name="estimatedHours"
                          value={formData.estimatedHours}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-main">Tags (comma separated)</label>
                    <input
                      type="text"
                      className="form-control glass-input"
                      name="tags"
                      value={formData.tags}
                      onChange={handleInputChange}
                      placeholder="e.g. frontend, api, urgent"
                    />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn glass-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn glass-button primary"
                  onClick={handleSubmit}
                >
                  {modalMode === 'add' ? 'Create Task' : 'Update Task'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManagement;