import * as React from 'react';

export const TestModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  console.log('TestModal rendering!');
  
  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999
      }}
      onClick={onClose}
    >
      <div 
        style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '8px',
          maxWidth: '500px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h1 style={{ color: 'black', fontSize: '24px', marginBottom: '20px' }}>
          Test Modal Works! ✅
        </h1>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          If you can see this, the modal system is working.
        </p>
        <button
          onClick={onClose}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6366f1',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Close Test Modal
        </button>
      </div>
    </div>
  );
};
