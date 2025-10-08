import React, { useState } from 'react';
import './Dashboard.css';

// The large, expanded quizData object
const quizData = {
  'Science': {
    'Physics': ['Newtonian Mechanics', 'Quantum Physics', 'Thermodynamics', 'Electromagnetism'],
    'Chemistry': ['Organic Chemistry', 'The Periodic Table', 'Chemical Reactions', 'Biochemistry'],
    'Biology': ['Cellular Biology', 'Genetics and Evolution', 'Human Anatomy', 'Ecology'],
    'Earth Science': ['Geology', 'Meteorology', 'Oceanography', 'Plate Tectonics'],
    'Astronomy': ['The Solar System', 'Stars and Galaxies', 'Cosmology', 'Astrophysics']
  },
  'Technology & Engineering': {
    'Programming': ['Python Fundamentals', 'JavaScript & The DOM', 'Data Structures & Algorithms', 'React.js Hooks'],
    'Computer Science': ['Operating Systems', 'Computer Networks', 'Database Theory', 'Computational Logic'],
    'Artificial Intelligence': ['Machine Learning Models', 'Neural Networks', 'Natural Language Processing', 'AI Ethics'],
    'Web Development': ['HTML & CSS', 'Frontend Frameworks', 'Backend APIs with Node.js', 'Web Security Basics'],
    'Civil Engineering': ['Structural Analysis', 'Fluid Mechanics', 'Geotechnical Engineering', 'Construction Management']
  },
  'Business & Finance': {
    'Management': ['Leadership Theories', 'Project Management Methodologies', 'Organizational Behavior', 'Strategic Planning'],
    'Economics': ['Microeconomics Principles', 'Macroeconomics Indicators', 'International Trade', 'Behavioral Economics'],
    'Marketing': ['Digital Marketing', 'Brand Strategy', 'Consumer Psychology', 'SEO and SEM'],
    'Finance': ['Corporate Finance', 'Investment Strategies', 'Personal Finance & Budgeting', 'Stock Market Basics'],
    'Entrepreneurship': ['Business Model Canvas', 'Startup Funding', 'Lean Startup Methodology', 'Market Validation']
  },
  'Health & Medicine': {
    'Anatomy & Physiology': ['The Skeletal System', 'The Cardiovascular System', 'The Nervous System', 'The Digestive System'],
    'Nutrition': ['Macronutrients & Micronutrients', 'Metabolism', 'Vitamins and Minerals', 'Public Health Nutrition'],
    'Psychology': ['Cognitive Psychology', 'Behavioral Psychology', 'Social Psychology', 'Developmental Psychology'],
    'Public Health': ['Epidemiology', 'Healthcare Systems', 'Disease Prevention', 'Environmental Health'],
    'Pharmacology': ['Drug Action & Effects', 'Pharmacokinetics', 'Toxicology Basics', 'Common Medications']
  },
  'Arts & Humanities': {
    'History': ['Ancient Civilizations', 'The Roman Empire', 'World War II', 'The Cold War'],
    'Literature': ['Shakespearean Tragedies', '19th-Century Novels', 'Modernist Poetry', 'Post-Colonial Literature'],
    'Philosophy': ['Ancient Greek Philosophy', 'Existentialism', 'Ethics and Morality', 'Political Philosophy'],
    'Art History': ['The Italian Renaissance', 'Impressionism', 'Cubism and Modern Art', 'Contemporary Art'],
    'Music': ['Classical Composers', 'The History of Jazz', 'The Evolution of Rock & Roll', 'Hip Hop Culture']
  },
  'Social Sciences': {
    'Sociology': ['Social Stratification', 'Cultural Norms', 'Theories of Deviance', 'Globalization'],
    'Political Science': ['Comparative Government', 'International Relations', 'Political Ideologies', 'Public Policy'],
    'Anthropology': ['Cultural Anthropology', 'Human Evolution', 'Archaeological Methods', 'Linguistic Anthropology'],
    'Geography': ['Physical Geography', 'Human Geography', 'Cartography & GIS', 'Geopolitics']
  },
  'Mathematics': {
    'Algebra': ['Linear Equations', 'Polynomial Functions', 'Matrix Operations', 'Abstract Algebra'],
    'Calculus': ['Limits and Derivatives', 'Integration Techniques', 'Differential Equations', 'Multivariable Calculus'],
    'Statistics': ['Probability Theory', 'Hypothesis Testing', 'Regression Analysis', 'Data Visualization'],
    'Geometry': ['Euclidean Geometry', 'Trigonometry', 'Topology', 'Non-Euclidean Geometry']
  },
  'Lifestyle & Hobbies': {
      'World Cuisine': ['Italian Food', 'Japanese Sushi', 'Mexican Cuisine', 'Indian Spices'],
      'Film & Cinema': ['Classic Hollywood', 'French New Wave', 'Modern Sci-Fi', 'Film Noir'],
      'Sports Trivia': ['World Cup Football', 'Olympic Games History', 'Basketball Legends', 'Major League Baseball'],
      'Gardening': ['Soil Health', 'Pest Control', 'Vegetable Gardening', 'Flower Types']
  }
};


const Dashboard = ({ onStartQuiz }) => {
  const [stream, setStream] = useState(Object.keys(quizData)[0]);
  const [subject, setSubject] = useState(Object.keys(quizData[stream])[0]);
  const [topic, setTopic] = useState(quizData[stream][subject][0]);
  
  // THIS IS THE LINE THAT WAS MISSING
  const [numQuestions, setNumQuestions] = useState(5);

  const handleStreamChange = (e) => {
    const newStream = e.target.value;
    setStream(newStream);
    const newSubject = Object.keys(quizData[newStream])[0];
    setSubject(newSubject);
    setTopic(quizData[newStream][newSubject][0]);
  };

  const handleSubjectChange = (e) => {
    const newSubject = e.target.value;
    setSubject(newSubject);
    setTopic(quizData[stream][newSubject][0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onStartQuiz({ stream, subject, topic, numQuestions });
  };

  return (
    <div className="dashboard-container">
      <h2>Create Your Quiz</h2>
      <p>Select your desired field of knowledge to begin.</p>
      <form onSubmit={handleSubmit} className="form-container quiz-form">
        <div className="form-group">
          <label>Stream</label>
          <select value={stream} onChange={handleStreamChange}>
            {Object.keys(quizData).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Subject</label>
          <select value={subject} onChange={handleSubjectChange}>
            {Object.keys(quizData[stream]).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Topic</label>
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            {quizData[stream][subject].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Number of Questions</label>
          <select value={numQuestions} onChange={(e) => setNumQuestions(Number(e.target.value))}>
            <option value={5}>5 Questions</option>
            <option value={10}>10 Questions</option>
            <option value={15}>15 Questions</option>
          </select>
        </div>

        <button type="submit" className="btn start-quiz-btn">Forge Quiz!</button>
      </form>
    </div>
  );
};

export default Dashboard;