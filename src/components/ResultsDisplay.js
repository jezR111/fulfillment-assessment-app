// src/components/ResultsDisplay.js

import React, { useState, useMemo } from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { FULFILMENT_AREAS } from '../data/assessmentData';
import generatePdf from './ReportGenerator';

// Register Chart.js components needed for the Radar chart with a legend.
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

// Component to display the final results, insights, and email form.
function ResultsDisplay({ perceivedScores, actualScores, onRetake }) {
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Memoize calculations to avoid re-computing on every render.
  const insights = useMemo(() => {
    let lowestArea = '';
    let lowestScore = 11;
    let largestDiscrepancyArea = '';
    let maxDiscrepancy = -1;

    FULFILMENT_AREAS.forEach(area => {
      const actual = actualScores[area];
      const perceived = perceivedScores[area];
      const discrepancy = Math.abs(actual - perceived);

      // Find the area with the lowest actual score
      if (actual < lowestScore) {
        lowestScore = actual;
        lowestArea = area;
      }

      // Find the area with the largest gap between perceived and actual scores
      if (discrepancy > maxDiscrepancy) {
        maxDiscrepancy = discrepancy;
        largestDiscrepancyArea = area;
      }
    });

    return { lowestArea, lowestScore, largestDiscrepancyArea, maxDiscrepancy };
  }, [actualScores, perceivedScores]);

  // Chart configuration for the comparison radar display.
  const chartData = {
    labels: FULFILMENT_AREAS,
    datasets: [
      {
        label: 'Perceived Score',
        data: Object.values(perceivedScores),
        backgroundColor: 'rgba(255, 159, 64, 0.4)', // Soft Orange
        borderColor: 'rgba(255, 159, 64, 1)',
        borderWidth: 2,
      },
      {
        label: 'Actual Score',
        data: Object.values(actualScores),
        backgroundColor: 'rgba(54, 162, 235, 0.4)', // Light Blue
        borderColor: 'rgba(54, 162, 235, 1)',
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
        pointLabels: { font: { size: 14, weight: 'bold' }},
        ticks: { stepSize: 2, backdropColor: 'rgba(0,0,0,0)' }
      },
    },
    plugins: { legend: { position: 'top' }},
    maintainAspectRatio: false,
  };

  // Handles input changes for the name and email form.
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
  };

  // Handles the form submission to generate the PDF.
  const handleSubmit = (e) => {
    e.preventDefault();
    if (userInfo.name && userInfo.email) {
      // NOTE: This only generates a client-side PDF.
      // For actual emailing, you would integrate an email service here (e.g., EmailJS, SendGrid).
      generatePdf(userInfo, perceivedScores, actualScores);
      setIsSubmitted(true);
    } else {
      alert("Please enter your name and email.");
    }
  };

  return (
    <div className="results-container">
      <h2>Your Fulfilment Wheel</h2>
      <div className="results-content-wrapper">
        <div className="chart-container" style={{ height: '500px', width: '500px' }}>
          <Radar data={chartData} options={chartOptions} />
        </div>
        <div className="insights-container">
          <h3>Key Insights</h3>
          <div className="insight-card">
            <h4>Lowest Score Area</h4>
            <p>Your lowest objective score is in <strong>{insights.lowestArea}</strong> with a score of <strong>{insights.lowestScore}</strong>. This is a great place to focus your attention for growth.</p>
          </div>
          <div className="insight-card">
            <h4>Largest Reality Gap</h4>
            <p>The biggest difference between your perception and the objective score is in <strong>{insights.largestDiscrepancyArea}</strong>. Reflecting on why this gap exists can be a powerful exercise.</p>
          </div>

          <div className="cta-container">
            <h3>Get Your Detailed Report</h3>
            {isSubmitted ? (
              <div className="success-message">
                <p>Your PDF report has been downloaded! Check your browser's downloads. For a real app, this would be emailed to {userInfo.email}.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="email-form">
                <p>Enter your details to receive a personalized PDF report with tips for each area.</p>
                <input type="text" name="name" placeholder="Your Name" value={userInfo.name} onChange={handleInputChange} required />
                <input type="email" name="email" placeholder="Your Email" value={userInfo.email} onChange={handleInputChange} required />
                <button type="submit" className="btn-primary">Download My Report</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <button onClick={onRetake} className="btn-secondary">
        Retake Assessment
      </button>
    </div>
  );
}

export default ResultsDisplay;