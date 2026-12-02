import generateDay from "#tools/generate-day";

enum Colors {
  red = "r",
  orange = "o",
  yellow = "y",
  green = "g",
  blue = "b",
  violet = "v",
}

const order = [Colors.red, Colors.orange, Colors.yellow, Colors.green, Colors.blue, Colors.violet];

export default generateDay({
  day: 2,
  part: 1,
  callback: (input) => {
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
