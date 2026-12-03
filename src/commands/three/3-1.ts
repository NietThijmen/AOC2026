import generateDay from "#tools/generate-day";

type Tile = "#" | ".";
type Grid = Tile[][];

function parseGrid(input: string): Grid {
  return input.trim().split("\n").map(line => line.split("").map(char => char as Tile));
}

function countSquares(grid: Grid): number {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  let count = 0;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col] !== "#") continue;

      const maxSide = Math.min(rows - row, cols - col) - 1;
      for (let side = 1; side <= maxSide; side++) {
        if (
          grid[row][col + side] === "#" &&
          grid[row + side][col] === "#" &&
          grid[row + side][col + side] === "#"
        ) {
          count++;
        }
      }
    }
  }

  return count;
}

export default generateDay({
  day: 3,
  part: 1,
  callback: (input) => {
    console.log(countSquares(parseGrid(input)));
  },
});
