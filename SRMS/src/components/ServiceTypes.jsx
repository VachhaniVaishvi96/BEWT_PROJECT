import React, { useState } from 'react';
import './ServiceTypes.css';

const ServiceTypes = () => {
  // --- STATIC DATA (Initial State) ---
  const [serviceData, setServiceData] = useState([
    { id: 1, type: 'Technical', desc: 'Technical and IT related services', sequence: 1, staff: 'Yes', student: 'Yes' },
    { id: 2, type: 'Facility', desc: 'Facility and infrastructure services', sequence: 2, staff: 'Yes', student: 'Yes' },
    { id: 3, type: 'Administrative', desc: 'Administrative services', sequence: 3, staff: 'Yes', student: 'No' },
  ]);

  // --- UI & FORM STATE ---
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  
  const [formData, setFormData] = useState({
    type: '',
    desc: '',
    sequence: '',
    staff: true,
    student: true
  });

  // --- CRUD HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ type: '', desc: '', sequence: '', staff: true, student: true });
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      type: item.type,
      desc: item.desc,
      sequence: item.sequence || '',
      staff: item.staff === 'Yes',
      student: item.student === 'Yes'
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this service type?")) {
      setServiceData(serviceData.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      id: isEditing ? currentId : (serviceData.length > 0 ? Math.max(...serviceData.map(s => s.id)) + 1 : 1),
      type: formData.type,
      desc: formData.desc,
      sequence: formData.sequence,
      staff: formData.staff ? 'Yes' : 'No',
      student: formData.student ? 'Yes' : 'No'
    };

    if (isEditing) {
      setServiceData(serviceData.map(item => item.id === currentId ? payload : item));
    } else {
      setServiceData([...serviceData, payload]);
    }
    setShowModal(false);
  };

  return (
    <div className="main-content-container">
      {/* Main Content Card */}
      <div className="page-card shadow-sm">
        <div className="card-header-flex d-flex justify-content-between align-items-start mb-4">
          <div>
            <h3 className="card-main-title">Service Types</h3>
            <p className="card-sub-title">Define broad service categories</p>
          </div>
          <button className="btn btn-navy" onClick={openAddModal}>
            <i className="bi bi-plus-lg me-2"></i>Add Service Type
          </button>
        </div>

        <div className="table-responsive">
          <table className="table custom-ui-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Service Type</th>
                <th>Description</th>
                <th>For Staff</th>
                <th>For Student</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {serviceData.map((item) => (
                <tr key={item.id}>
                  <td className="text-muted">{item.id}</td>
                  <td className="fw-semibold">{item.type}</td>
                  <td className="text-secondary">{item.desc}</td>
                  <td>
                    <span className={item.staff === 'Yes' ? 'text-success fw-medium' : 'text-danger fw-medium'}>
                      {item.staff}
                    </span>
                  </td>
                  <td>
                    <span className={item.student === 'Yes' ? 'text-success fw-medium' : 'text-danger fw-medium'}>
                      {item.student}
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

      {/* --- POP-UP MODAL --- */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card animate-pop">
            <div className="modal-header-custom">
              <h5 className="modal-title">{isEditing ? 'Edit Service Type' : 'Add New Service Type'}</h5>
              <button className="btn-close-custom" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body-custom">
              <div className="mb-3">
                <label className="form-label-custom">Type Name</label>
                <input 
                  type="text" name="type" className="form-control-custom" 
                  placeholder="e.g., Technical, Facility" required 
                  value={formData.type} onChange={handleInputChange} 
                />
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Description</label>
                <textarea 
                  name="desc" className="form-control-custom" rows="3" 
                  placeholder="Describe this service category" 
                  value={formData.desc} onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Sequence</label>
                <input 
                  type="number" name="sequence" className="form-control-custom" 
                  placeholder="Display order" 
                  value={formData.sequence} onChange={handleInputChange} 
                />
              </div>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="form-label-custom m-0">Available for Staff</span>
                <div className="form-check form-switch p-0 m-0">
                  <input 
                    className="form-check-input custom-switch" type="checkbox" 
                    name="staff" checked={formData.staff} onChange={handleInputChange} 
                  />
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="form-label-custom m-0">Available for Students</span>
                <div className="form-check form-switch p-0 m-0">
                  <input 
                    className="form-check-input custom-switch" type="checkbox" 
                    name="student" checked={formData.student} onChange={handleInputChange} 
                  />
                </div>
              </div>

              <div className="modal-actions-custom">
                <button type="button" className="btn btn-light-custom" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-navy ms-2">{isEditing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceTypes;