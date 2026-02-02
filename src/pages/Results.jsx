import React from 'react';
import { useNavigate } from 'react-router-dom';

const Results = () => {
    const navigate = useNavigate();
    return (
        <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px', margin: '2rem auto' }}>
            <h2>Interview Feedback from "Face Crack" AI</h2>
            <p>Analysis complete.</p>
            <button onClick={() => navigate('/')}>Back to Home</button>
        </div>
    );
};
export default Results;
