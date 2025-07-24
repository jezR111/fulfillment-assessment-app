// src/App.js

import React, { useState } from 'react';
import Introduction from './components/Introduction';
import PerceivedRating from './components/PerceivedRating';
import ActualAssessment from './components/ActualAssessment';
import ResultsDisplay from './components/ResultsDisplay';
import { FULFILMENT_AREAS } from './data/assessmentData';
import './App.css';

// The main application component that orchestrates the entire assessment flow.
function App() {
  // State to manage the current step of the assessment (0: Intro, 1: Perceived, 2: Actual, 3: Results)
  const [step, setStep] = useState(0);

  // State to store the user's perceived fulfilment scores for each area.
  // Initialized with a default value of 5 for all areas.
  const [perceivedScores, setPerceivedScores] = useState(
    FULFILMENT_AREAS.reduce((acc, area) => ({ ...acc, [area]: 5 }), {})
  );

  // State to store the calculated "actual" scores from the questionnaire.
  // Initialized with 0 for all areas.
  const [actualScores, setActualScores] = useState(
    FULFILMENT_AREAS.reduce((acc, area) => ({ ...acc, [area]: 0 }), {})
  );

  // --- Navigation Functions ---
  const handleBegin = () => setStep(1);
  const handlePerceivedComplete = (scores) => {
    setPerceivedScores(scores);
    setStep(2);
  };
  const handleActualComplete = (scores) => {
    setActualScores(scores);
    setStep(3);
  };
  const handleRetake = () => {
    // Reset all scores to their initial state and go back to the beginning.
    setPerceivedScores(FULFILMENT_AREAS.reduce((acc, area) => ({ ...acc, [area]: 5 }), {}));
    setActualScores(FULFILMENT_AREAS.reduce((acc, area) => ({ ...acc, [area]: 0 }), {}));
    setStep(0);
  };

  // --- Render Logic ---
  // Renders the component corresponding to the current step.
  const renderStep = () => {
    switch (step) {
      case 0:
        return <Introduction onBegin={handleBegin} />;
      case 1:
        return <PerceivedRating onComplete={handlePerceivedComplete} initialScores={perceivedScores} />;
      case 2:
        return <ActualAssessment onComplete={handleActualComplete} />;
      case 3:
        return <ResultsDisplay perceivedScores={perceivedScores} actualScores={actualScores} onRetake={handleRetake} />;
      default:
        return <Introduction onBegin={handleBegin} />;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Jezza’s 8 Areas of Fulfilment</h1>
      </header>
      <main className="App-main">
        {renderStep()}
      </main>
      <footer className="App-footer">
        <p>© 2025 Holistic Health Services</p>
      </footer>
    </div>
  );
}

export default App;