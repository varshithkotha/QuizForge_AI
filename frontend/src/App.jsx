import React, { useState } from 'react';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import Quiz from './components/Quiz.jsx';
import Scoreboard from './components/Scoreboard.jsx';

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('dashboard'); // 'dashboard', 'quiz', 'scoreboard'
  const [quizConfig, setQuizConfig] = useState(null);

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser(null);
    setPage('dashboard');
  };

  const startQuiz = (config) => {
    setQuizConfig(config);
    setPage('quiz');
  };

  const showScoreboard = () => {
    setPage('scoreboard');
  };

  const showDashboard = () => {
    setPage('dashboard');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>QuizForge<span>.ai</span></h1>
        <div>
          <button onClick={showScoreboard} style={{marginRight: '1rem'}}>Scoreboard</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <main className="main-content">
        {page === 'dashboard' && <Dashboard onStartQuiz={startQuiz} />}
        {page === 'quiz' && <Quiz quizConfig={quizConfig} username={user} onQuizComplete={showScoreboard} />}
        {page === 'scoreboard' && <Scoreboard username={user} onBack={showDashboard}/>}
      </main>
    </div>
  );
}

export default App;