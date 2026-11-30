export default function solve(input: string): number {
    const lines = input.split('\n');

    let state = 50;
    let numPointingZero = 0;
    for (const line of lines) {
        const isRight = line.substring(0, 1) === 'R';
        const delta = parseInt(line.substring(1), 10);

        const remainingClicks = delta % 100;
        const clicksToZero = (isRight ? 100 - state : state) || 100;

        numPointingZero += Math.floor(delta / 100);
        if (remainingClicks >= clicksToZero) {
            numPointingZero++;
        }

        const offset = isRight ? remainingClicks : -remainingClicks;
        state = (state + offset + 100) % 100;
    }

    return numPointingZero;
}
