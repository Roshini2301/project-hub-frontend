import React, { useState, useEffect } from 'react';


import axios from 'axios';
import {
  ListChecks,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Calendar,
  Clock,
  User
} from 'lucide-react';

const TaskManagement = () => {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedTask, setSelectedTask] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
    priority: 'Medium',
    assignedTo: '',
    project: '',
    dueDate: '',
    createdDate: '',
    completedDate: '',
    estimatedHours: '',
    actualHours: '',
    tags: ''
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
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
        createdDate: '',
        completedDate: '',
        estimatedHours: '',
        actualHours: '',
        tags: ''
      });
    } else if (task) {
      setFormData({ ...task });
    }

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTask(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      estimatedHours: formData.estimatedHours ? parseFloat(formData.estimatedHours) : null,
      actualHours: formData.actualHours ? parseFloat(formData.actualHours) : null,
      dueDate: formData.dueDate || null,
      createdDate: formData.createdDate || null,
      completedDate: formData.completedDate || null,
    };

    try {
      if (modalMode === 'add') {
        const res = await axios.post('http://localhost:8080/api/tasks', payload);
        setTasks(prev => [...prev, res.data]);
      } else if (modalMode === 'edit') {
        const res = await axios.put(`http://localhost:8080/api/tasks/${selectedTask.id}`, payload);
        setTasks(prev => prev.map(t => (t.id === selectedTask.id ? res.data : t)));
      }
      closeModal();
    } catch (err) {
      console.error('Error saving task:', err);
      alert('Failed to save task. Please check your input.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/tasks/${id}`);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const getStatusBadge = (status) => {
    const map = {
      'Pending': 'badge-warning',
      'In Progress': 'badge-info',
      'Completed': 'badge-success',
      'Blocked': 'badge-danger'
    };
    return map[status] || 'badge-secondary';
  };

  const getPriorityBadge = (priority) => {
    const map = {
      'High': 'badge-danger',
      'Medium': 'badge-warning',
      'Low': 'badge-success'
    };
    return map[priority] || 'badge-secondary';
  };

  return (
    <div style={{
      background: 'linear-gradient(to bottom, #111, #222)',
      minHeight: '100vh',
      padding: '2rem',
      color: '#fff'
    }}>
      <style>{`
        .card {
          background-color: #1c1c1c;
          color: #fff;
          border: 1px solid #333;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
        }

        .badge-primary { background-color: #007bff; }
        .badge-info { background-color: #17a2b8; }
        .badge-success { background-color: #28a745; }
        .badge-warning { background-color: #ffc107; color: #000; }
        .badge-danger { background-color: #dc3545; }
        .badge-secondary { background-color: #6c757d; }

        .btn-primary {
          background-color: #444;
          border-color: #666;
        }
        .btn-primary:hover {
          background-color: #666;
          border-color: #888;
        }

        .btn-light {
          background-color: #333;
          color: #fff;
          border: 1px solid #555;
        }
        .btn-light:hover {
          background-color: #444;
        }

        .modal-content {
          background-color: #1a1a1a;
          color: #fff;
          border-radius: 10px;
        }

        .form-control, .form-select {
          background-color: #2b2b2b;
          border: 1px solid #444;
          color: #fff;
        }

        .dropdown-menu {
          background-color: #2a2a2a;
          border: 1px solid #444;
        }

        .dropdown-item {
          color: #ddd;
        }

        .dropdown-item:hover {
          background-color: #3a3a3a;
          color: #fff;
        }

        label, h5, h3, small, p {
          color: #eee;
        }
      `}</style>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3><ListChecks className="me-2" />Task Management</h3>
        <button className="btn btn-primary" onClick={() => openModal('add')}>
          <Plus className="me-2" />Add Task
        </button>
      </div>

      <div className="row">
        {tasks.map(task => (
          <div className="col-md-4 mb-4" key={task.id}>
            <div className="card p-3 h-100">
              <div className="d-flex justify-content-between">
                <div>
                  <h5>{task.title}</h5>
                  <span className={`badge me-2 ${getStatusBadge(task.status)}`}>{task.status}</span>
                  <span className={`badge ${getPriorityBadge(task.priority)}`}>{task.priority}</span>
                </div>
                <div className="dropdown">
                  <button className="btn btn-sm btn-light" data-bs-toggle="dropdown">•••</button>
                  <ul className="dropdown-menu">
                    <li><button className="dropdown-item" onClick={() => openModal('view', task)}><Eye size={14} className="me-2" />View</button></li>
                    <li><button className="dropdown-item" onClick={() => openModal('edit', task)}><Edit2 size={14} className="me-2" />Edit</button></li>
                    <li><button className="dropdown-item text-danger" onClick={() => handleDelete(task.id)}><Trash2 size={14} className="me-2" />Delete</button></li>
                  </ul>
                </div>
              </div>
              <p className="mt-2">{task.description}</p>
              <div className="d-flex justify-content-between mt-auto">
                <span><User size={14} className="me-1" />{task.assignedTo}</span>
                <span><Calendar size={14} className="me-1" />{task.dueDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">{modalMode === 'add' ? 'Add Task' : modalMode === 'edit' ? 'Edit Task' : 'Task Details'}</h5>
                  <button type="button" className="btn-close" onClick={closeModal}></button>
                </div>
                <div className="modal-body">
                  {modalMode === 'view' ? (
                    <>
                      <h5>{selectedTask.title}</h5>
                      <p>{selectedTask.description}</p>
                      <p>Status: {selectedTask.status}</p>
                      <p>Priority: {selectedTask.priority}</p>
                      <p>Assigned To: {selectedTask.assignedTo}</p>
                      <p>Project: {selectedTask.project}</p>
                      <p>Due Date: {selectedTask.dueDate}</p>
                      <p>Estimated Hours: {selectedTask.estimatedHours}</p>
                      <p>Actual Hours: {selectedTask.actualHours}</p>
                      <p>Tags: {selectedTask.tags}</p>
                    </>
                  ) : (
                    <>
                      <div className="row">
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Title</label>
                          <input type="text" name="title" className="form-control" value={formData.title} onChange={handleInputChange} required />
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Project</label>
                          <input type="text" name="project" className="form-control" value={formData.project} onChange={handleInputChange} />
                        </div>
                      </div>
                      <div className="mb-2">
                        <label className="form-label">Description</label>
                        <textarea name="description" className="form-control" value={formData.description} onChange={handleInputChange} />
                      </div>
                      <div className="row">
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Status</label>
                          <select name="status" className="form-select" value={formData.status} onChange={handleInputChange}>
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                            <option>Blocked</option>
                          </select>
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Priority</label>
                          <select name="priority" className="form-select" value={formData.priority} onChange={handleInputChange}>
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                          </select>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Assigned To</label>
                          <input type="text" name="assignedTo" className="form-control" value={formData.assignedTo} onChange={handleInputChange} />
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Tags</label>
                          <input type="text" name="tags" className="form-control" value={formData.tags} onChange={handleInputChange} />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Due Date</label>
                          <input type="date" name="dueDate" className="form-control" value={formData.dueDate} onChange={handleInputChange} />
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Created Date</label>
                          <input type="date" name="createdDate" className="form-control" value={formData.createdDate} onChange={handleInputChange} />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Estimated Hours</label>
                          <input type="number" step="0.1" name="estimatedHours" className="form-control" value={formData.estimatedHours} onChange={handleInputChange} />
                        </div>
                        <div className="col-md-6 mb-2">
                          <label className="form-label">Actual Hours</label>
                          <input type="number" step="0.1" name="actualHours" className="form-control" value={formData.actualHours} onChange={handleInputChange} />
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>Close</button>
                  {modalMode !== 'view' && (
                    <button type="submit" className="btn btn-primary">
                      {modalMode === 'add' ? 'Create Task' : 'Update Task'}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManagement;
