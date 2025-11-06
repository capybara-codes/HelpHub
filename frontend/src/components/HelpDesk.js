import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:8000'

function HelpDesk({ username }) {
  const [courses, setCourses] = useState([])
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [questions, setQuestions] = useState([])
  const [showAddQuestion, setShowAddQuestion] = useState(false)
  const [newQuestion, setNewQuestion] = useState({ title: '', content: '' })
  const [answerInputs, setAnswerInputs] = useState({})

  useEffect(() => {
    fetchCourses()
  }, [])

  useEffect(() => {
    if (selectedCourse) {
      fetchQuestions(selectedCourse._id)
    }
  }, [selectedCourse])

  const fetchCourses = async () => {
    const response = await fetch(`${API_URL}/courses`)
    const data = await response.json()
    setCourses(data)
  }

  const fetchQuestions = async (courseId) => {
    const response = await fetch(`${API_URL}/questions/${courseId}`)
    const data = await response.json()
    setQuestions(data)
  }

  const handleAddQuestion = async (e) => {
    e.preventDefault()
    await fetch(`${API_URL}/questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newQuestion,
        course_id: selectedCourse._id,
        author: username
      })
    })
    setNewQuestion({ title: '', content: '' })
    setShowAddQuestion(false)
    fetchQuestions(selectedCourse._id)
  }

  const handleAddAnswer = async (questionId) => {
    const content = answerInputs[questionId]
    if (!content) return

    await fetch(`${API_URL}/questions/${questionId}/answers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content,
        author: username
      })
    })
    setAnswerInputs({ ...answerInputs, [questionId]: '' })
    fetchQuestions(selectedCourse._id)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '20px' }}>
      <div>
        <h2 style={{ marginBottom: '15px' }}>Courses</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {courses.map(course => (
            <div
              key={course._id}
              onClick={() => setSelectedCourse(course)}
              style={{
                padding: '15px',
                backgroundColor: selectedCourse?._id === course._id ? '#e3f2fd' : 'white',
                border: '1px solid #ddd',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              <h3 style={{ margin: '0 0 5px 0', fontSize: '16px' }}>{course.name}</h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>{course.code}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        {selectedCourse ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>Questions - {selectedCourse.name}</h2>
              <button
                onClick={() => setShowAddQuestion(!showAddQuestion)}
                style={{
                  padding: '8px 15px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
              >
                Ask Question
              </button>
            </div>

            {showAddQuestion && (
              <form onSubmit={handleAddQuestion} style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '5px' }}>
                <input
                  type="text"
                  placeholder="Question Title"
                  value={newQuestion.title}
                  onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                  required
                  style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '3px' }}
                />
                <textarea
                  placeholder="Describe your question..."
                  value={newQuestion.content}
                  onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                  required
                  style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '3px', minHeight: '100px' }}
                />
                <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>
                  Post Question
                </button>
              </form>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {questions.map(question => (
                <div key={question._id} style={{ padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '5px' }}>
                  <h3 style={{ margin: '0 0 10px 0' }}>{question.title}</h3>
                  <p style={{ margin: '0 0 10px 0', whiteSpace: 'pre-wrap' }}>{question.content}</p>
                  <p style={{ margin: '0 0 15px 0', fontSize: '12px', color: '#999' }}>
                    Asked by {question.author} on {new Date(question.created_at).toLocaleDateString()}
                  </p>

                  <div style={{ borderTop: '1px solid #eee', paddingTop: '15px' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Answers ({question.answers.length})</h4>
                    {question.answers.map(answer =>
                    <div key={answer.id} style={{ padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '3px', marginBottom: '10px' }}>
                        <p style={{ margin: '0 0 5px 0', whiteSpace: 'pre-wrap' }}>{answer.content}</p>
                        <p style={{ margin: 0, fontSize: '11px', color: '#999' }}>
                          By {answer.author} on {new Date(answer.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                    
                    <div style={{ marginTop: '15px' }}>
                      <textarea
                        placeholder="Write your answer..."
                        value={answerInputs[question._id] || ''}
                        onChange={(e) => setAnswerInputs({ ...answerInputs, [question._id]: e.target.value })}
                        style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '3px', minHeight: '80px' }}
                      />
                      <button
                        onClick={() => handleAddAnswer(question._id)}
                        style={{
                          marginTop: '10px',
                          padding: '8px 15px',
                          backgroundColor: '#007bff',
                          color: 'white',
                          border: 'none',
                          borderRadius: '3px',
                          cursor: 'pointer'
                        }}
                      >
                        Submit Answer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p style={{ textAlign: 'center', color: '#999', marginTop: '50px' }}>Select a course to view questions</p>
        )}
      </div>
    </div>
  )
}

export default HelpDesk