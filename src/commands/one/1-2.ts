import { defineCommand } from "@bunli/core";
import readInput from "../../tools/read-input";

const OneTwo = defineCommand({
  name: "1-2",
  description: "Solve the second part of the first day",
  handler: async () => {
    const input = await readInput("1", "2");

    const inputCount = new Map<number, number>();
    for (const line of input.split("\n")) {
      const number = parseInt(line);
      inputCount.set(number, (inputCount.get(number) || 0) + 1);
    }

    const bottomThree = Array.from(inputCount.entries()).sort((a, b) => a[1] - b[1]).slice(0, 3);

    const multiplication = bottomThree.reduce((acc, [number, count]) => acc * number, 1);

    console.log(multiplication);
  },
});

export default OneTwo;