import { defineCommand, type Options, type RunnableCommand } from "@bunli/core";
import readInput from "./read-input";

export default function generateDay({
    day,
    part,
    callback
}: {
    day: number,
    part: number,
    callback: (input: string) => void
}): RunnableCommand<Options, {}, string>
{
    return defineCommand({
        name: `${day}-${part}`,
        description: `Solve the ${part} part of the ${day} day`,
        handler: async () => {
            const input = await readInput(`${day}`, `${part}`);
            await callback(input);
        }
    })
}