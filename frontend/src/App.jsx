import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import './index.css';
import './App.css';
import React from 'react';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<Register />} /> {/* FIXED */}
        <Route path="/login" element={<Login />} />
       <Route path="/" element={<Dashboard />} /> {/* Default Home */}
      </Routes>
    </Router>
  );
}

export default App;
