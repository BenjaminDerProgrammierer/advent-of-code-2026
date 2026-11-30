export default function solve(input: string): number {
    const lines = input.split('\n');

    let state = 50;
    let numPointingZero = 0;
    for (const line of lines) {
        const isRight = line.substring(0, 1) === 'R';
        const delta = parseInt(line.substring(1), 10);

        state += isRight ? delta : -delta;

        if (state < 0) {
            state = 100 + state;
        }

        state %= 100;

        if (state === 0) {
            numPointingZero++;
        }
    }

    return numPointingZero;
}
