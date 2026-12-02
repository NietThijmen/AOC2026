import { defineCommand } from "@bunli/core";
import readInput from "#tools/read-input";

/**
 * Just a readability enum for the colors.
 */
enum Color {
  red = "r",
  orange = "o",
  yellow = "y",
  green = "g",
  blue = "b",
  violet = "v",
}

const order: Color[] = [Color.red, Color.orange, Color.yellow, Color.green, Color.blue, Color.violet];


const addColorsToArray = (array: Color[], color: Color, count: number) => {
  for(let i = 0; i < count; i++) {
    array.push(color);
  }
  return array;
}

/**
 * Reorder the input array so the distance between each color is the longest possible.
 */
const reorderInput = (
  start: Color,
  input: Color[]
): Color[] => {
  let colorCount = new Map<Color, number>();
  let output: Color[] = [];
  let ready = false;


  // set the initial color count
  for (const color of input) {
    colorCount.set(color, (colorCount.get(color) || 0) + 1);
  }

  // make sure all colors are in the color count
  for (const color of order) {
    if(!colorCount.has(color)) {
      colorCount.set(color, 0);
    }
  }

  for(const [color, count] of colorCount.entries()) {
    console.info(`[BEFORE] Color: ${color}, Count: ${count}`);
  }



  if(colorCount.get(start) !== 0) {
    output = addColorsToArray(output, start, colorCount.get(start) || 0);
    colorCount.set(start, 0);
  }

  let reversedOrder = [...order].reverse();
  for(const color of reversedOrder) {
    if(colorCount.get(color) !== 0) {
      output = addColorsToArray(output, color, colorCount.get(color) || 0);
      colorCount.set(color, 0);
    }
  }

  return output;
};

const TwoTwo = defineCommand({
  name: "2-2",
  description: "Solve the second part of the second day",
  handler: async () => {
    const input = await readInput("2", "2");
    let length = 0;
    let currentColor = order[0];


    let chars = input.trim().split("") as Color[];
    console.info(`Unordered input: ${chars.join("")}`);
    chars = reorderInput(currentColor, chars);
    console.info(`Ordered input: ${chars.join("")}`);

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

export default TwoTwo;