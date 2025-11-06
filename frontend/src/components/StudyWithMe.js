import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:8000'

function StudyWithMe({ username }) {
  const [sessions, setSessions] = useState([])
  const [showCreateSession, setShowCreateSession] = useState(false)
  const [newSession, setNewSession] = useState({ title: '', pomodoro_duration: 25, break_duration: 5 })
  const [activeSession, setActiveSession] = useState(null)
  const [timeLeft, setTimeLeft] = useState(null)
  const [isBreak, setIsBreak] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    fetchSessions()
    const interval = setInterval(fetchSessions, 10000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let interval
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsRunning(false)
      if (!isBreak) {
        alert('Pomodoro completed! Time for a break.')
        setTimeLeft(activeSession.break_duration * 60)
        setIsBreak(true)
      } else {
        alert('Break over! Ready for another session?')
        setTimeLeft(activeSession.pomodoro_duration * 60)
        setIsBreak(false)
      }
    }
    return () => clearInterval(interval)
  }, [isRunning, timeLeft, isBreak, activeSession])

  const fetchSessions = async () => {
    const response = await fetch(`${API_URL}/sessions`)
    const data = await response.json()
    setSessions(data)
  }

  const handleCreateSession = async (e) => {
    e.preventDefault()
    await fetch(`${API_URL}/sessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newSession,
        host: username
      })
    })
    setNewSession({ title: '', pomodoro_duration: 25, break_duration: 5 })
    setShowCreateSession(false)
    fetchSessions()
  }

  const handleJoinSession = async (session) => {
    await fetch(`${API_URL}/sessions/${session._id}/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: username })
    })
    setActiveSession(session)
    setTimeLeft(session.pomodoro_duration * 60)
    setIsBreak(false)
    setIsRunning(false)
    fetchSessions()
  }

  const handleEndSession = async () => {
    if (activeSession) {
      await fetch(`${API_URL}/sessions/${activeSession._id}`, { method: 'DELETE' })
      setActiveSession(null)
      setTimeLeft(null)
      setIsRunning(false)
      fetchSessions()
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: activeSession ? '1fr 1fr' : '1fr', gap: '20px' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0 }}>Active Study Sessions</h2>
          <button
            onClick={() => setShowCreateSession(!showCreateSession)}
            style={{
              padding: '8px 15px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '3px',
              cursor: 'pointer'
            }}
          >
            Create Session
          </button>
        </div>

        {showCreateSession && (
          <form onSubmit={handleCreateSession} style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '5px' }}>
            <input
              type="text"
              placeholder="Session Title"
              value={newSession.title}
              onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
              required
              style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '3px' }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Work Duration (min)</label>
                <input
                  type="number"
                  value={newSession.pomodoro_duration}
                  onChange={(e) => setNewSession({ ...newSession, pomodoro_duration: parseInt(e.target.value) })}
                  min="1"
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '3px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Break Duration (min)</label>
                <input
                  type="number"
                  value={newSession.break_duration}
                  onChange={(e) => setNewSession({ ...newSession, break_duration: parseInt(e.target.value) })}
                  min="1"
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '3px' }}
                />
              </div>
            </div>
            <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>
              Create
            </button>
          </form>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {sessions.map(session => (
            <div key={session._id} style={{ padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '5px' }}>
              <h3 style={{ margin: '0 0 10px 0' }}>{session.title}</h3>
              <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}>
                Host: {session.host}
              </p>
              <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}>
                Participants: {session.participants.length}
              </p>
              <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#666' }}>
                {session.pomodoro_duration} min work / {session.break_duration} min break
              </p>
              {activeSession?._id !== session._id && (
                <button
                  onClick={() => handleJoinSession(session)}
                  style={{
                    padding: '8px 15px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '3px',
                    cursor: 'pointer'
                  }}
                >
                  Join Session
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {activeSession && (
        <div style={{ position: 'sticky', top: '20px' }}>
          <div style={{ padding: '30px', backgroundColor: 'white', border: '2px solid #007bff', borderRadius: '10px', textAlign: 'center' }}>
            <h2 style={{ margin: '0 0 10px 0' }}>{activeSession.title}</h2>
            <p style={{ margin: '0 0 30px 0', color: '#666' }}>
              {activeSession.participants.length} participant(s) studying
            </p>

            <div style={{ margin: '30px 0' }}>
              <div style={{
                fontSize: '72px',
                fontWeight: 'bold',
                color: isBreak ? '#28a745' : '#007bff',
                marginBottom: '20px'
              }}>
                {timeLeft !== null ? formatTime(timeLeft) : '--:--'}
              </div>
              <p style={{ fontSize: '18px', margin: '0 0 30px 0', color: '#666' }}>
                {isBreak ? 'Break Time' : 'Focus Time'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                onClick={() => setIsRunning(!isRunning)}
                style={{
                  padding: '15px 30px',
                  backgroundColor: isRunning ? '#ffc107' : '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                {isRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={() => {
                  setTimeLeft(activeSession.pomodoro_duration * 60)
                  setIsBreak(false)
                  setIsRunning(false)
                }}
                style={{
                  padding: '15px 30px',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                Reset
              </button>
            </div>

            {activeSession.host === username && (
              <button
                onClick={handleEndSession}
                style={{
                  marginTop: '20px',
                  padding: '10px 20px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
              >
                End Session
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default StudyWithMe