import React, { useState, useMemo } from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { FULFILMENT_AREAS_DATA } from '../data/assessmentData';
// THIS IS THE CORRECTED IMPORT
import generatePdf from './ReportGenerator';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

function ResultsDisplay({ perceivedScores, actualScores, onRetake }) {
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const areaNames = FULFILMENT_AREAS_DATA.map(area => area.name);

  const chartData = {
    labels: areaNames,
    datasets: [
      {
        label: 'Perceived Score',
        data: FULFILMENT_AREAS_DATA.map(area => perceivedScores[area.name]),
        backgroundColor: 'rgba(255, 159, 64, 0.4)',
        borderColor: 'rgba(255, 159, 64, 1)',
        borderWidth: 2,
      },
      {
        label: 'Actual Score',
        data: FULFILMENT_AREAS_DATA.map(area => actualScores[area.name]),
        backgroundColor: 'rgba(54, 162, 235, 0.4)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    scales: {
      r: {
        angleLines: { display: true, color: 'rgba(255, 255, 255, 0.2)' },
        suggestedMin: 0,
        suggestedMax: 10,
        grid: { color: 'rgba(255, 255, 255, 0.2)' },
        pointLabels: { font: { size: 12 }, color: '#e0e0e0' },
        ticks: { stepSize: 2, backdropColor: 'rgba(0,0,0,0)', color: '#e0e0e0' }
      },
    },
    plugins: { legend: { position: 'top', labels: { color: '#e0e0e0' } }},
    maintainAspectRatio: false,
  };

  const insights = useMemo(() => {
    let lowestArea = { name: '', score: 11, icon: '' };
    let highestArea = { name: '', score: -1, icon: '' };
    let largestDiscrepancyArea = { name: '', icon: '' };
    let maxDiscrepancy = -1;
    let totalScore = 0;

    FULFILMENT_AREAS_DATA.forEach(area => {
      const actual = actualScores[area.name];
      const perceived = perceivedScores[area.name];
      if (actual === undefined || perceived === undefined) return;

      const discrepancy = Math.abs(actual - perceived);
      totalScore += actual;

      if (actual < lowestArea.score) lowestArea = { name: area.name, score: actual, icon: area.icon };
      if (actual > highestArea.score) highestArea = { name: area.name, score: actual, icon: area.icon };
      if (discrepancy > maxDiscrepancy) {
        maxDiscrepancy = discrepancy;
        largestDiscrepancyArea = { name: area.name, icon: area.icon };
      }
    });
    
    const overallScore = parseFloat((totalScore / FULFILMENT_AREAS_DATA.length).toFixed(1));
    return { lowestArea, highestArea, largestDiscrepancyArea, overallScore };
  }, [actualScores, perceivedScores]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userInfo.name && userInfo.email) {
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
        <div className="chart-container" style={{ height: '450px', width: '450px' }}>
          <Radar data={chartData} options={chartOptions} />
        </div>
        <div className="insights-container">
          <div className="overall-score-card">
            <h4>Overall Fulfilment</h4>
            <p className="overall-score-value">{insights.overallScore} / 10</p>
            <p>This is the average of your scores across all areas.</p>
          </div>
          <h3>Key Insights</h3>
          <div className="insight-card">
            <span className="insight-icon">⬆️ {insights.highestArea.icon}</span>
            <h4>Strongest Area</h4>
            <p>Your highest objective score is in <strong>{insights.highestArea.name}</strong> with a score of <strong>{insights.highestArea.score}</strong>. This is your current powerhouse!</p>
          </div>
          <div className="insight-card">
            <span className="insight-icon">⬇️ {insights.lowestArea.icon}</span>
            <h4>Lowest Score Area</h4>
            <p>Your area with the most potential for growth is <strong>{insights.lowestArea.name}</strong> with a score of <strong>{insights.lowestArea.score}</strong>.</p>
          </div>
          <div className="insight-card">
            <span className="insight-icon">🤔 {insights.largestDiscrepancyArea.icon}</span>
            <h4>Largest Reality Gap</h4>
            <p>The biggest difference between perception and reality is in <strong>{insights.largestDiscrepancyArea.name}</strong>. Reflecting here can be powerful.</p>
          </div>
          <div className="cta-container">
            <h3>Get Your Detailed Report</h3>
            {isSubmitted ? (
              <div className="success-message">
                <p>Your PDF report has been downloaded! For a real app, this would be emailed to {userInfo.email}.</p>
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
      <button onClick={onRetake} className="btn-secondary">Retake Assessment</button>
    </div>
  );
}

export default ResultsDisplay;