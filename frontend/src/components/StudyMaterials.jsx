import React, { useState } from 'react';

function StudyMaterials() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [materials, setMaterials] = useState([
    {
      id: 1,
      title: 'Calculus Fundamentals',
      subject: 'Mathematics',
      type: 'Notes',
      description: 'Comprehensive notes covering derivatives, integrals, and limits',
      uploadDate: '2025-11-01',
      rating: 4.5
    },
    {
      id: 2,
      title: 'Python for Beginners',
      subject: 'Programming',
      type: 'Tutorial',
      description: 'Step-by-step guide to Python programming basics',
      uploadDate: '2025-11-02',
      rating: 5
    },
    {
      id: 3,
      title: 'Chemistry Lab Safety',
      subject: 'Science',
      type: 'Guide',
      description: 'Essential safety guidelines for chemistry laboratory work',
      uploadDate: '2025-11-03',
      rating: 4.8
    }
  ]);

  const [newMaterial, setNewMaterial] = useState({
    title: '',
    subject: 'Mathematics',
    type: 'Notes',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const material = {
      id: materials.length + 1,
      ...newMaterial,
      uploadDate: new Date().toISOString().split('T')[0],
      rating: 0
    };
    setMaterials([...materials, material]);
    setNewMaterial({
      title: '',
      subject: 'Mathematics',
      type: 'Notes',
      description: ''
    });
    setShowAddForm(false);
  };

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || material.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const subjects = ['All', 'Mathematics', 'Programming', 'Science', 'Languages', 'History'];
  const types = ['Notes', 'Tutorial', 'Guide', 'Practice Problems', 'Summary'];

  return (
    <div style={{ display: 'grid', gap: '30px' }}>
      {/* Header Section */}
      <div style={headerStyle}>
        <div>
          <h2 style={titleStyle}>Study Materials</h2>
          <p style={subtitleStyle}>Browse and share study resources</p>
        </div>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          style={buttonStyle}
        >
          {showAddForm ? 'Cancel' : 'Add Material'}
        </button>
      </div>

      {/* Add Material Form */}
      {showAddForm && (
        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={formGridStyle}>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Title:</label>
              <input
                type="text"
                value={newMaterial.title}
                onChange={(e) => setNewMaterial({...newMaterial, title: e.target.value})}
                required
                style={inputStyle}
                placeholder="Enter material title"
              />
            </div>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Subject:</label>
              <select
                value={newMaterial.subject}
                onChange={(e) => setNewMaterial({...newMaterial, subject: e.target.value})}
                style={inputStyle}
              >
                {subjects.filter(s => s !== 'All').map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Type:</label>
              <select
                value={newMaterial.type}
                onChange={(e) => setNewMaterial({...newMaterial, type: e.target.value})}
                style={inputStyle}
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Description:</label>
            <textarea
              value={newMaterial.description}
              onChange={(e) => setNewMaterial({...newMaterial, description: e.target.value})}
              required
              style={{...inputStyle, minHeight: '100px'}}
              placeholder="Describe the study material"
            />
          </div>
          <button type="submit" style={submitButtonStyle}>
            Add Material
          </button>
        </form>
      )}

      {/* Search and Filter Section */}
      <div style={filterSectionStyle}>
        <div style={searchContainerStyle}>
          <input
            type="text"
            placeholder="Search materials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={searchInputStyle}
          />
        </div>
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          style={filterSelectStyle}
        >
          {subjects.map(subject => (
            <option key={subject} value={subject}>{subject}</option>
          ))}
        </select>
      </div>

      {/* Materials Grid */}
      <div style={materialsGridStyle}>
        {filteredMaterials.map(material => (
          <div key={material.id} style={materialCardStyle}>
            <div style={materialHeaderStyle}>
              <span style={materialTypeStyle}>{material.type}</span>
              <span style={materialRatingStyle}>★ {material.rating}</span>
            </div>
            <h3 style={materialTitleStyle}>{material.title}</h3>
            <p style={materialSubjectStyle}>{material.subject}</p>
            <p style={materialDescriptionStyle}>{material.description}</p>
            <div style={materialFooterStyle}>
              <span style={materialDateStyle}>Added: {material.uploadDate}</span>
              <button style={viewButtonStyle}>View Material</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Styles
const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start'
};

const titleStyle = {
  color: '#2c3e50',
  margin: 0
};

const subtitleStyle = {
  color: '#7f8c8d',
  margin: '5px 0 0 0'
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
  backgroundColor: '#f8f9fa',
  padding: '20px',
  borderRadius: '8px',
  display: 'grid',
  gap: '20px'
};

const formGridStyle = {
  display: 'grid',
  gap: '20px',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'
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
  fontSize: '1rem'
};

const submitButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#2ecc71',
  width: '100%',
  padding: '12px'
};

const filterSectionStyle = {
  display: 'flex',
  gap: '20px',
  alignItems: 'center'
};

const searchContainerStyle = {
  flex: 1
};

const searchInputStyle = {
  ...inputStyle,
  width: '100%',
  backgroundColor: '#fff'
};

const filterSelectStyle = {
  ...inputStyle,
  backgroundColor: '#fff',
  minWidth: '150px'
};

const materialsGridStyle = {
  display: 'grid',
  gap: '20px',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
};

const materialCardStyle = {
  backgroundColor: '#fff',
  borderRadius: '8px',
  padding: '20px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  display: 'grid',
  gap: '10px'
};

const materialHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const materialTypeStyle = {
  backgroundColor: '#e9ecef',
  padding: '4px 8px',
  borderRadius: '4px',
  fontSize: '0.875rem',
  color: '#495057'
};

const materialRatingStyle = {
  color: '#f1c40f',
  fontWeight: '500'
};

const materialTitleStyle = {
  margin: '0',
  color: '#2c3e50',
  fontSize: '1.25rem'
};

const materialSubjectStyle = {
  color: '#7f8c8d',
  fontSize: '0.875rem',
  margin: '0'
};

const materialDescriptionStyle = {
  color: '#2c3e50',
  margin: '0',
  fontSize: '0.9rem'
};

const materialFooterStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '10px'
};

const materialDateStyle = {
  color: '#95a5a6',
  fontSize: '0.875rem'
};

const viewButtonStyle = {
  ...buttonStyle,
  padding: '6px 12px',
  fontSize: '0.875rem',
  backgroundColor: '#2980b9'
};

export default StudyMaterials;