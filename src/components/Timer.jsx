import React from 'react';
import '../App.css';

const Timer = ({ progress }) => {
  // Determine color based on progress percentage
  let barColor = 'var(--text-white)';
  
  if (progress <= 20) {
    barColor = 'var(--error-red)';
  } else if (progress <= 50) {
    barColor = 'var(--timer-mid)';
  }

  return (
    <div className="timer-container">
      <div className="timer-track">
        <div 
          className="timer-bar" 
          style={{ 
            width: `${progress}%`,
            backgroundColor: barColor
          }}
        ></div>
      </div>
    </div>
  );
};

export default Timer;