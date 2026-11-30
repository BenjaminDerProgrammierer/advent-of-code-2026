export default function solve(input: string): number {
    const productIds = input.split(',');

    let sum = 0;
    for (const line of productIds) {
        const firstNumber = line.split('-')[0] ?? '0';
        const lastNumber = line.split('-')[1] ?? '0';

        if (firstNumber?.startsWith('0') || lastNumber?.startsWith('0')) {
            continue;
        }

        for (let pid = parseInt(firstNumber, 10); pid <= parseInt(lastNumber, 10); pid++) {
            const pidStr = pid.toString();
            const halfLen = pidStr.length / 2;
            if (pidStr.substring(0, halfLen) === pidStr.substring(halfLen)) {
                sum += pid;
            }
        }
    }

    return sum;
}
