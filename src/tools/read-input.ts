
/**
 * Read the input for a given day and part
 * 
 * @param day the day of the input
 * @param part the part of the input
 * @returns 
 */
export default async function readInput(
    day: string,
    part: string
) {
    const input = Bun.file(`./inputs/${day}/part-${part}.txt`);
    return input.text();
}