// import { useState } from 'react'
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Layout from "./component/Layout";
// import Dashboard from "./component/Dashboard"
// import RequestorDashboard from "./component/RequestorDashboard"
// import HodDashboard from "./component/HodDashboard"
// import TechnicianDashboard from "./component/TechnicianDashboard"
// import ServiceRequest from "./component/ServiceRequest"
// import RequestStatus from "./component/RequestStatus"
// import ServiceDepartments from "./component/ServiceDepartments"
// import DepartmentPersons from "./component/DepartmentPersons"
// import ServiceTypes from "./component/ServiceTypes"
// import RequestTypes from "./component/RequestTypes"
// import TypeWise from "./component/TypeWise"

// function App() {
  
//   return (
//     <>
//       <BrowserRouter>
//       <Routes>
//         <Route element={<Layout />}>
//           <Route path="/" element={<Dashboard />} />
//           <Route path="/requester-dashboard" element={<RequestorDashboard />} />
//           <Route path="/hod-dashboard" element={<HodDashboard />} />
//           <Route path="/technician-dashboard" element={<TechnicianDashboard />} />
//           <Route path="/service-request" element={<ServiceRequest />} />
//           <Route path="/request-status" element={<RequestStatus />} />
//           <Route path="/service-departments" element={<ServiceDepartments />} />
//           <Route path="/department-persons" element={<DepartmentPersons />} />
//           <Route path="/service-types" element={<ServiceTypes />} />
//           <Route path="/request-types" element={<RequestTypes />} />
//           <Route path="/type-person-mapping" element={<TypeWise />} />
          
//         </Route>
//       </Routes>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App


// // import Sidebar from "./component/Sidebar";
// // import Dashboard from "./component/Dashboard";

// // function App() {
// //   return (
// //     <>
// //      <div className="d-flex">
// //        <Sidebar />
// //       <Dashboard />
// //      </div>
// //     </>
// //   );
// // }

// // export default App;



import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./components/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LandingPage from "./components/LandingPage.jsx";
import Login from "./components/Login";
import Layout from "./components/Layout";

// ADMIN
import Dashboard from "./components/Dashboard";
import ServiceDepartments from "./components/ServiceDepartments";
import ServiceTypes from "./components/ServiceTypes";
import ServiceRequest from "./components/ServiceRequest";
import TypeWise from "./components/TypeWise";
import DepartmentPersons from "./components/DepartmentPersons";
import RequestTypes from "./components/RequestTypes.jsx";

// HOD
import HodDashboard from "./components/HodDashboard";

// TECHNICIAN
import TechnicianDashboard from "./components/TechnicianDashboard";

// REQUESTOR
import RequestorDashboard from "./components/RequestorDashboard";

// COMMON
import RequestStatus from "./components/RequestStatus";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage/>}/>
          {/* LOGIN */}
          <Route path="/login" element={<Login />} />

          {/* ADMIN ROUTES */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="service_dept" element={<ServiceDepartments />} />
            <Route path="service-types" element={<ServiceTypes />} />
            <Route path="service-request-types" element={<RequestTypes/>} />
            <Route path="service-type-wise-person" element={<TypeWise />} />
            <Route path="department-personnel" element={<DepartmentPersons />} />
            <Route path="service-requests" element={<ServiceRequest/>} />
            <Route path="request-status" element={<RequestStatus />} />
          </Route>

          {/* HOD ROUTES */}
          <Route
            path="/hod"
            element={
              <ProtectedRoute allowedRoles={["hod"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<HodDashboard />} />
            <Route path="department-personnel" element={<DepartmentPersons />} />
            {/* <Route path="service-requests" element={<ServiceRequests />} /> */}
          </Route>

          {/* TECHNICIAN ROUTES */}
          <Route
            path="/technician"
            element={
              <ProtectedRoute allowedRoles={["technician"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<TechnicianDashboard />} />
            {/* <Route path="service-requests" element={<ServiceRequests />} /> */}
            <Route path="request-status" element={<RequestStatus />} />
          </Route>

          {/* REQUESTOR ROUTES */}
          <Route
            path="/requestor"
            element={
              <ProtectedRoute allowedRoles={["requestor"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<RequestorDashboard />} />
            {/* <Route path="service-requests" element={<ServiceRequests />} /> */}
            <Route path="request-status" element={<RequestStatus />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;