import React, { useState } from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { FULFILMENT_AREAS_DATA } from '../data/assessmentData';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

function PerceivedRating({ onComplete, initialScores }) {
  const areaNames = FULFILMENT_AREAS_DATA.map(area => area.name);
  const [scores, setScores] = useState(initialScores);

  const handleSliderChange = (areaName, value) => {
    setScores(prevScores => ({ ...prevScores, [areaName]: Number(value) }));
  };
  
  const chartData = {
    labels: areaNames,
    datasets: [
      {
        label: 'Perceived Fulfilment',
        data: FULFILMENT_AREAS_DATA.map(area => scores[area.name]),
        backgroundColor: 'rgba(255, 159, 64, 0.4)',
        borderColor: 'rgba(255, 159, 64, 1)',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    scales: { r: { angleLines: { display: true, color: 'rgba(255, 255, 255, 0.2)' }, suggestedMin: 0, suggestedMax: 10, grid: { color: 'rgba(255, 255, 255, 0.2)' }, pointLabels: { font: { size: 12 }, color: '#e0e0e0' }, ticks: { stepSize: 2, backdropColor: 'rgba(0, 0, 0, 0)', color: '#e0e0e0' } } },
    plugins: { legend: { display: false } },
    maintainAspectRatio: false,
  };

  return (
    <div className="perceived-rating-container">
      <h2>Step 1: Rate Your Perceived Fulfilment</h2>
      <p>Drag the sliders to rate your current level of fulfilment in each area.</p>
      
      <div className="perceived-rating-layout">
        {/* Column 1: Sliders 1-4 */}
        <div className="sliders-column">
          {FULFILMENT_AREAS_DATA.slice(0, 4).map(area => (
            <div key={area.name} className="slider-group-detailed">
              <div className="slider-info">
                <label htmlFor={`${area.name}-slider`}>
                  <span className="area-icon">{area.icon}</span> 
                  {area.name}: <strong>{scores[area.name]}</strong>
                </label>
                {/* NEW: Tooltip structure for the description */}
                <div className="tooltip-container">
                  <span className="info-icon">ⓘ</span>
                  <span className="tooltip-text">{area.description}</span>
                </div>
              </div>
              <input id={`${area.name}-slider`} type="range" min="0" max="10" step="0.5" value={scores[area.name]} onChange={(e) => handleSliderChange(area.name, e.target.value)} />
              <div className="slider-minmax-labels">
                  <span>{area.minLabel}</span>
                  <span>{area.maxLabel}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Column 2: Chart */}
        <div className="chart-container-main">
          <Radar data={chartData} options={chartOptions} />
        </div>

        {/* Column 3: Sliders 5-8 */}
        <div className="sliders-column">
          {FULFILMENT_AREAS_DATA.slice(4, 8).map(area => (
            <div key={area.name} className="slider-group-detailed">
              <div className="slider-info">
                <label htmlFor={`${area.name}-slider`}>
                  <span className="area-icon">{area.icon}</span> 
                  {area.name}: <strong>{scores[area.name]}</strong>
                </label>
                {/* NEW: Tooltip structure for the description */}
                <div className="tooltip-container">
                  <span className="info-icon">ⓘ</span>
                  <span className="tooltip-text">{area.description}</span>
                </div>
              </div>
              <input id={`${area.name}-slider`} type="range" min="0" max="10" step="0.5" value={scores[area.name]} onChange={(e) => handleSliderChange(area.name, e.target.value)} />
              <div className="slider-minmax-labels">
                  <span>{area.minLabel}</span>
                  <span>{area.maxLabel}</span>
              </div>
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
