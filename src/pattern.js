// src/pattern.js

// Create empty grid
export function createEmptyGrid(rows, cols) {
  return Array.from({ length: rows }, () => Array(cols).fill(0));
}

// Generate next state
export function nextGridState(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const newGrid = createEmptyGrid(rows, cols);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let neighbors = 0;

      // check 8 directions
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            neighbors += grid[nr][nc];
          }
        }
      }

      // Conway’s rules
      if (grid[r][c] === 1 && (neighbors === 2 || neighbors === 3)) {
        newGrid[r][c] = 1;
      } else if (grid[r][c] === 0 && neighbors === 3) {
        newGrid[r][c] = 1;
      }
    }
  }

  return newGrid;
}
