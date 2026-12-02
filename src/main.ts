import fs from 'node:fs/promises';
import path from 'node:path';
import { program } from 'commander';
import downloadInput from './lib/download-input.js';

program
    .option('-Y, --year <number>', 'Puzzle year. Defaults to 2026.')
    .requiredOption('-d, --day <number>', 'Puzzle day. Required.')
    .option('--test', 'Read the shared or part-specific test input.')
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

async function getInput(year: string, day: string, isTestInput: boolean, isPartTwo: boolean): Promise<string> {
    const inputDir = path.join(import.meta.dirname, '..', 'data', 'input', year, day.padStart(2, '0'));
    let inputPath = path.join(inputDir, isTestInput ? 'test.txt' : 'input.txt');

    try {
        const input = await fs.readFile(inputPath, 'utf8').catch((error: NodeJS.ErrnoException) => {
            if (!isTestInput || error.code !== 'ENOENT') throw error;

            inputPath = path.join(inputDir, isPartTwo ? 'test2.txt' : 'test1.txt');
            return fs.readFile(inputPath, 'utf8');
        });
        return input.trim();
    } catch {
        console.error('Input file ', inputPath, " couldn't be read.");
        process.exit(1);
    }
}

async function getSolver(year: string, day: string, isPartTwo: boolean): Promise<SolverFunction> {
    const solverPath = path.join(import.meta.dirname, 'days', year, day.padStart(2, '0'), isPartTwo ? 'part2.js' : 'part1.js');
    try {
        return import(solverPath).then((f) => f.default);
    } catch {
        console.error('Solver file ', solverPath, " couldn't be read.");
        process.exit(1);
    }
}

async function solveDay(year: string, day: string, isTestInput: boolean = false, isPartTwo: boolean = false): Promise<number> {
    try {
        await downloadInput(parseInt(year, 10), parseInt(day, 10), false);
    } catch (e) {
        console.warn("Input couldn't be downloaded - input reading might fail", e);
    }

    const input = await getInput(year, day, isTestInput, isPartTwo);
    const solver = await getSolver(year, day, isPartTwo);

    return solver(input);
}

console.log(
    `The${isTestInput ? ' test' : ''} solution for year ${year}, day ${day} (Part ${isPartTwo ? 2 : 1}) is: `,
    await solveDay(year, day, isTestInput, isPartTwo),
);
