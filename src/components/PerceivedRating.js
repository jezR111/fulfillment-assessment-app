// src/components/PerceivedRating.js

import React, { useState } from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js';
import { FULFILMENT_AREAS } from '../data/assessmentData';

// Register Chart.js components needed for the Radar chart.
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

// Component for the user to rate their perceived fulfilment.
function PerceivedRating({ onComplete, initialScores }) {
  // State to hold the current scores from the sliders.
  const [scores, setScores] = useState(initialScores);

  // Handles changes from any of the range sliders.
  const handleSliderChange = (area, value) => {
    setScores(prevScores => ({
      ...prevScores,
      [area]: Number(value),
    }));
  };
  
  // Chart configuration for the radar display.
  const chartData = {
    labels: FULFILMENT_AREAS,
    datasets: [
      {
        label: 'Perceived Fulfilment',
        data: Object.values(scores),
        backgroundColor: 'rgba(255, 159, 64, 0.4)', // Soft Orange
        borderColor: 'rgba(255, 159, 64, 1)',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    scales: {
      r: {
        angleLines: { display: true },
        suggestedMin: 0,
        suggestedMax: 10,
        pointLabels: {
          font: { size: 14, weight: 'bold' }
        },
        ticks: {
          stepSize: 2,
          backdropColor: 'rgba(0, 0, 0, 0)',
          color: '#444'
        }
      },
    },
    plugins: {
        tooltip: {
            callbacks: {
                label: (context) => `${context.label}: ${context.raw}`
            }
        }
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="perceived-rating-container">
      <h2>Step 1: Rate Your Perceived Fulfilment</h2>
      <p>Drag the sliders to rate your current level of fulfilment in each area from 0 (Not Fulfilled) to 10 (Fully Fulfilled).</p>
      
      <div className="content-wrapper">
        <div className="chart-container" style={{ height: '450px', width: '450px' }}>
          <Radar data={chartData} options={chartOptions} />
        </div>

        <div className="sliders-container">
          {FULFILMENT_AREAS.map(area => (
            <div key={area} className="slider-group">
              <label htmlFor={`${area}-slider`}>{area}: <strong>{scores[area]}</strong></label>
              <input
                id={`${area}-slider`}
                type="range"
                min="0"
                max="10"
                step="0.5"
                value={scores[area]}
                onChange={(e) => handleSliderChange(area, e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>
      
      <button onClick={() => onComplete(scores)} className="btn-primary">
        Continue to Questions
      </button>
    </div>
  );
}

export default PerceivedRating;