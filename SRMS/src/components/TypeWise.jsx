import React, { useState } from 'react';
import './Typewise.css';

const Typewise = () => {
  // --- STATIC DATA (Initial State) ---
  const [mappingData, setMappingData] = useState([
    { id: 1, type: 'Computer Issue', person: 'Sarah Johnson', fromDate: '2023-01-01', toDate: 'Active' },
    { id: 2, type: 'Computer Issue', person: 'Mike Brown', fromDate: '2023-02-15', toDate: 'Active' },
    { id: 3, type: 'Network Issue', person: 'Sarah Johnson', fromDate: '2023-01-01', toDate: 'Active' },
    { id: 4, type: 'Software Installation', person: 'Mike Brown', fromDate: '2023-02-15', toDate: 'Active' },
    { id: 5, type: 'AC Repair', person: 'James Davis', fromDate: '2023-03-01', toDate: 'Active' },
    { id: 6, type: 'Electrical Issue', person: 'James Davis', fromDate: '2023-03-01', toDate: 'Active' },
  ]);

  // --- UI & FORM STATE ---
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [formData, setFormData] = useState({
    requestType: '',
    assignTo: '',
    fromDate: '',
    toDate: '',
    description: ''
  });

  // --- CRUD HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ requestType: '', assignTo: '', fromDate: '', toDate: '', description: '' });
    setShowModal(true);
  };

  const handleEdit = (row) => {
    setIsEditing(true);
    setCurrentId(row.id);
    setFormData({
      requestType: row.type,
      assignTo: row.person,
      fromDate: row.fromDate,
      toDate: row.toDate === 'Active' ? '' : row.toDate,
      description: ''
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this mapping?")) {
      setMappingData(mappingData.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      id: isEditing ? currentId : (mappingData.length > 0 ? Math.max(...mappingData.map(m => m.id)) + 1 : 1),
      type: formData.requestType,
      person: formData.assignTo,
      fromDate: formData.fromDate,
      toDate: formData.toDate || 'Active'
    };

    if (isEditing) {
      setMappingData(mappingData.map(m => m.id === currentId ? payload : m));
    } else {
      setMappingData([...mappingData, payload]);
    }
    setShowModal(false);
  };

  return (
    <div className="main-viewport">
      {/* Header Area */}
      <div className="content-card shadow-sm">
        <div className="card-header-custom d-flex justify-content-between align-items-start">
          <div>
            <h3 className="main-heading">Type-Wise Person Mapping</h3>
            <p className="sub-text">Map service request types to responsible department personnel</p>
          </div>
          <button className="btn btn-dark-blue" onClick={openAddModal}>
            <i className="bi bi-plus-lg me-2"></i> Add Mapping
          </button>
        </div>

        {/* Table Content */}
        <div className="table-responsive">
          <table className="table custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Request Type</th>
                <th>Assigned Person</th>
                <th>From Date</th>
                <th>To Date</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mappingData.map((row) => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  <td>{row.type}</td>
                  <td>{row.person}</td>
                  <td>{row.fromDate}</td>
                  <td>
                    <span className="status-active">{row.toDate}</span>
                  </td>
                  <td className="text-center">
                    <button className="btn btn-action me-2" onClick={() => handleEdit(row)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-action text-danger" onClick={() => handleDelete(row.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- ATTRACTIVE POP-UP MODAL --- */}
      {showModal && (
        <div className="modal-overlay-custom">
          <div className="modal-card-custom animate-pop">
            <div className="modal-header-flex">
              <h5 className="modal-title-custom">{isEditing ? 'Edit Mapping' : 'Add New Mapping'}</h5>
              <button className="btn-close-custom" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body-custom">
              <div className="mb-3">
                <label className="form-label-custom">Request Type</label>
                <select name="requestType" className="form-control-custom" required value={formData.requestType} onChange={handleInputChange}>
                  <option value="">Select request type</option>
                  <option value="Computer Issue">Computer Issue</option>
                  <option value="Network Issue">Network Issue</option>
                  <option value="Software Installation">Software Installation</option>
                  <option value="AC Repair">AC Repair</option>
                  <option value="Electrical Issue">Electrical Issue</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Assign To</label>
                <select name="assignTo" className="form-control-custom" required value={formData.assignTo} onChange={handleInputChange}>
                  <option value="">Select person</option>
                  <option value="Sarah Johnson">Sarah Johnson</option>
                  <option value="Mike Brown">Mike Brown</option>
                  <option value="James Davis">James Davis</option>
                </select>
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <label className="form-label-custom">From Date</label>
                  <input type="date" name="fromDate" className="form-control-custom" required value={formData.fromDate} onChange={handleInputChange} />
                </div>
                <div className="col-6">
                  <label className="form-label-custom">To Date (Optional)</label>
                  <input type="date" name="toDate" className="form-control-custom" value={formData.toDate} onChange={handleInputChange} />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label-custom">Description (Optional)</label>
                <textarea 
                  name="description" className="form-control-custom" rows="3" 
                  placeholder="Add notes about this mapping" 
                  value={formData.description} onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="modal-footer-custom">
                <button type="button" className="btn btn-cancel-custom" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-dark-blue">{isEditing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Typewise;