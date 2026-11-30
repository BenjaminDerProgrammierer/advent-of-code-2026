import fs from 'node:fs/promises';
import path from 'node:path';
import { program } from 'commander';

program
    .option('-Y, --year <number>', 'Puzzle year. Defaults to 2026.')
    .requiredOption('-d, --day <number>', 'Puzzle day. Required.')
    .option('--test', 'Read test.txt instead of input.txt.')
    .option('--two', 'Solve part 2. Defaults to part 1.')
    .helpOption('-h, --help', 'Show command help.');
program.parse();

const options = program.opts<{
    year?: string;
    day: string;
    test?: boolean;
    two?: boolean;
}>();
console.log(options);

const year = options.year ?? '2026';
const day = options.day;

const isTestInput = options.test ?? false;
const isPartTwo = options.two ?? false;

type SolverFunction = (input: string) => number;

async function getInput(year: string, day: string, isTestInput: boolean): Promise<string> {
    const inputPath = path.join(import.meta.dirname, '..', 'data', 'input', year, day.padStart(2, '0'), isTestInput ? 'test.txt' : 'input.txt');

    return fs.readFile(inputPath, 'utf8').then((s) => s.trim());
}

async function getSolver(year: string, day: string, isPartTwo: boolean): Promise<SolverFunction> {
    const solverPath = path.join(import.meta.dirname, 'days', year, day.padStart(2, '0'), isPartTwo ? 'part2.js' : 'part1.js');

    return import(solverPath).then((f) => f.default);
}

async function solveDay(year: string, day: string, isTestInput: boolean = false, isPartTwo: boolean = false): Promise<number> {
    const input = await getInput(year, day, isTestInput);
    const solver = await getSolver(year, day, isPartTwo);

    return solver(input);
}

console.log(
    `The${isTestInput ? ' test' : ''} solution for year ${year}, day ${day} (Part ${isPartTwo ? 2 : 1}) is: `,
    await solveDay(year, day, isTestInput, isPartTwo),
);
