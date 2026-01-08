import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Rainfall } from './pages/Rainfall';
import { Cyclones } from './pages/Cyclones';
import { Districts } from './pages/Districts';
import { Forecast } from './pages/Forecast';
import { Login } from './pages/Login';

// Simple Auth Guard
const ProtectedRoute = () => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="rainfall" element={<Rainfall />} />
            <Route path="cyclones" element={<Cyclones />} />
            <Route path="districts" element={<Districts />} />
            <Route path="forecast" element={<Forecast />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
