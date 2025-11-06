import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudyMaterials from './components/StudyMaterials';
import HelpDesk from './components/HelpDesk';
import StudyWithMe from './components/StudyWithMe';

function App() {
  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <nav style={navStyle}>
          <h1 style={titleStyle}>HelpHub Study Platform</h1>
          <div style={linkContainerStyle}>
            <Link to="/study-materials" style={linkStyle}>Study Materials</Link>
            <Link to="/help-desk" style={linkStyle}>Help Desk</Link>
            <Link to="/study-with-me" style={linkStyle}>Study With Me</Link>
          </div>
        </nav>

        <main style={{ marginTop: '20px' }}>
          <Routes>
            <Route path="/" element={<StudyMaterials />} />
            <Route path="/study-materials" element={<StudyMaterials />} />
            <Route path="/help-desk" element={<HelpDesk />} />
            <Route path="/study-with-me" element={<StudyWithMe />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const navStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  padding: '20px',
  backgroundColor: '#f8f9fa',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
};

const titleStyle = {
  color: '#2c3e50',
  margin: 0
};

const linkContainerStyle = {
  display: 'flex',
  gap: '20px'
};

const linkStyle = {
  color: '#3498db',
  textDecoration: 'none',
  padding: '8px 16px',
  borderRadius: '4px',
  transition: 'background-color 0.3s',
  ':hover': {
    backgroundColor: '#e9ecef'
  }
};

export default App;