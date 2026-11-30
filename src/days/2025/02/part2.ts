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
            if (isInvalidId(pid.toString())) {
                sum += pid;
            }
        }
    }

    return sum;
}

function splitEqual(str: string, n: number): string[] {
    const partLength = str.length / n;
    return Array.from({ length: n }, (_, i) => str.slice(i * partLength, (i + 1) * partLength));
}

function isInvalidId(pid: string): boolean {
    for (let partLen = 1; partLen <= pid.length / 2; partLen++) {
        if (pid.length % partLen !== 0) {
            continue;
        }
        const split = splitEqual(pid, pid.length / partLen);
        if (split.every((element) => element === split[0])) {
            return true;
        }
    }
    return false;
}
