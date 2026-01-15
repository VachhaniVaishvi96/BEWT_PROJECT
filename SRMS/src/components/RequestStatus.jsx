import React, { useState, useEffect } from 'react';
import './RequestStatus.css';

const RequestStatus = () => {
  // --- STATE MANAGEMENT ---
  const [statusData, setStatusData] = useState([
    { id: 1, name: 'Pending', systemName: 'PENDING', sequence: 1, css: 'status-badge-pending', open: 'Yes', techAccess: 'No', color: 'orange' },
    { id: 2, name: 'In Progress', systemName: 'IN_PROGRESS', sequence: 2, css: 'status-badge-progress', open: 'Yes', techAccess: 'Yes', color: 'blue' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [formData, setFormData] = useState({
    statusName: '',
    systemName: '',
    sequence: '',
    cssClass: '',
    description: '',
    isOpenStatus: false,
    allowForTechnician: false
  });

  // --- HOOKS ---
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showModal]);

  // Auto-generate System Name (e.g., "In Progress" -> "IN_PROGRESS")
  useEffect(() => {
    const formatted = formData.statusName.toUpperCase().replace(/\s+/g, '_');
    setFormData(prev => ({ ...prev, systemName: formatted }));
  }, [formData.statusName]);

  // --- CRUD HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ statusName: '', systemName: '', sequence: '', cssClass: '', description: '', isOpenStatus: false, allowForTechnician: false });
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      statusName: item.name,
      systemName: item.systemName,
      sequence: item.sequence || '',
      cssClass: item.css || '',
      description: item.description || '',
      isOpenStatus: item.open === 'Yes',
      allowForTechnician: item.techAccess === 'Yes'
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this status?")) {
      setStatusData(statusData.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setStatusData(statusData.map(item => item.id === currentId ? {
        ...item,
        name: formData.statusName,
        systemName: formData.systemName,
        open: formData.isOpenStatus ? 'Yes' : 'No',
        techAccess: formData.allowForTechnician ? 'Yes' : 'No',
        sequence: formData.sequence,
        css: formData.cssClass,
        description: formData.description
      } : item));
    } else {
      const newStatus = {
        id: statusData.length > 0 ? Math.max(...statusData.map(s => s.id)) + 1 : 1,
        name: formData.statusName,
        systemName: formData.systemName,
        open: formData.isOpenStatus ? 'Yes' : 'No',
        techAccess: formData.allowForTechnician ? 'Yes' : 'No',
        sequence: formData.sequence,
        css: formData.cssClass,
        description: formData.description,
        color: 'blue'
      };
      setStatusData([...statusData, newStatus]);
    }
    setShowModal(false);
  };

  return (
    <div className="main-content-container">
      {/* Integrated Header and Card */}
      <div className="page-card shadow-sm p-0 overflow-hidden">
        
        {/* Unified Table Header Area */}
        <div className="d-flex justify-content-between align-items-center p-4 border-bottom bg-white">
          <div>
            <h3 className="card-main-title mb-1">Service Request Status</h3>
            <p className="card-sub-title mb-0">Define and manage service request statuses</p>
          </div>
          <button className="btn btn-navy shadow-sm" onClick={openAddModal}>
            <i className="bi bi-plus-lg me-2"></i>Add Status
          </button>
        </div>

        {/* Status Table */}
        <div className="table-responsive">
          <table className="table custom-ui-table mb-0">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>#</th>
                <th>Status Name</th>
                <th>System Name</th>
                <th>Open Status</th>
                <th>Technician Access</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {statusData.map((item) => (
                <tr key={item.id}>
                  <td className="text-muted">{item.id}</td>
                  <td><span className={`status-pill pill-${item.color}`}>{item.name}</span></td>
                  <td><code className="system-code">{item.systemName}</code></td>
                  <td>
                    <span className={item.open === 'Yes' ? 'text-success fw-medium' : 'text-muted'}>
                      {item.open}
                    </span>
                  </td>
                  <td>
                    <span className={item.techAccess === 'Yes' ? 'text-success fw-medium' : 'text-muted'}>
                      {item.techAccess}
                    </span>
                  </td>
                  <td className="text-center">
                    <button className="btn-icon-link me-2" onClick={() => handleEdit(item)}>
                        <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn-icon-link text-danger" onClick={() => handleDelete(item.id)}>
                        <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- POP-UP MODAL (RESTRUCTURED FOR SMOOTH LOOK) --- */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-form-card animate-pop">
            <div className="modal-header-custom">
              <h5 className="modal-title-text">{isEditing ? 'Edit Status' : 'Add New Status'}</h5>
              <button className="btn-close-custom border-0 bg-transparent fs-4" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body-custom pt-2">
              <div className="form-group mb-3">
                <label className="form-label fw-semibold small text-secondary">Status Name</label>
                <input 
                  type="text" 
                  name="statusName" 
                  className="form-control"
                  value={formData.statusName} 
                  onChange={handleInputChange} 
                  placeholder="e.g., Pending, In Progress" 
                  required 
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label fw-semibold small text-secondary">System Name</label>
                <input 
                  type="text" 
                  name="systemName" 
                  className="form-control bg-light"
                  value={formData.systemName} 
                  placeholder="e.g., PENDING" 
                  readOnly 
                />
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="form-group mb-3">
                    <label className="form-label fw-semibold small text-secondary">Sequence</label>
                    <input 
                      type="number" 
                      name="sequence" 
                      className="form-control"
                      value={formData.sequence} 
                      onChange={handleInputChange} 
                      placeholder="Display order" 
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group mb-3">
                    <label className="form-label fw-semibold small text-secondary">CSS Class</label>
                    <input 
                      type="text" 
                      name="cssClass" 
                      className="form-control"
                      value={formData.cssClass} 
                      onChange={handleInputChange} 
                      placeholder="e.g., status-badge-pending" 
                    />
                  </div>
                </div>
              </div>

              <div className="form-group mb-3">
                <label className="form-label fw-semibold small text-secondary">Description</label>
                <textarea 
                  name="description" 
                  className="form-control"
                  value={formData.description} 
                  onChange={handleInputChange} 
                  placeholder="Describe this status" 
                  rows="3"
                ></textarea>
              </div>

              <div className="switch-row py-2">
                <span className="small fw-semibold text-dark">Is Open Status</span>
                <div className="form-check form-switch p-0 m-0">
                  <input 
                    className="form-check-input custom-switch m-0" 
                    type="checkbox" 
                    name="isOpenStatus" 
                    checked={formData.isOpenStatus} 
                    onChange={handleInputChange} 
                  />
                </div>
              </div>

              <div className="switch-row py-2 mb-4">
                <span className="small fw-semibold text-dark">Allow for Technician</span>
                <div className="form-check form-switch p-0 m-0">
                  <input 
                    className="form-check-input custom-switch m-0" 
                    type="checkbox" 
                    name="allowForTechnician" 
                    checked={formData.allowForTechnician} 
                    onChange={handleInputChange} 
                  />
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-light-custom border" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-navy text-white px-4">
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

export default RequestStatus;