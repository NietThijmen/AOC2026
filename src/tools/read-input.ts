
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
    try {
        const input = Bun.file(`./inputs/${day}/part-${part}.txt`);
        return await input.text();    
    } catch (error) {
        console.error(`Error reading input for day ${day} part ${part}: ${error}`);
        console.info(`Make sure the input file exists in the inputs/${day}/part-${part}.txt`);
        process.exit(1);
    }
    
}