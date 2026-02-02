import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import '../index.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="hero-section glass-panel" style={{ padding: '4rem', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Crack the <span className="gradient-text">Face-to-Face</span> Online Interview
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#ccc', marginBottom: '3rem' }}>
          Master your interview skills with our AI-powered simulator. 
          Get real-time feedback on your expressions, strictness, and answers.
        </p>
        
        <button 
          onClick={() => navigate('/interview')}
          style={{
            fontSize: '1.2rem',
            padding: '1rem 2rem',
            background: 'linear-gradient(90deg, #646cff 0%, #4facf7 100%)',
            border: 'none',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            margin: '0 auto',
            borderRadius: '50px',
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Play size={24} />
          Start Mock Interview
        </button>
      </div>
    </div>
  );
};

export default Home;
