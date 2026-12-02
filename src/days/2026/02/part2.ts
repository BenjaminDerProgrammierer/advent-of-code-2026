const WAYPOINTS = ['r', 'o', 'y', 'g', 'b', 'v'];

export default function solve(input: string): number {
    // Split program into its instructions
    const programInstructions = input.split('');

    let stepCount = 0; // keep track of steps taken
    let i = 0; // the current index inside WAYPOINTS

    // We'll remove the instructions as we go,
    // so let's loop until they are empty
    while (programInstructions.length !== 0) {
        // Sort instructions by the distance they'll move the robot
        programInstructions.sort((a, b) => {
            return calculateDistance(b, i, WAYPOINTS) - calculateDistance(a, i, WAYPOINTS);
        });

        // Get and remove the best instruction
        const color = programInstructions.shift() as string;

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

/**
 * Calculate the distance of the current index to th next target color in the array
 * @param targetColor the color to find
 * @param i the current index
 * @param array the array to work on
 * @returns the distance to the next occurrence of the color
 */
function calculateDistance(targetColor: string, i: number, array: string[]) {
    let countSteps = 0;
    while (i !== array.indexOf(targetColor)) {
        i = safeIncrementIndex(i, array);
        countSteps++;
    }
    return countSteps === 0 ? 6 : countSteps;
}
