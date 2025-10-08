import React, { useState, useEffect } from 'react';
import './Quiz.css';

const API_URL = 'http://localhost:5001/api';

const Quiz = ({ quizConfig, username, onQuizComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuiz = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`${API_URL}/generate-quiz`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(quizConfig),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to fetch quiz');
        setQuestions(data.questions);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [quizConfig]);

  const handleOptionClick = (option) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === questions[currentQuestionIndex].correct_answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = async () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      try {
        await fetch(`${API_URL}/save-score`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username,
                subject: quizConfig.subject,
                score: `${score}/${questions.length}`
            })
        });
      } catch (err) {
        console.error("Failed to save score", err);
      }
      onQuizComplete();
    }
  };
  
  if (loading) return <div className="quiz-container loading">Generating your quiz with AI...</div>;
  if (error) return <div className="quiz-container error">Error: {error}</div>;
  if (questions.length === 0) return <div className="quiz-container">No questions available.</div>;

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>{quizConfig.topic}</h2>
        <div className="quiz-progress">Question {currentQuestionIndex + 1} of {questions.length}</div>
      </div>
      <div className="question-box">
        <h3>{currentQuestion.question}</h3>
      </div>
      <div className="options-grid">
        {currentQuestion.options.map((option, index) => {
          let btnClass = 'option-btn';
          if (isAnswered) {
            if (option === currentQuestion.correct_answer) {
              btnClass += ' correct';
            } else if (option === selectedOption) {
              btnClass += ' incorrect';
            }
          }
          return (
            <button key={index} className={btnClass} onClick={() => handleOptionClick(option)} disabled={isAnswered}>
              {option}
            </button>
          );
        })}
      </div>
      {isAnswered && (
        <button className="btn next-btn" onClick={handleNextQuestion}>
          {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
        </button>
      )}
    </div>
  );
};

export default Quiz;