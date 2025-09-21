import React, { useState, useRef } from "react";
import { createEmptyGrid, nextGridState } from "./pattern";

const PatternGrid = () => {
  const [rows, setRows] = useState(20);
  const [cols, setCols] = useState(10);
  const [grid, setGrid] = useState(createEmptyGrid(20, 10));
  const [running, setRunning] = useState(false);

  const runningRef = useRef(running);
  runningRef.current = running;

  // Start pattern
  const runSimulation = () => {
    if (!runningRef.current) return;
    setGrid((g) => nextGridState(g));
    setTimeout(runSimulation, 500);
  };

  // Toggle a cell
  const toggleCell = (r, c) => {
    const newGrid = JSON.parse(JSON.stringify(grid));
    newGrid[r][c] = grid[r][c] ? 0 : 1;
    setGrid(newGrid);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Dynamic Grid Pattern</h2>

      <div>
        Rows:{" "}
        <input
          type="number"
          value={rows}
          onChange={(e) => setRows(Number(e.target.value))}
        />
        Columns:{" "}
        <input
          type="number"
          value={cols}
          onChange={(e) => setCols(Number(e.target.value))}
        />
        <button onClick={() => setGrid(createEmptyGrid(rows, cols))}>
          Reset Grid
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 20px)`,
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        {grid.map((row, r) =>
          row.map((col, c) => (
            <div
              key={`${r}-${c}`}
              onClick={() => toggleCell(r, c)}
              style={{
                width: 20,
                height: 20,
                backgroundColor: grid[r][c] ? "black" : "white",
                border: "1px solid gray",
              }}
            />
          ))
        )}
      </div>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => {
            setRunning(!running);
            if (!running) {
              runningRef.current = true;
              runSimulation();
            }
          }}
        >
          {running ? "Stop" : "Start"}
        </button>
      </div>
    </div>
  );
};

export default PatternGrid;
