import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const rootElement = document.getElementById('root')
console.log('Root element:', rootElement)

try {
  if (!rootElement) {
    throw new Error('Root element not found!')
  }
  
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
  console.log('React app mounted successfully')
} catch (error) {
  console.error('Failed to mount React app:', error)
  // Display error on page for visibility
  document.body.innerHTML = `<div style="color: red; padding: 20px;">
    <h1>Failed to load application</h1>
    <pre>${error.message}</pre>
  </div>`
}