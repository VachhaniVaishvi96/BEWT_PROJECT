import React, { useState } from 'react';
import './DepartmentPersons.css';

const DepartmentPersons = () => {
  // --- STATIC DATA ---
  const [personnelData, setPersonnelData] = useState([
    { id: 1, staffId: 'STF001', name: 'John Smith', role: 'HOD', dept: 'IT Department', from: '2023-01-01', to: 'Active' },
    { id: 2, staffId: 'STF002', name: 'Sarah Johnson', role: null, dept: 'IT Department', from: '2023-01-01', to: 'Active' },
    { id: 3, staffId: 'STF003', name: 'Mike Brown', role: null, dept: 'IT Department', from: '2023-02-15', to: 'Active' },
    { id: 4, staffId: 'STF004', name: 'Robert Wilson', role: 'HOD', dept: 'Maintenance', from: '2022-06-01', to: 'Active' },
    { id: 5, staffId: 'STF005', name: 'James Davis', role: null, dept: 'Maintenance', from: '2023-03-01', to: 'Active' },
    { id: 6, staffId: 'STF006', name: 'Emily Taylor', role: 'HOD', dept: 'Housekeeping', from: '2022-01-01', to: 'Active' },
  ]);

  // --- UI & FORM STATE ---
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  
  const [formData, setFormData] = useState({
    dept: '',
    staffId: '',
    name: '',
    from: '',
    to: '',
    isHOD: false
  });

  // --- CRUD HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ dept: '', staffId: '', name: '', from: '', to: '', isHOD: false });
    setShowModal(true);
  };

  const handleEdit = (person) => {
    setIsEditing(true);
    setCurrentId(person.id);
    setFormData({
      dept: person.dept,
      staffId: person.staffId || '',
      name: person.name,
      from: person.from,
      to: person.to === 'Active' ? '' : person.to,
      isHOD: person.role === 'HOD'
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this person?")) {
      setPersonnelData(personnelData.filter(p => p.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      role: formData.isHOD ? 'HOD' : null,
      to: formData.to || 'Active',
      id: isEditing ? currentId : (personnelData.length > 0 ? Math.max(...personnelData.map(p => p.id)) + 1 : 1)
    };

    if (isEditing) {
      setPersonnelData(personnelData.map(p => p.id === currentId ? payload : p));
    } else {
      setPersonnelData([...personnelData, payload]);
    }
    setShowModal(false);
  };

  return (
    <div className="main-content-container">
      {/* Main Content Card */}
      <div className="page-card shadow-sm">
        <div className="card-header-flex d-flex justify-content-between align-items-start mb-4">
          <div>
            <h3 className="card-main-title">Department Personnel</h3>
            <p className="card-sub-title">Manage staff mapped to each service department</p>
          </div>
          <button className="btn btn-navy" onClick={openAddModal}>
            <i className="bi bi-plus-lg me-2"></i>Add Person
          </button>
        </div>

        <div className="table-responsive">
          <table className="table custom-ui-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Staff Name</th>
                <th>Department</th>
                <th>From Date</th>
                <th>To Date</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {personnelData.map((person) => (
                <tr key={person.id}>
                  <td className="text-muted">{person.id}</td>
                  <td>
                    <span className="fw-semibold text-dark">{person.name}</span>
                    {person.role && <span className="badge-hod ms-2">{person.role}</span>}
                    <div className="small text-muted">{person.staffId}</div>
                  </td>
                  <td>{person.dept}</td>
                  <td>{person.from}</td>
                  <td><span className={person.to === 'Active' ? 'text-active' : ''}>{person.to}</span></td>
                  <td className="text-center">
                    <button className="btn-icon-link me-2" onClick={() => handleEdit(person)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn-icon-link text-danger" onClick={() => handleDelete(person.id)}>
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
              <h5 className="modal-title">{isEditing ? 'Edit Personnel' : 'Add Person to Department'}</h5>
              <button className="btn-close-custom" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body-custom">
              <div className="mb-3">
                <label className="form-label-custom">Department</label>
                <select name="dept" className="form-control-custom" required value={formData.dept} onChange={handleInputChange}>
                  <option value="">Select department</option>
                  <option value="IT Department">IT Department</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Housekeeping">Housekeeping</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Staff ID</label>
                <input type="text" name="staffId" className="form-control-custom" placeholder="Enter staff ID" value={formData.staffId} onChange={handleInputChange} required />
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Staff Name</label>
                <input type="text" name="name" className="form-control-custom" placeholder="Enter staff name" value={formData.name} onChange={handleInputChange} required />
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <label className="form-label-custom">From Date</label>
                  <input type="date" name="from" className="form-control-custom" value={formData.from} onChange={handleInputChange} required />
                </div>
                <div className="col-6">
                  <label className="form-label-custom">To Date (Optional)</label>
                  <input type="date" name="to" className="form-control-custom" value={formData.to} onChange={handleInputChange} />
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="form-label-custom m-0">Is HOD</span>
                <div className="form-check form-switch p-0 m-0">
                  <input className="form-check-input custom-switch" type="checkbox" name="isHOD" checked={formData.isHOD} onChange={handleInputChange} />
                </div>
              </div>

              <div className="modal-actions-custom">
                <button type="button" className="btn btn-light-custom" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-navy ms-2">{isEditing ? 'Update' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepartmentPersons;