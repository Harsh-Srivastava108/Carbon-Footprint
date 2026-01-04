import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './container/dashboard.jsx';
import Analytics from './container/analytics.jsx';
import AppLayout from './container/AppLayout.jsx';
import Settings from './container/settings.jsx';
import LoginPage from './container/LoginPage.jsx';
import SignUpPage from './container/SignUpPage.jsx';
import './container/style.css';
import { mockApi } from './container/mockApi.js';

function App() {
  const [footprintData, setFootprintData] = useState(null);
  const [footprintScore, setFootprintScore] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleDataLog = async (data) => {
    setFootprintData(data);
    const response = await mockApi.calculate(data);
    setFootprintScore(response.data.score);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setFootprintData(null);
    setFootprintScore(null);
    console.log("User logged out.");
  };

  if (!isAuthenticated) {
    return (
      <Routes>
          <Route path="/login" element={<LoginPage onLogin={() => setIsAuthenticated(true)} />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="*" element={<Navigate to="/login" />} /> 
      </Routes>
    );
  }

  return (
    <AppLayout>
      <Routes>
        <Route
          path="/"
          element={<Dashboard
            footprintData={footprintData}
            footprintScore={footprintScore}
            handleDataLog={handleDataLog}
          />}
        />
        <Route
          path="/analytics"
          element={<Analytics
            footprintData={footprintData}
            footprintScore={footprintScore}
          />}
        />

        <Route path="/settings" element={<Settings onLogout={handleLogout} />} />

         <Route path="/login" element={<Navigate to="/" />} />
         
      </Routes>
    </AppLayout>
  );
}

export default App;