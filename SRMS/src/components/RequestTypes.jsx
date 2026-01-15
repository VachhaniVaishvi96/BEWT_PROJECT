import React, { useState } from 'react';
import './RequestTypes.css';

const RequestTypes = () => {
  // --- STATIC DATA (Initial State) ---
  const [tableData, setTableData] = useState([
    { id: 1, type: 'Computer Issue', cat: 'Technical', dept: 'IT Department', priority: 'Medium', stats: [45, 8, 35] },
    { id: 2, type: 'Network Issue', cat: 'Technical', dept: 'IT Department', priority: 'High', stats: [28, 5, 22] },
    { id: 3, type: 'Software Installation', cat: 'Technical', dept: 'IT Department', priority: 'Low', stats: [32, 4, 27] },
    { id: 4, type: 'AC Repair', cat: 'Facility', dept: 'Maintenance', priority: 'High', stats: [18, 3, 14] },
    { id: 5, type: 'Electrical Issue', cat: 'Facility', dept: 'Maintenance', priority: 'High', stats: [22, 2, 19] },
    { id: 6, type: 'Cleaning Request', cat: 'Facility', dept: 'Housekeeping', priority: 'Low', stats: [56, 6, 48] },
  ]);

  // --- UI & FORM STATE ---
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [formData, setFormData] = useState({
    requestTypeName: '',
    serviceCategory: '',
    department: '',
    description: '',
    defaultPriority: '',
    reminderDays: '',
    showResourceField: false,
    resourceIsMandatory: false
  });

  // --- CRUD HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({
      requestTypeName: '', serviceCategory: '', department: '',
      description: '', defaultPriority: '', reminderDays: '',
      showResourceField: false, resourceIsMandatory: false
    });
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      requestTypeName: item.type,
      serviceCategory: item.cat,
      department: item.dept,
      description: '', // Static for now
      defaultPriority: item.priority,
      reminderDays: '5', // Default static value
      showResourceField: false,
      resourceIsMandatory: false
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this request type?")) {
      setTableData(tableData.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      id: isEditing ? currentId : (tableData.length > 0 ? Math.max(...tableData.map(t => t.id)) + 1 : 1),
      type: formData.requestTypeName,
      cat: formData.serviceCategory,
      dept: formData.department,
      priority: formData.defaultPriority,
      stats: isEditing ? tableData.find(t => t.id === currentId).stats : [0, 0, 0]
    };

    if (isEditing) {
      setTableData(tableData.map(t => t.id === currentId ? payload : t));
    } else {
      setTableData([...tableData, payload]);
    }
    setShowModal(false);
  };

  return (
    <div className="main-content-container">
      {/* Header Section */}
      <div className="page-card shadow-sm">
        <div className="card-header-flex d-flex justify-content-between align-items-start mb-4">
          <div>
            <h3 className="card-main-title">Service Request Types</h3>
            <p className="card-sub-title">Define specific request types under each service category</p>
          </div>
          <button className="btn btn-navy shadow-sm" onClick={openAddModal}>
            <i className="bi bi-plus-lg me-2"></i>Add Request Type
          </button>
        </div>

        {/* Table Content */}
        <div className="table-responsive">
          <table className="table custom-ui-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Request Type</th>
                <th>Category</th>
                <th>Department</th>
                <th>Default Priority</th>
                <th>Stats (Total/Open/Closed)</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((item) => (
                <tr key={item.id}>
                  <td className="text-muted">{item.id}</td>
                  <td className="fw-semibold">{item.type}</td>
                  <td>{item.cat}</td>
                  <td>{item.dept}</td>
                  <td>
                    <span className={`priority-tag ${item.priority.toLowerCase()}`}>
                      {item.priority === 'High' && <i className="bi bi-exclamation-triangle-fill"></i>}
                      {item.priority === 'Medium' && <span className="dash-icon">—</span>}
                      {item.priority === 'Low' && <i className="bi bi-arrow-down"></i>}
                      {item.priority}
                    </span>
                  </td>
                  <td className="stats-cell">
                    <span className="total">{item.stats[0]}</span> / <span className="open text-orange">{item.stats[1]}</span> / <span className="closed text-green">{item.stats[2]}</span>
                  </td>
                  <td className="text-center">
                    <button className="btn-icon-link me-2" onClick={() => handleEdit(item)}><i className="bi bi-pencil"></i></button>
                    <button className="btn-icon-link text-danger" onClick={() => handleDelete(item.id)}><i className="bi bi-trash"></i></button>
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
              <h5 className="modal-title">{isEditing ? 'Edit Request Type' : 'Add New Request Type'}</h5>
              <button className="btn-close-custom" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body-custom">
              <div className="mb-3">
                <label className="form-label-custom">Request Type Name</label>
                <input 
                  type="text" name="requestTypeName" className="form-control-custom" 
                  placeholder="e.g., Computer Issue, AC Repair" required 
                  value={formData.requestTypeName} onChange={handleInputChange} 
                />
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <label className="form-label-custom">Service Category</label>
                  <select name="serviceCategory" className="form-control-custom" required value={formData.serviceCategory} onChange={handleInputChange}>
                    <option value="">Select category</option>
                    <option value="Technical">Technical</option>
                    <option value="Facility">Facility</option>
                  </select>
                </div>
                <div className="col-6">
                  <label className="form-label-custom">Department</label>
                  <select name="department" className="form-control-custom" required value={formData.department} onChange={handleInputChange}>
                    <option value="">Select department</option>
                    <option value="IT Department">IT Department</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Housekeeping">Housekeeping</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Description</label>
                <textarea 
                  name="description" className="form-control-custom" rows="3" 
                  placeholder="Describe this request type" 
                  value={formData.description} onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <label className="form-label-custom">Default Priority</label>
                  <select name="defaultPriority" className="form-control-custom" value={formData.defaultPriority} onChange={handleInputChange}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div className="col-6">
                  <label className="form-label-custom">Reminder Days</label>
                  <input 
                    type="number" name="reminderDays" className="form-control-custom" 
                    placeholder="Days after assignment" value={formData.reminderDays} onChange={handleInputChange} 
                  />
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="form-label-custom m-0">Show Resource Field</span>
                <div className="form-check form-switch p-0 m-0">
                  <input className="form-check-input custom-switch" type="checkbox" name="showResourceField" checked={formData.showResourceField} onChange={handleInputChange} />
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="form-label-custom m-0">Resource is Mandatory</span>
                <div className="form-check form-switch p-0 m-0">
                  <input className="form-check-input custom-switch" type="checkbox" name="resourceIsMandatory" checked={formData.resourceIsMandatory} onChange={handleInputChange} />
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 mt-2">
                <button type="button" className="btn btn-light-custom" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-navy">{isEditing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestTypes;