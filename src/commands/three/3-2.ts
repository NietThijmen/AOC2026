import generateDay from "#tools/generate-day";

type Tile = "#" | ".";
type Grid = Tile[][];

function parseGrid(input: string): Grid {
  return input.trim().split("\n").map(line => line.split("").map(char => char as Tile));
}

function countSquares(grid: Grid): number {
  const trees: Array<[number, number]> = [];
  const treeSet = new Set<string>();

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] !== "#") continue;
      trees.push([row, col]);
      treeSet.add(`${row},${col}`);
    }
  }

  let count = 0;
  for (const [row, col] of trees) {
    for (const [otherRow, otherCol] of trees) {
      const dRow = otherRow - row;
      const dCol = otherCol - col;
      if (dCol <= 0 || dRow < 0) continue;

      const turnRow = dCol;
      const turnCol = -dRow;
      if (
        treeSet.has(`${otherRow + turnRow},${otherCol + turnCol}`) &&
        treeSet.has(`${row + turnRow},${col + turnCol}`)
      ) {
        count++;
      }
    }
  }

  return count;
}

export default generateDay({
  day: 3,
  part: 2,
  callback: (input) => {
    console.log(countSquares(parseGrid(input)));
  },
});
