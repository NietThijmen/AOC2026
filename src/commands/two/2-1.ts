import { defineCommand } from "@bunli/core";
import readInput from "#tools/read-input";

enum Colors {
  red = "r",
  orange = "o",
  yellow = "y",
  green = "g",
  blue = "b",
  violet = "v",
}

const order = [Colors.red, Colors.orange, Colors.yellow, Colors.green, Colors.blue, Colors.violet];

const TwoOne = defineCommand({
  name: "2-1",
  description: "Solve the first part of the second day",
  handler: async () => {
    const input = await readInput("2", "1");
    let length = 0;
    let currentColor = order[0];

    const chars = input.trim().split("");
    for (const char of chars) {
      const nextColor = order.findIndex(color => color === char);
      if (nextColor === -1) {
        console.log(`Invalid color: ${char}`);
        continue;
      }

      const currentIndex = order.indexOf(currentColor);
      const distance = (nextColor - currentIndex + order.length) % order.length || order.length;
      length += distance;
      currentColor = order[nextColor];
    }
    console.log(length);
  },
});

export default TwoOne;