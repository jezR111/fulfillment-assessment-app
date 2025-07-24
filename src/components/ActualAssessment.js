// src/components/ActualAssessment.js

import React, { useState } from 'react';
import { FULFILMENT_AREAS, ACTUAL_ASSESSMENT_QUESTIONS } from '../data/assessmentData';

// Component for the multi-step questionnaire to determine "actual" scores.
function ActualAssessment({ onComplete }) {
  // Index of the current area being assessed.
  const [currentAreaIndex, setCurrentAreaIndex] = useState(0);
  // Stores the user's answers.
  const [answers, setAnswers] = useState({});

  const currentArea = FULFILMENT_AREAS[currentAreaIndex];
  const questions = ACTUAL_ASSESSMENT_QUESTIONS[currentArea] || [];
  
  // Progress percentage for the progress bar.
  const progress = ((currentAreaIndex) / FULFILMENT_AREAS.length) * 100;

  // Handles user input for any question type.
  const handleAnswerChange = (qIndex, value) => {
    setAnswers(prev => ({
      ...prev,
      [`${currentArea}-${qIndex}`]: value
    }));
  };

  // Moves to the next area or finishes the assessment.
  const handleNext = () => {
    if (currentAreaIndex < FULFILMENT_AREAS.length - 1) {
      setCurrentAreaIndex(prev => prev + 1);
    } else {
      calculateAndSubmitFinalScores();
    }
  };

  // Calculates the final scores and passes them to the parent component.
  const calculateAndSubmitFinalScores = () => {
    let finalScores = {};

    FULFILMENT_AREAS.forEach(area => {
      const areaQuestions = ACTUAL_ASSESSMENT_QUESTIONS[area] || [];
      let totalScore = 0;
      let questionCount = areaQuestions.length;

      areaQuestions.forEach((q, qIndex) => {
        const answerKey = `${area}-${qIndex}`;
        const rawValue = answers[answerKey];

        if(rawValue === undefined) {
            // Assign a neutral score if a question was skipped
            totalScore += 5; 
            return;
        }

        switch (q.type) {
          case 'slider':
            totalScore += Number(rawValue);
            break;
          case 'yesno':
            totalScore += rawValue === 'Yes' ? q.value : 0;
            break;
          case 'mcq':
            totalScore += q.values[Number(rawValue)] || 0;
            break;
          default:
            break;
        }
      });
      // Average the score for the area.
      finalScores[area] = questionCount > 0 ? parseFloat((totalScore / questionCount).toFixed(1)) : 0;
    });

    onComplete(finalScores);
  };
  
  // Renders the correct input type for a given question.
  const renderQuestion = (q, qIndex) => {
    const answerKey = `${currentArea}-${qIndex}`;
    const value = answers[answerKey];

    switch (q.type) {
      case 'slider':
        return (
          <div className="slider-group-question">
            <label>{q.question} <strong>({value || 0})</strong></label>
            <input type="range" min="0" max="10" step="1" value={value || 0} onChange={(e) => handleAnswerChange(qIndex, e.target.value)} />
          </div>
        );
      case 'yesno':
        return (
          <div className="yesno-group">
            <p>{q.question}</p>
            <button onClick={() => handleAnswerChange(qIndex, 'Yes')} className={value === 'Yes' ? 'selected' : ''}>Yes</button>
            <button onClick={() => handleAnswerChange(qIndex, 'No')} className={value === 'No' ? 'selected' : ''}>No</button>
          </div>
        );
      case 'mcq':
        return (
          <div className="mcq-group">
            <p>{q.question}</p>
            {q.options.map((option, index) => (
              <button key={index} onClick={() => handleAnswerChange(qIndex, index)} className={value === index ? 'selected' : ''}>{option}</button>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="actual-assessment-container">
      <h2>Step 2: Objective Assessment</h2>
      
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="progress-text">{`Assessing Area ${currentAreaIndex + 1} of ${FULFILMENT_AREAS.length}`}</p>
      
      <div className="question-area">
        <h3>{currentArea}</h3>
        {questions.map((q, index) => (
          <div key={index} className="question-card">
            {renderQuestion(q, index)}
          </div>
        ))}
      </div>

      <button onClick={handleNext} className="btn-primary">
        {currentAreaIndex < FULFILMENT_AREAS.length - 1 ? 'Next Area' : 'See My Results'}
      </button>
    </div>
  );
}

export default ActualAssessment;