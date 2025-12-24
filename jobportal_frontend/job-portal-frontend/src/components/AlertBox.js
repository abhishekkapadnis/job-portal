import React from 'react';

const AlertBox = ({ message, type, onClose }) => {
  if (!message) return null;

  // Professional colors based on your theme
  const bgColor = type === 'success' ? '#e7f4ec' : type === 'error' ? '#ffebee' : '#fff3e0';
  const textColor = type === 'success' ? '#057642' : type === 'error' ? '#b71c1c' : '#e65100';
  const borderColor = type === 'success' ? '#057642' : type === 'error' ? '#b71c1c' : '#e65100';

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      width: 'auto',
      minWidth: '300px',
      maxWidth: '90%',
      padding: '12px 24px',
      borderRadius: '8px',
      backgroundColor: bgColor,
      color: textColor,
      borderLeft: `5px solid ${borderColor}`,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontWeight: '600',
      animation: 'slideDown 0.3s ease-out'
    }}>
      <span>{message}</span>
      <button 
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: textColor,
          fontSize: '20px',
          cursor: 'pointer',
          marginLeft: '15px',
          lineHeight: '1'
        }}
      >
        &times;
      </button>

      <style>
        {`
          @keyframes slideDown {
            from { transform: translate(-50%, -100%); opacity: 0; }
            to { transform: translate(-50%, 0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default AlertBox;