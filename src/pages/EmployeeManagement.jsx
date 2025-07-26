import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Plus, 
  Edit2, 
  Trash2, 
  Eye, 
  Mail, 
  Phone,
  MapPin,
  Calendar,
  Award
} from 'lucide-react';

const EmployeeManagement = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@company.com',
      phone: '+1 234 567 8900',
      role: 'Senior Developer',
      department: 'Engineering',
      status: 'Active',
      joinDate: '2023-01-15',
      location: 'New York',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah@company.com',
      phone: '+1 234 567 8901',
      role: 'UI/UX Designer',
      department: 'Design',
      status: 'Active',
      joinDate: '2023-03-20',
      location: 'California',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@company.com',
      phone: '+1 234 567 8902',
      role: 'Project Manager',
      department: 'Management',
      status: 'Active',
      joinDate: '2022-11-10',
      location: 'Texas',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    },
    {
      id: 4,
      name: 'Emily Chen',
      email: 'emily@company.com',
      phone: '+1 234 567 8903',
      role: 'Data Analyst',
      department: 'Analytics',
      status: 'On Leave',
      joinDate: '2023-05-12',
      location: 'Washington',
      avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    department: '',
    status: 'Active',
    joinDate: '',
    location: ''
  });

  // Redirect if not admin
  if (user.role !== 'admin') {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="glass-card p-4 text-center">
              <h3 className="text-main">Access Denied</h3>
              <p className="text-secondary">You don't have permission to access this page.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const openModal = (mode, employee = null) => {
    setModalMode(mode);
    setSelectedEmployee(employee);
    if (mode === 'add') {
      setFormData({
        name: '',
        email: '',
        phone: '',
        role: '',
        department: '',
        status: 'Active',
        joinDate: '',
        location: ''
      });
    } else if (employee) {
      setFormData({
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        role: employee.role,
        department: employee.department,
        status: employee.status,
        joinDate: employee.joinDate,
        location: employee.location
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedEmployee(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newEmployee = {
        id: employees.length + 1,
        ...formData,
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
      };
      setEmployees([...employees, newEmployee]);
    } else if (modalMode === 'edit') {
      setEmployees(employees.map(emp => 
        emp.id === selectedEmployee.id ? { ...emp, ...formData } : emp
      ));
    }
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Active': 'badge-success',
      'On Leave': 'badge-warning',
      'Inactive': 'badge-secondary'
    };
    return statusClasses[status] || 'badge-primary';
  };

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="glass-card p-4 fade-in-up">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="text-main mb-2">
                  <Users size={32} className="me-2" />
                  Employee Management
                </h1>
                <p className="text-secondary mb-0">Manage your team members and their information</p>
              </div>
              <button
                className="btn glass-button primary"
                onClick={() => openModal('add')}
              >
                <Plus size={20} className="me-2" />
                Add Employee
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Employee Stats */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <Users size={48} className="mb-3" />
            <div className="stats-number">{employees.length}</div>
            <div className="stats-label">Total Employees</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <Award size={48} className="mb-3" />
            <div className="stats-number">{employees.filter(emp => emp.status === 'Active').length}</div>
            <div className="stats-label">Active</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <Calendar size={48} className="mb-3" />
            <div className="stats-number">{employees.filter(emp => emp.status === 'On Leave').length}</div>
            <div className="stats-label">On Leave</div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="stats-card">
            <Users size={48} className="mb-3" />
            <div className="stats-number">{new Set(employees.map(emp => emp.department)).size}</div>
            <div className="stats-label">Departments</div>
          </div>
        </div>
      </div>

      {/* Employee List */}
      <div className="row">
        <div className="col-12">
          <div className="glass-card p-4 fade-in-up">
            <h3 className="text-main mb-4">Employee List</h3>
            <div className="table-responsive">
              <table className="table glass-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Contact</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img
                            src={employee.avatar}
                            alt={employee.name}
                            className="rounded-circle me-3"
                            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                          />
                          <div>
                            <h6 className="text-main mb-1">{employee.name}</h6>
                            <small className="text-secondary">{employee.email}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="text-main">
                          <div className="mb-1">
                            <Mail size={16} className="me-1" />
                            {employee.email}
                          </div>
                          <div>
                            <Phone size={16} className="me-1" />
                            {employee.phone}
                          </div>
                        </div>
                      </td>
                      <td className="text-main">{employee.role}</td>
                      <td className="text-main">{employee.department}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(employee.status)}`}>
                          {employee.status}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button
                            className="btn btn-sm glass-button"
                            onClick={() => openModal('view', employee)}
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            className="btn btn-sm glass-button"
                            onClick={() => openModal('edit', employee)}
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            className="btn btn-sm glass-button warning"
                            onClick={() => handleDelete(employee.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                  {modalMode === 'add' ? 'Add Employee' : 
                   modalMode === 'edit' ? 'Edit Employee' : 'Employee Details'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                {modalMode === 'view' ? (
                  <div className="row">
                    <div className="col-md-4 text-center mb-4">
                      <img
                        src={selectedEmployee?.avatar}
                        alt={selectedEmployee?.name}
                        className="rounded-circle mb-3"
                        style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                      />
                      <h4 className="text-main">{selectedEmployee?.name}</h4>
                      <p className="text-secondary">{selectedEmployee?.role}</p>
                    </div>
                    <div className="col-md-8">
                      <div className="row mb-3">
                        <div className="col-sm-6">
                          <div className="glass-card p-3">
                            <div className="d-flex align-items-center">
                              <Mail size={20} className="me-2 text-primary" />
                              <div>
                                <small className="text-secondary">Email</small>
                                <div className="text-main">{selectedEmployee?.email}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="glass-card p-3">
                            <div className="d-flex align-items-center">
                              <Phone size={20} className="me-2 text-primary" />
                              <div>
                                <small className="text-secondary">Phone</small>
                                <div className="text-main">{selectedEmployee?.phone}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="row mb-3">
                        <div className="col-sm-6">
                          <div className="glass-card p-3">
                            <div className="d-flex align-items-center">
                              <MapPin size={20} className="me-2 text-primary" />
                              <div>
                                <small className="text-secondary">Location</small>
                                <div className="text-main">{selectedEmployee?.location}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="glass-card p-3">
                            <div className="d-flex align-items-center">
                              <Calendar size={20} className="me-2 text-primary" />
                              <div>
                                <small className="text-secondary">Join Date</small>
                                <div className="text-main">{selectedEmployee?.joinDate}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-sm-6">
                          <div className="glass-card p-3">
                            <div className="d-flex align-items-center">
                              <Users size={20} className="me-2 text-primary" />
                              <div>
                                <small className="text-secondary">Department</small>
                                <div className="text-main">{selectedEmployee?.department}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="glass-card p-3">
                            <div className="d-flex align-items-center">
                              <Award size={20} className="me-2 text-primary" />
                              <div>
                                <small className="text-secondary">Status</small>
                                <div>
                                  <span className={`badge ${getStatusBadge(selectedEmployee?.status)}`}>
                                    {selectedEmployee?.status}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Name</label>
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
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Role</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            name="role"
                            value={formData.role}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Department</label>
                          <select
                            className="form-control glass-input"
                            name="department"
                            value={formData.department}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Department</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Design">Design</option>
                            <option value="Management">Management</option>
                            <option value="Analytics">Analytics</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Sales">Sales</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Status</label>
                          <select
                            className="form-control glass-input"
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="Active">Active</option>
                            <option value="On Leave">On Leave</option>
                            <option value="Inactive">Inactive</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label text-main">Join Date</label>
                          <input
                            type="date"
                            className="form-control glass-input"
                            name="joinDate"
                            value={formData.joinDate}
                            onChange={handleInputChange}
                            required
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
                    {modalMode === 'add' ? 'Add Employee' : 'Update Employee'}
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

export default EmployeeManagement;