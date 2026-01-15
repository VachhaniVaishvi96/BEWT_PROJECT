import React from 'react';
import './RequestorDashboard.css';

const RequestorDashboard = () => {
  const stats = [
    { title: 'My Requests', count: 8, icon: 'bi-send', color: 'blue' },
    { title: 'Pending', count: 3, icon: 'bi-clock-history', color: 'orange' },
    { title: 'In Progress', count: 2, icon: 'bi-chat-left-text', color: 'purple' },
    { title: 'Completed', count: 3, icon: 'bi-check2-circle', color: 'green' },
  ];

  const requests = [
    { id: 'SR-2024-001', title: 'Laptop not starting', sub: 'Computer Issue', dept: 'IT Department', status: 'In Progress', priority: 'High', date: '1/15/2024' },
    { id: 'SR-2024-002', title: 'AC not cooling', sub: 'AC Repair', dept: 'Maintenance', status: 'Pending', priority: 'High', date: '1/15/2024' },
    { id: 'SR-2024-003', title: 'Install Visual Studio', sub: 'Software Installation', dept: 'IT Department', status: 'Completed', priority: 'Low', date: '1/14/2024' },
    { id: 'SR-2024-004', title: 'WiFi connectivity issues', sub: 'Network Issue', dept: 'IT Department', status: 'In Progress', priority: 'Medium', date: '1/14/2024' },
  ];

  return (
    <div className="main-content-container">
      {/* Header section with search and notifications */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="breadcrumb-text">Requestor Dashboard</h5>
        <div className="d-flex align-items-center">
          <div className="search-wrapper me-3">
            <i className="bi bi-search"></i>
            <input type="text" className="form-control top-search" placeholder="Search requests..." />
          </div>
          <div className="notif-bell">
            <i className="bi bi-bell"></i>
            <span className="badge-count">3</span>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="row g-4 mb-4">
        {stats.map((stat, idx) => (
          <div className="col-md-3" key={idx}>
            <div className={`stat-card card-${stat.color} shadow-sm`}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <p className="stat-label">{stat.title}</p>
                  <h2 className="stat-value">{stat.count}</h2>
                </div>
                <div className="stat-icon-container">
                  <i className={`bi ${stat.icon}`}></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="btn btn-navy mb-4">
        <i className="bi bi-plus-lg me-2"></i> Raise New Request
      </button>

      {/* Main Request Table Card */}
      <div className="page-card shadow-sm">
        <h3 className="card-main-title mb-4">My Service Requests</h3>
        
        <div className="table-responsive">
          <table className="table custom-ui-table">
            <thead>
              <tr>
                <th>Request #</th>
                <th>Title</th>
                <th>Department</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Created</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req, idx) => (
                <tr key={idx}>
                  <td className="text-muted fw-medium">{req.id}</td>
                  <td>
                    <div className="fw-semibold">{req.title}</div>
                    <div className="text-secondary small">{req.sub}</div>
                  </td>
                  <td>{req.dept}</td>
                  <td>
                    <span className={`status-pill pill-${req.status.toLowerCase().replace(' ', '-')}`}>
                      {req.status}
                    </span>
                  </td>
                  <td>
                    <div className={`priority-wrapper prio-${req.priority.toLowerCase()}`}>
                      {req.priority === 'High' && <span className="prio-icon">▲</span>}
                      {req.priority === 'Low' && <span className="prio-icon">▼</span>}
                      {req.priority === 'Medium' && <span className="prio-icon">—</span>}
                      <span className="prio-text">{req.priority}</span>
                    </div>
                  </td>
                  <td className="text-muted">{req.date}</td>
                  <td className="text-center">
                    <div className="action-button-group">
                      <button className="btn-action-icon edit">
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn-action-icon delete">
                        <i className="bi bi-trash"></i>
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
  );
};

export default RequestorDashboard;