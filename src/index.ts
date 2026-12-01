#!/usr/bin/env bun
import { createCLI } from "@bunli/core";

import OneOne from "./commands/one/1-1.js";
import OneTwo from "./commands/one/1-2.js";

const cli = await createCLI({
  name: "aoc-2026",
  version: "0.1.0",
  description: "A CLI built with Bunli",
});

cli.command(OneOne);
cli.command(OneTwo);
await cli.run();
