export default function solve(input: string): number {
    // Convert input to an array of numbers
    const lines = input.split('\n').map((line) => parseInt(line, 10));

    // count unique containerIds - Map<containerId, amount>
    const containerIds: Map<number, number> = new Map();
    for (const line of lines) {
        const oldNumber = containerIds.get(line);
        if (oldNumber) {
            containerIds.set(line, oldNumber + 1);
        } else {
            containerIds.set(line, 1);
        }
    }

    // Sort by amount, descending
    const sortedArray = Array.from(containerIds)
        .sort((a, b) => b[1] - a[1])
        .map((s) => s[0]);
    if (!sortedArray[0] || !sortedArray[1] || !sortedArray[2]) {
        throw new Error('Less than three elements in file.');
    }

    // Multiply Top 3
    return sortedArray[0] * sortedArray[1] * sortedArray[2];
}
