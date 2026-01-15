import React, { useState } from 'react';
import './ServiceDepartments.css';

const ServiceDepartments = () => {
  // --- STATIC DATA ---
  const [departments, setDepartments] = useState([
    { id: 1, name: 'IT Department', description: 'Tech support and infra', email: 'it@company.com', created: '1/3/2026' },
    { id: 2, name: 'Maintenance', description: 'Facility repairs', email: 'maintenance@company.com', created: '1/3/2026' },
    { id: 3, name: 'Housekeeping', description: 'Cleaning services', email: 'housekeeping@company.com', created: '1/3/2026' },
    { id: 4, name: 'HR Services', description: 'Human resources', email: 'hr@company.com', created: '1/3/2026' },
  ]);

  // --- MODAL & FORM STATE ---
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    description: '', 
    email: '', 
    disableTitle: false 
  });

  // --- CRUD HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleOpenAdd = () => {
    setIsEditing(false);
    setFormData({ name: '', description: '', email: '', disableTitle: false });
    setShowModal(true);
  };

  const handleOpenEdit = (dept) => {
    setIsEditing(true);
    setEditId(dept.id);
    setFormData({
      name: dept.name,
      description: dept.description,
      email: dept.email === 'N/A' ? '' : dept.email,
      disableTitle: false
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      setDepartments(departments.filter(dept => dept.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setDepartments(departments.map(dept => 
        dept.id === editId ? { ...dept, ...formData, email: formData.email || 'N/A' } : dept
      ));
    } else {
      const newDept = {
        id: departments.length > 0 ? Math.max(...departments.map(d => d.id)) + 1 : 1,
        ...formData,
        email: formData.email || 'N/A',
        created: new Date().toLocaleDateString(),
      };
      setDepartments([...departments, newDept]);
    }
    setShowModal(false);
  };

  return (
    <div className="main-content-container">
      {/* Main Content Card with Integrated Header */}
      <div className="page-card shadow-sm p-0 overflow-hidden">
        
        {/* Unified Table Header Area */}
        <div className="d-flex justify-content-between align-items-center p-4 border-bottom bg-white">
          <div>
            <h3 className="card-main-title mb-1">Service Departments</h3>
            <p className="card-sub-title mb-0">Manage departments responsible for service requests</p>
          </div>
          <button className="btn btn-navy shadow-sm" onClick={handleOpenAdd}>
            <i className="bi bi-plus-lg me-2"></i>Add Department
          </button>
        </div>

        {/* Table Content */}
        <div className="table-responsive">
          <table className="table custom-ui-table mb-0">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>ID</th>
                <th>Department Name</th>
                <th>CC Email</th>
                <th>Created</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => (
                <tr key={dept.id}>
                  <td className="text-muted">{dept.id}</td>
                  <td>
                    <div className="fw-bold text-dark">{dept.name}</div>
                    <div className="small text-muted">{dept.description}</div>
                  </td>
                  <td className="text-email">{dept.email}</td>
                  <td className="text-muted">{dept.created}</td>
                  <td className="text-center">
                    <button className="btn-icon-link me-2" onClick={() => handleOpenEdit(dept)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn-icon-link text-danger" onClick={() => handleDelete(dept.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pop-up Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card animate-pop">
            <div className="modal-header-custom">
              <h5 className="modal-title">{isEditing ? 'Edit Department' : 'Add New Department'}</h5>
              <button className="btn-close-custom" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body-custom">
              <div className="mb-3">
                <label className="form-label-custom">Department Name</label>
                <input 
                  type="text" name="name" className="form-control-custom" 
                  placeholder="e.g., IT Department" required 
                  value={formData.name} onChange={handleInputChange} 
                />
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Description</label>
                <textarea 
                  name="description" className="form-control-custom" rows="3" 
                  placeholder="Describe department responsibilities" 
                  value={formData.description} onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label-custom">CC Email (Optional)</label>
                <input 
                  type="email" name="email" className="form-control-custom" 
                  placeholder="notification@company.com" 
                  value={formData.email} onChange={handleInputChange} 
                />
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="form-label-custom m-0">Disable Request Title</span>
                <div className="form-check form-switch p-0 m-0">
                  <input 
                    className="form-check-input custom-switch" type="checkbox" 
                    name="disableTitle" checked={formData.disableTitle} 
                    onChange={handleInputChange} 
                  />
                </div>
              </div>

              <div className="modal-actions-custom">
                <button type="button" className="btn btn-light-custom" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-navy ms-2">
                  {isEditing ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceDepartments;