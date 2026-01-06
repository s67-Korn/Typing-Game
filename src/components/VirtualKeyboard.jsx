import React from 'react';
import '../App.css';

const rows = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'"],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/']
];

const VirtualKeyboard = ({ activeKey }) => {
  return (
    <div className="keyboard">
      {rows.map((row, i) => (
        <div className="kb-row" key={i}>
          {row.map((char) => {
            // Check if this key is currently being pressed
            const isActive = activeKey && activeKey.toUpperCase() === char;
            return (
              <div className={`key ${isActive ? 'active' : ''}`} key={char}>
                {char}
              </div>
            );
          })}
        </div>
      ))}
      <div className="kb-row">
        <div className={`key space ${activeKey === ' ' ? 'active' : ''}`}>Space</div>
      </div>
    </div>
  );
};

export default VirtualKeyboard;