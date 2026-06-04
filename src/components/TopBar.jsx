import React from 'react'

const TopBar = () => {
  return (
    <div style={{
      height: '44px',
      backgroundColor: '#16a34a',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.875rem',
      fontWeight: '500',
      padding: '0 1rem',
      textAlign: 'center',
      zIndex: 50,
      position: 'relative'
    }}>
      <span>
        <strong>Limited time offer:</strong> Enjoy a Free 1-Week Trial — No Payment Required
      </span>
    </div>
  )
}

export default TopBar
