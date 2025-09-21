const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00'];

export const getNextGrid = (grid) => {
  const rows = grid.length;
  const cols = grid[0].length;

  const newGrid = grid.map((row, rIdx) =>
    row.map((cell, cIdx) => {
      const prevColor = cIdx === 0 ? colors[Math.floor(Math.random() * colors.length)] : grid[rIdx][cIdx - 1].color;
      return { ...cell, color: prevColor };
    })
  );

  return newGrid;
};
