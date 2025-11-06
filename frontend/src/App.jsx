import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Placeholder components for now
const HelpDesk = () => (
  <div>
    <h2>Help Desk</h2>
    <p>Get help with your studies</p>
  </div>
);

const StudyMaterials = () => (
  <div>
    <h2>Study Materials</h2>
    <p>Access study resources</p>
  </div>
);

const StudyWithMe = () => (
  <div>
    <h2>Study With Me</h2>
    <p>Join study groups</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div style={{ 
        padding: '20px',
        maxWidth: '1200px',
        margin: '0 auto',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f5f5f5',
        minHeight: '100vh'
      }}>
        {/* Navigation Header */}
        <nav style={{
          marginBottom: '30px',
          padding: '20px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ 
            color: '#2c3e50', 
            marginBottom: '20px',
            fontSize: '2rem'
          }}>
            <Link to="/" style={{ color: '#2c3e50', textDecoration: 'none' }}>
              HelpHub Study Platform
            </Link>
          </h1>
          <div style={{ display: 'flex', gap: '15px' }}>
            <Link to="/help-desk" style={linkStyle}>Help Desk</Link>
            <Link to="/study-materials" style={linkStyle}>Study Materials</Link>
            <Link to="/study-with-me" style={linkStyle}>Study With Me</Link>
          </div>
        </nav>

        {/* Main Content Area */}
        <main style={{
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <Routes>
            <Route path="/" element={
              <div style={{ textAlign: 'center' }}>
                <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>
                  Welcome to Your Study Hub
                </h2>
                <p style={{ color: '#34495e', marginBottom: '30px' }}>
                  Choose a service to get started with your study journey
                </p>
                <div style={{ 
                  display: 'grid', 
                  gap: '20px',
                  maxWidth: '600px',
                  margin: '0 auto'
                }}>
                  <Link to="/help-desk" style={buttonStyle}>
                    Get Help from Tutors
                  </Link>
                  <Link to="/study-materials" style={buttonStyle}>
                    Access Study Materials
                  </Link>
                  <Link to="/study-with-me" style={buttonStyle}>
                    Join Study Groups
                  </Link>
                </div>
              </div>
            } />
            <Route path="/help-desk" element={<HelpDesk />} />
            <Route path="/study-materials" element={<StudyMaterials />} />
            <Route path="/study-with-me" element={<StudyWithMe />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

const linkStyle = {
  textDecoration: 'none',
  color: '#3498db',
  padding: '8px 16px',
  borderRadius: '4px',
  transition: 'all 0.3s ease',
  backgroundColor: '#f8f9fa',
  border: '1px solid #e9ecef'
};

const buttonStyle = {
  display: 'block',
  padding: '20px',
  backgroundColor: '#3498db',
  color: '#fff',
  textDecoration: 'none',
  borderRadius: '8px',
  transition: 'all 0.3s ease',
  border: 'none',
  fontSize: '1.1rem',
  fontWeight: '500',
  textAlign: 'center',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  cursor: 'pointer'
};

export default App;