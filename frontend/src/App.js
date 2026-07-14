import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import './App.css';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Colleges from './pages/Colleges';
import Scholarships from './pages/Scholarships';
import Alumni from './pages/Alumni';
import AIChat from './pages/AIChat';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import CareerAssessment from './pages/CareerAssessment';
import ROICalculator from './pages/ROICalculator';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/aichat" element={<AIChat />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/career-assessment" element={<CareerAssessment />} />
          <Route path="/roi-calculator" element={<ROICalculator />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
