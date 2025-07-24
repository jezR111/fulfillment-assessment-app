// src/components/Introduction.js

import React from 'react';
import { FULFILMENT_AREAS, AREA_DESCRIPTIONS } from '../data/assessmentData';

// Displays the introduction page with descriptions of each area and a start button.
function Introduction({ onBegin }) {
  return (
    <div className="introduction-container">
      <h2>Welcome to Your Holistic Health Assessment</h2>
      <p className="intro-text">This tool is designed to help you gain insight into your overall well-being across eight key areas of life. You will first rate your perceived fulfilment, then answer a few questions for a more objective score.</p>
      
      <div className="areas-grid">
        {FULFILMENT_AREAS.map(area => (
          <div key={area} className="area-card">
            <h3>{area}</h3>
            <p>{AREA_DESCRIPTIONS[area]}</p>
          </div>
        ))}
      </div>

      <button onClick={onBegin} className="btn-primary">
        Begin Assessment
      </button>
    </div>
  );
}

export default Introduction;