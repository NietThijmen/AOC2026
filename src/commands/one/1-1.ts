import { defineCommand } from "@bunli/core";
import readInput from "../../tools/read-input";

const OneOne = defineCommand({
  name: "1-1",
  description: "Solve the first part of the first day",
  handler: async () => {
    const input = await readInput("1", "1");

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

export default OneOne;