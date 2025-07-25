import React, { useState } from 'react';
import Introduction from './components/Introduction';
import PerceivedRating from './components/PerceivedRating';
import ActualAssessment from './components/ActualAssessment';
import ResultsDisplay from './components/ResultsDisplay';
import { FULFILMENT_AREAS_DATA } from './data/assessmentData';
import './App.css';

function App() {
  const [step, setStep] = useState(0);

  const [perceivedScores, setPerceivedScores] = useState(
    FULFILMENT_AREAS_DATA.reduce((acc, area) => ({ ...acc, [area.name]: 5 }), {})
  );

  const [actualScores, setActualScores] = useState(
    FULFILMENT_AREAS_DATA.reduce((acc, area) => ({ ...acc, [area.name]: 0 }), {})
  );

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
    setPerceivedScores(FULFILMENT_AREAS_DATA.reduce((acc, area) => ({ ...acc, [area.name]: 5 }), {}));
    setActualScores(FULFILMENT_AREAS_DATA.reduce((acc, area) => ({ ...acc, [area.name]: 0 }), {}));
    setStep(0);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return <Introduction onBegin={handleBegin} />;
      case 1:
        return <PerceivedRating onComplete={handlePerceivedComplete} initialScores={perceivedScores} />;
      case 2:
        return <ActualAssessment onComplete={handleActualComplete} />;
      case 3:
        // THIS IS THE CORRECTED LINE
        return <ResultsDisplay perceivedScores={perceivedScores} actualScores={actualScores} onRetake={handleRetake} />;
      default:
        return <Introduction onBegin={handleBegin} />;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>8 Areas of Fulfillment</h1>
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
