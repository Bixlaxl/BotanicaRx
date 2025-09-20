// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import ManagerDashboard from "./pages/ManagerDashboard";
import ReceptionistHome from "./pages/ReceptionistHome";
import ComingSoon from "./pages/ComingSoon";
import DipPage from "./pages/DipPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/receptionist" element={<ReceptionistHome />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/dip" element={<DipPage />} />
      </Routes>
    </BrowserRouter>
  );
}
