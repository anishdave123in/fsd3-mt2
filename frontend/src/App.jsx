import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SubmitComplaint from "./pages/SubmitComplaint.jsx";
import Complaints from "./pages/Complaints.jsx";
import ComplaintDetails from "./pages/ComplaintDetails.jsx";

const ROLL_NO = import.meta.env.VITE_ROLL_NO || "YOUR_ROLL_NUMBER";
const STUDENT_NAME = import.meta.env.VITE_STUDENT_NAME || "YOUR_NAME";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {/* Footer appears on every page */}
      <footer className="footer">
        Roll No: {ROLL_NO} &nbsp;|&nbsp; Name: {STUDENT_NAME}
      </footer>
    </div>
  );
}
