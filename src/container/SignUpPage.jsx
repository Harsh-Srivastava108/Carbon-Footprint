// src/container/SignUpPage.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import './AuthForm.css'; // Reusing the same CSS file

export default function SignUpPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // We'll add sign-up logic here later
    console.log('Sign up form submitted');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create an Account</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </div>
          <button type="submit" className="auth-button">Sign Up</button>
        </form>
        <p className="auth-link">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
}