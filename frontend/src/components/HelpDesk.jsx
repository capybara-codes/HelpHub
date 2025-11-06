import React, { useState } from 'react';

function HelpDesk() {
  const [showForm, setShowForm] = useState(false);
  const [questions, setQuestions] = useState([
    { 
      id: 1, 
      title: 'How to solve quadratic equations?',
      description: 'I\'m struggling with the quadratic formula. Need help understanding how to apply it.',
      status: 'Open',
      subject: 'Mathematics'
    },
    { 
      id: 2, 
      title: 'Help with Python loops',
      description: 'What\'s the difference between while and for loops in Python?',
      status: 'Answered',
      subject: 'Programming'
    }
  ]);

  const [newQuestion, setNewQuestion] = useState({
    title: '',
    description: '',
    subject: 'General'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const question = {
      id: questions.length + 1,
      ...newQuestion,
      status: 'Open'
    };
    setQuestions([...questions, question]);
    setNewQuestion({ title: '', description: '', subject: 'General' });
    setShowForm(false);
  };

  return (
    <div style={{ display: 'grid', gap: '30px' }}>
      <div style={sectionStyle}>
        <div style={headerStyle}>
          <h2 style={titleStyle}>Help Desk</h2>
          <button 
            onClick={() => setShowForm(!showForm)}
            style={buttonStyle}
          >
            {showForm ? 'Cancel' : 'Ask Question'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={formStyle}>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Question Title:</label>
              <input
                type="text"
                value={newQuestion.title}
                onChange={(e) => setNewQuestion({...newQuestion, title: e.target.value})}
                required
                style={inputStyle}
                placeholder="Enter your question title"
              />
            </div>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Subject:</label>
              <select
                value={newQuestion.subject}
                onChange={(e) => setNewQuestion({...newQuestion, subject: e.target.value})}
                style={inputStyle}
              >
                <option value="General">General</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Programming">Programming</option>
                <option value="Science">Science</option>
                <option value="Languages">Languages</option>
              </select>
            </div>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Description:</label>
              <textarea
                value={newQuestion.description}
                onChange={(e) => setNewQuestion({...newQuestion, description: e.target.value})}
                required
                style={{...inputStyle, minHeight: '100px'}}
                placeholder="Describe your question in detail"
              />
            </div>
            <button type="submit" style={submitButtonStyle}>
              Submit Question
            </button>
          </form>
        )}
      </div>

      <div style={sectionStyle}>
        <h3 style={subtitleStyle}>My Questions</h3>
        <div style={{ display: 'grid', gap: '15px' }}>
          {questions.map(question => (
            <div key={question.id} style={questionCardStyle}>
              <div style={questionHeaderStyle}>
                <h4 style={questionTitleStyle}>{question.title}</h4>
                <span style={{
                  ...statusBadgeStyle,
                  backgroundColor: question.status === 'Open' ? '#e74c3c' : '#2ecc71'
                }}>
                  {question.status}
                </span>
              </div>
              <div style={subjectStyle}>{question.subject}</div>
              <p style={descriptionStyle}>{question.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const sectionStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '8px',
  padding: '20px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px'
};

const titleStyle = {
  color: '#2c3e50',
  margin: 0
};

const subtitleStyle = {
  color: '#2c3e50',
  marginBottom: '15px'
};

const buttonStyle = {
  backgroundColor: '#3498db',
  color: 'white',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '4px',
  cursor: 'pointer',
  transition: 'background-color 0.3s'
};

const formStyle = {
  display: 'grid',
  gap: '20px',
  padding: '20px',
  backgroundColor: '#f8f9fa',
  borderRadius: '8px'
};

const inputGroupStyle = {
  display: 'grid',
  gap: '8px'
};

const labelStyle = {
  color: '#2c3e50',
  fontWeight: '500'
};

const inputStyle = {
  padding: '8px 12px',
  border: '1px solid #ced4da',
  borderRadius: '4px',
  fontSize: '1rem',
  width: '100%',
  boxSizing: 'border-box'
};

const submitButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#2ecc71',
  width: '100%',
  padding: '12px'
};

const questionCardStyle = {
  padding: '15px',
  backgroundColor: '#f8f9fa',
  borderRadius: '8px',
  border: '1px solid #e9ecef'
};

const questionHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '8px'
};

const questionTitleStyle = {
  margin: 0,
  color: '#2c3e50',
  fontSize: '1.1rem'
};

const statusBadgeStyle = {
  padding: '4px 8px',
  borderRadius: '12px',
  color: 'white',
  fontSize: '0.875rem',
  fontWeight: '500'
};

const subjectStyle = {
  color: '#6c757d',
  fontSize: '0.875rem',
  marginBottom: '8px'
};

const descriptionStyle = {
  color: '#2c3e50',
  margin: '0',
  fontSize: '0.9rem'
};

export default HelpDesk;