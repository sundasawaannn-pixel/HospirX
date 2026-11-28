import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/darkThemeGlobal.css";
import Home from "./Pages/Home.jsx";
import HospitalDetails from "./Pages/HospitalDetails.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/contact.jsx";
import Hospitals from "./Pages/Hospitals.jsx";
import Login from "./Pages/login.jsx";
import Signup from "./Pages/Signup.jsx";
import Roles from "./Pages/Roles.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import AdminHospitals from "./admin/AdminHospitals.jsx";
import AdminUsers from "./admin/AdminUsers.jsx";
import DoctorDashboard from "./doctor/DoctorDashboard.jsx";
import PatientDashboard from "./patient/PatientDashboard.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/hospitals" element={<Hospitals />} />
        <Route path="/hospital/:id" element={<HospitalDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/roles" element={<Roles />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/hospitals" element={<AdminHospitals />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
