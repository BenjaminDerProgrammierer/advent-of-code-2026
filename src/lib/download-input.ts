import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const projectRoot = path.resolve(import.meta.dirname, '..', '..');

async function readSession(): Promise<string> {
    const { AOC_SESSION } = process.env;
    const storedSession =
        AOC_SESSION?.trim() ||
        (await fs.readFile(path.join(projectRoot, '.aoc_session'), 'utf8').catch((error) => {
            if (error.code === 'ENOENT') return '';
            throw error;
        }));
    const session = storedSession.trim().replace(/^session=/, '');

    if (!session) {
        throw new Error('Set AOC_SESSION or put your session cookie in .aoc_session at the project root.');
    }

    return session;
}

export default async function downloadInput(year: number, day: number, overwriteExisting = false): Promise<void> {
    if (!Number.isSafeInteger(year) || year < 2015) {
        throw new RangeError('Year must be an integer starting at 2015.');
    }
    if (!Number.isInteger(day) || day < 1 || day > 25) {
        throw new RangeError('Day must be an integer between 1 and 25.');
    }

    const inputDirectory = path.join(projectRoot, 'data', 'input', String(year), String(day).padStart(2, '0'));
    const inputPath = path.join(inputDirectory, 'input.txt');
    const existingInput = await fs.stat(inputPath).catch((error) => {
        if (error.code === 'ENOENT') return undefined;
        throw error;
    });
    if (existingInput && !existingInput.isFile()) {
        throw new Error(`Input path is not a file: ${inputPath}`);
    }
    if (existingInput && !overwriteExisting) return;

    const session = await readSession();
    const response = await fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
        headers: {
            Cookie: `session=${session}`,
            'User-Agent': 'advent-of-code-2026 (+https://github.com/BenjaminDerProgrammierer/advent-of-code-2026)',
        },
        redirect: 'error',
    });
    if (response.status !== 200) {
        throw new Error(`Could not download Advent of Code input for ${year} day ${day} (HTTP ${response.status}).`);
    }

    const input = new Uint8Array(await response.arrayBuffer());
    await fs.mkdir(inputDirectory, { recursive: true });
    const temporaryPath = path.join(inputDirectory, `${randomUUID()}.tmp`);
    try {
        await fs.writeFile(temporaryPath, input);
        if (overwriteExisting) {
            await fs.rename(temporaryPath, inputPath);
        } else {
            await fs.link(temporaryPath, inputPath).catch((error) => {
                if (error.code !== 'EEXIST') throw error;
            });
        }
    } finally {
        await fs.rm(temporaryPath, { force: true });
    }
}
