import React from 'react';

function StudyWithMe() {
  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>Study With Me</h2>
      <div style={{ display: 'grid', gap: '20px' }}>
        <div style={cardStyle}>
          <h3>Study Groups</h3>
          <p>Join or create study groups for collaborative learning</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button style={buttonStyle}>Join Group</button>
            <button style={buttonStyle}>Create Group</button>
          </div>
        </div>
        
        <div style={cardStyle}>
          <h3>Active Sessions</h3>
          <p>View ongoing study sessions you can join</p>
          {/* Add active sessions list here */}
        </div>
        
        <div style={cardStyle}>
          <h3>Schedule a Session</h3>
          <p>Plan and schedule your study sessions</p>
          <button style={buttonStyle}>Schedule Now</button>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  padding: '20px',
  backgroundColor: '#f8f9fa',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
};

const buttonStyle = {
  padding: '10px 20px',
  backgroundColor: '#3498db',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
};

export default StudyWithMe;