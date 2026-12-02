import generateDay from "#tools/generate-day";

export default generateDay({
  day: 1,
  part: 1,
  callback: (input) => {
    const inputCount = new Map<number, number>();
    for (const line of input.split("\n")) {
      const number = parseInt(line);
      inputCount.set(number, (inputCount.get(number) || 0) + 1);
    }

    const topThree = Array.from(inputCount.entries()).sort((a, b) => b[1] - a[1]).slice(0, 3);

    const multiplication = topThree.reduce((acc, [number, count]) => acc * number, 1);

    console.log(multiplication);
  },
});
