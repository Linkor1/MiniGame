function shuffle<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

export function generateSudoku(): number[][] {
    const base = 3;
    const size = 9;

    const pattern = (r: number, c: number) => (base * (r % base) + Math.floor(r / base) + c) % size;

    const rBase = [0, 1, 2];

    const rowBlocks = shuffle(rBase);
    const colBlocks = shuffle(rBase);

    const rows = rowBlocks.flatMap((b) => shuffle(rBase).map((r) => b * base + r));

    const cols = colBlocks.flatMap((b) => shuffle(rBase).map((c) => b * base + c));

    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);

    return rows.map((r) => cols.map((c) => nums[pattern(r, c)]));
}

export function hideCells(matrix: number[][], count: number = 40): number[][] {
    const result = matrix.map((row) => [...row]);
    let removed = 0;

    while (removed < count) {
        const row = Math.floor(Math.random() * 9);
        const col = Math.floor(Math.random() * 9);

        if (result[row][col] !== 0) {
            result[row][col] = 0;
            removed++;
        }
    }

    return result;
}
