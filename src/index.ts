#!/usr/bin/env bun
import { createCLI } from "@bunli/core";

const commands = [
  (await import("./commands/one/1-1.js")).default,
  (await import("./commands/one/1-2.js")).default,
  (await import("./commands/two/2-1.js")).default,
  (await import("./commands/two/2-2.js")).default,
  (await import("./commands/three/3-1.js")).default,
  (await import("./commands/three/3-2.js")).default,
]

const cli = await createCLI({
  name: "aoc-2026",
  version: "0.1.0",
  description: "Advent of Code 2026 - Solutions by @nietthijmen",
});

for (const command of commands) {
  cli.command(command);
}

await cli.run();
