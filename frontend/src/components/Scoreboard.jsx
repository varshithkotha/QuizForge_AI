import React, { useState, useEffect } from 'react';
import './Scoreboard.css';

const API_URL = 'http://localhost:5001/api';

const Scoreboard = ({ username, onBack }) => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const response = await fetch(`${API_URL}/scoreboard/${username}`);
        const data = await response.json();
        setScores(data);
      } catch (err) {
        console.error("Failed to fetch scores", err);
      } finally {
        setLoading(false);
      }
    };
    fetchScores();
  }, [username]);

  const downloadScores = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Subject,Score\n" 
      + scores.map(s => `"${s.subject.replace(/"/g, '""')}",${s.score}`).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${username}_scores.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <div className="scoreboard-container">Loading scores...</div>;

  return (
    <div className="scoreboard-container">
      <h2>Your Score History</h2>
      {scores.length > 0 ? (
        <>
          <table className="scores-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((item, index) => (
                <tr key={index}>
                  <td>{item.subject}</td>
                  <td>{item.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={downloadScores} className="btn download-btn">Download Scores (CSV)</button>
        </>
      ) : (
        <p>You haven't completed any quizzes yet.</p>
      )}
      <button onClick={onBack} className="btn back-btn">Back to Dashboard</button>
    </div>
  );
};

export default Scoreboard;