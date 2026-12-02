const WAYPOINTS = ['r', 'o', 'y', 'g', 'b', 'v'];

export default function solve(input: string): number {
    // Split program into its instructions
    const programInstructions = input.split('');

    let stepCount = 0; // keep track of steps taken
    let i = 0; // the current index inside WAYPOINTS
    for (const color of programInstructions) {
        // Bot can't stay on same color - move a whole color rotation
        if (WAYPOINTS[i] === color) {
            stepCount += WAYPOINTS.length;
        }

        // Move Bot until it reaches its target color
        while (WAYPOINTS[i] !== color) {
            i = safeIncrementIndex(i, WAYPOINTS);
            stepCount++;
        }
    }

    return stepCount;
}

/**
 * Increments the given index while wrapping around after WAYPOINTS ended
 * @param i the current index
 * @param array the array to work on
 * @returns the incremented index
 */
function safeIncrementIndex(i: number, array: unknown[]) {
    return i === array.length - 1 ? 0 : i + 1;
}
