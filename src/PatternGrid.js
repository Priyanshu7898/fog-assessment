import React, { useState, useEffect } from 'react';
import { getNextGrid } from './pattern';

const PatternGrid = ({ rows = 20, cols = 10 }) => {
  const [grid, setGrid] = useState(() =>
    Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => ({ color: '#fff' }))
    )
  );
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setGrid(prevGrid => getNextGrid(prevGrid));
      }, 300); // adjust speed
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Stop' : 'Start'}
      </button>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 20px)` }}>
        {grid.flat().map((cell, idx) => (
          <div
            key={idx}
            style={{
              width: 20,
              height: 20,
              backgroundColor: cell.color,
              margin: 1,
              transition: 'background-color 0.3s',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default PatternGrid;
