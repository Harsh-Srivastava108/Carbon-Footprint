// src/container/Settings.jsx
import React from 'react';
import { useTheme } from './ThemeContext.jsx';
import './settings.css'; 

export default function Settings({ onLogout }) {
  const { theme, toggleTheme } = useTheme(); 

  return (
    <div className="settings-page">
      <h1>Settings & Profile</h1>
      
      <div className="settings-card dashboard-card">
        <h2>Appearance</h2>
        <div className="setting-item">
          <span>Dark Mode</span>
          <label className="switch">
            <input 
              type="checkbox" 
              onChange={toggleTheme} 
              checked={theme === 'dark'} 
            />
            <span className="slider round"></span>
          </label>
        </div>
      </div>

      <div className="settings-card dashboard-card">
        <h2>Account</h2>
        <div className="setting-item">
          <span>Log Out</span>
          <button className="logout-button" onClick={onLogout}>
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}