import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Dashboard.css";



const Dashboard = () => {
  return (
    <div className="dashboard-page">

      {/* PAGE HEADER */}
      <div className="dashboard-header">
        <h4>Dashboard</h4>

        <div className="header-actions">
          <input
            type="text"
            className="form-control"
            placeholder="Search requests..."
          />
          <div className="notify">
           <i class="bi bi-bell"></i>  <span>3</span>
          </div>
        </div>
      </div>

      {/* CONTENT WRAPPER */}
      <div className="dashboard-content">

        {/* WELCOME BANNER */}
        <div className="welcome-banner">
          <div>
            <h3>Welcome to Service Request Management</h3>
            <p>
              Track, manage, and resolve service requests efficiently across all departments.
            </p>

            <div className="banner-actions">
              <Link to="/requester-dashboard">
              <button className="btn btn-light">Raise Request</button>
              </Link>
              <Link to="/service-request">
              <button className="btn btn-outline-light">
                View All Requests →
              </button>
              </Link>
            </div>
          </div>
        </div>

        {/* STATS GRID */}
        <div className="row g-4 mt-4">
          <div className="col-xl-3 col-md-6">
            <div className="stat-box blue">
              <p>Total Requests</p>
              <h2>8</h2>
              <small>+12% from last month</small>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="stat-box orange">
              <p>Pending</p>
              <h2>3</h2>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="stat-box purple">
              <p>In Progress</p>
              <h2>2</h2>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="stat-box green">
              <p>Completed</p>
              <h2>3</h2>
            </div>
          </div>
        </div>

        {/* ROLE DASHBOARDS */}
        <div className="row g-4 mt-4">
  
  <div className="col-md-4">
    <Link to="/requester-dashboard" className="role-link">
      <div className="role-box">
        <h6>Requester Dashboard</h6>
        <p>Raise and track requests</p>
      </div>
    </Link>
  </div>

  <div className="col-md-4">
    <Link to="/hod-dashboard" className="role-link">
      <div className="role-box">
        <h6>HOD Dashboard</h6>
        <p>Approve and monitor</p>
      </div>
    </Link>
  </div>

  <div className="col-md-4">
    <Link to="/technician-dashboard" className="role-link">
      <div className="role-box">
        <h6>Technician Dashboard</h6>
        <p>Manage assignments</p>
      </div>
    </Link>
  </div>

</div>


        {/* RECENT REQUESTS */}
<div className="recent-section mt-4">
  <div className="section-header">
    <h3>Recent Service Requests</h3>
    <a href="#">View all →</a>
  </div>

  {/* REQUEST 1 */}
  <div className="request-card">
    <div className="left">
      <div className="top-line">
        <span className="req-id">SR-2024-001</span>
        <span className="status-badge in-progress">In Progress</span>
        <span className="priority high">⚠ High</span>
      </div>

      <div className="title">Laptop not starting</div>
      <div className="meta">IT Department • Alice Cooper</div>
    </div>

    <div className="date">1/15/2024</div>
  </div>

  {/* REQUEST 2 */}
  <div className="request-card">
    <div className="left">
      <div className="top-line">
        <span className="req-id">SR-2024-002</span>
        <span className="status-badge pending">Pending</span>
        <span className="priority high">⚠ High</span>
      </div>

      <div className="title">AC not cooling</div>
      <div className="meta">Maintenance • Bob Martin</div>
    </div>

    <div className="date">1/15/2024</div>
  </div>

  {/* REQUEST 3 */}
  <div className="request-card">
    <div className="left">
      <div className="top-line">
        <span className="req-id">SR-2024-003</span>
        <span className="status-badge completed">Completed</span>
        <span className="priority low">↓ Low</span>
      </div>

      <div className="title">Install Visual Studio</div>
      <div className="meta">IT Department • Carol White</div>
    </div>

    <div className="date">1/14/2024</div>
  </div>

  {/* REQUEST 4 */}
  <div className="request-card">
    <div className="left">
      <div className="top-line">
        <span className="req-id">SR-2024-004</span>
        <span className="status-badge in-progress">In Progress</span>
        <span className="priority medium">– Medium</span>
      </div>

      <div className="title">WiFi connectivity issues</div>
      <div className="meta">IT Department • David Lee</div>
    </div>

    <div className="date">1/14/2024</div>
  </div>
</div>


      </div>
    </div>
  );
};

export default Dashboard;
