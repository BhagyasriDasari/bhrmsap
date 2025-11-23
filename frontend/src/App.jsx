import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import RegisterOrg from './pages/RegisterOrg';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Teams from './pages/Teams';
import NavBar from './components/NavBar';

function requireAuth() {
  return !!localStorage.getItem('token');
}

function PrivateRoute({ children }) {
  if (!requireAuth()) {
    return <Navigate to='/login' replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <div style={{ padding: 20 }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<RegisterOrg />} />
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/employees" element={<PrivateRoute><Employees /></PrivateRoute>} />
          <Route path="/teams" element={<PrivateRoute><Teams /></PrivateRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
