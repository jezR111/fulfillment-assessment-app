// src/components/Introduction.js

import React from 'react';

// Displays a static wheel image and a start button.
function Introduction({ onBegin }) {
  return (
    <div className="introduction-container">
      <h2>Welcome to Your Holistic Health Assessment</h2>
      <p className="intro-text">This tool is designed to help you gain insight into your overall well-being. Click below to begin your journey of self-discovery.</p>
      
      {/* 1a) Display a static wheel image */}
      <img 
        src="/health-wheel.png" // <-- REPLACE WITH YOUR WHEEL IMAGE URL
        alt="Holistic Health Wheel" 
        className="wheel-image"
      />

      <button onClick={onBegin} className="btn-primary">
        Begin Assessment
      </button>
    </div>
  );
}

export default Introduction;