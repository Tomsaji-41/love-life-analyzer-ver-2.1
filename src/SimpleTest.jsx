import React from 'react'

function SimpleTest() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        padding: '2rem',
        borderRadius: '20px',
        textAlign: 'center'
      }}>
        <h1>Love Life Analyzer</h1>
        <p>Testing React + TailwindCSS</p>
        <p>Server running on port 3003</p>
      </div>
    </div>
  )
}

export default SimpleTest
