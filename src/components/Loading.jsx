import React from 'react';

const Loading = () => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            height: '30vh',
            gap: '1rem',
            color: 'var(--accent-blue)',
        }}>
            <div className="spinner" style={{
                width: '40px',
                height: '40px',
                border: '3px solid rgba(0, 210, 255, 0.1)',
                borderTopColor: 'var(--accent-blue)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
            }}></div>
            <p style={{ letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 600 }}>Loading Data...</p>
            <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default Loading;
