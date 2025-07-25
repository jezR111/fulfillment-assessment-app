import React, { useState } from 'react';
import { FULFILMENT_AREAS_DATA, ACTUAL_ASSESSMENT_QUESTIONS } from '../data/assessmentData';

function ActualAssessment({ onComplete }) {
  const [currentAreaIndex, setCurrentAreaIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentArea = FULFILMENT_AREAS_DATA[currentAreaIndex];
  const questions = ACTUAL_ASSESSMENT_QUESTIONS[currentArea.name] || [];
  
  const progress = ((currentAreaIndex) / FULFILMENT_AREAS_DATA.length) * 100;

  const handleAnswerChange = (qIndex, value) => {
    setAnswers(prev => ({ ...prev, [`${currentArea.name}-${qIndex}`]: value }));
  };

  const handleNext = () => {
    const allAnswered = questions.every((q, qIndex) => answers[`${currentArea.name}-${qIndex}`] !== undefined);
    
    if (!allAnswered) {
        alert("Please answer all questions before proceeding.");
        return;
    }

    if (currentAreaIndex < FULFILMENT_AREAS_DATA.length - 1) {
      setCurrentAreaIndex(prev => prev + 1);
    } else {
      calculateAndSubmitFinalScores();
    }
  };

  const calculateAndSubmitFinalScores = () => {
    let finalScores = {};
    FULFILMENT_AREAS_DATA.forEach(area => {
      const areaQuestions = ACTUAL_ASSESSMENT_QUESTIONS[area.name] || [];
      let totalScore = 0;
      let questionCount = areaQuestions.length;

      areaQuestions.forEach((q, qIndex) => {
        const answerKey = `${area.name}-${qIndex}`;
        let rawValue = answers[answerKey];
        if(rawValue === undefined) { totalScore += 5; return; }

        let score = 0;
        switch (q.type) {
          case 'slider':
            score = Number(rawValue);
            break;
          case 'mcq':
            score = q.values[Number(rawValue)] || 0;
            break;
          default: break;
        }

        if (q.isReversed) { score = 12.5 - score; }
        totalScore += score;
      });
      finalScores[area.name] = questionCount > 0 ? parseFloat((totalScore / questionCount).toFixed(1)) : 0;
    });
    onComplete(finalScores);
  };
  
  const renderQuestion = (q, qIndex) => {
    const answerKey = `${currentArea.name}-${qIndex}`;
    const value = answers[answerKey];

    switch (q.type) {
      case 'slider':
        return (
          <div className="slider-group-question">
            {/* UPDATED: Label structure to fix score alignment */}
            <label>
              <span>{q.question}</span>
              <strong>({value !== undefined ? value : '5'})</strong>
            </label>
            <div className="slider-labels">
              <span>{q.minLabel}</span>
              <span>{q.maxLabel}</span>
            </div>
            <input type="range" min="0" max="10" step="1" value={value || '5'} onChange={(e) => handleAnswerChange(qIndex, e.target.value)} />
          </div>
        );
      case 'mcq':
        return (
          <div className="mcq-group">
            <p>{q.question}</p>
            {q.explanation && <p className="question-explanation"><em>{q.explanation}</em></p>}
            {q.options.map((option, index) => (
              <button key={index} type="button" onClick={() => handleAnswerChange(qIndex, index)} className={String(value) === String(index) ? 'selected' : ''}>{option}</button>
            ))}
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="actual-assessment-container">
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="progress-text">{`Assessing Area ${currentAreaIndex + 1} of ${FULFILMENT_AREAS_DATA.length}`}</p>
      
      <div className="question-area">
        {/* UPDATED: h3 structure to restore tooltip */}
        <h3 className="assessment-area-title">
          <span className="area-icon">{currentArea.icon}</span> 
          {currentArea.name}
          <div className="tooltip-container-assessment">
            <span className="info-icon">?</span>
            <span className="tooltip-text">{currentArea.explanation}</span>
          </div>
        </h3>
        <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
            {questions.map((q, index) => (
              <div key={index} className="question-card">
                  {renderQuestion(q, index)}
              </div>
            ))}
            <button type="submit" className="btn-primary">
                {currentAreaIndex < FULFILMENT_AREAS_DATA.length - 1 ? 'Next Area' : 'See My Results'}
            </button>
        </form>
      </div>
    </div>
  );
}

export default ActualAssessment;
