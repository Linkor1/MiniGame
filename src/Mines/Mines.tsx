import { useState } from 'react';
import classes from './Mines.module.css';
import { Wrapper } from 'components/Wrapper/Wrapper';
import { HomeButton } from 'components/HomeButton/HomeButton';

export type MinesProps = {
    backHome: () => void;
};

type Cell = {
    row: number;
    col: number;
    mine: boolean;
    revealed: boolean;
    flagged: boolean;
    adj: number;
};

function createBoard(rows = 8, cols = 8, mines = 10): Cell[][] {
    const board: Cell[][] = [];

    for (let r = 0; r < rows; r++) {
        const row: Cell[] = [];
        for (let c = 0; c < cols; c++) {
            row.push({ row: r, col: c, mine: false, revealed: false, flagged: false, adj: 0 });
        }
        board.push(row);
    }

    let placed = 0;
    while (placed < mines) {
        const r = Math.floor(Math.random() * rows);
        const c = Math.floor(Math.random() * cols);
        if (!board[r][c].mine) {
            board[r][c].mine = true;
            placed++;
        }
    }

    const dirs = [-1, 0, 1];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c].mine) continue;
            let count = 0;
            for (const dr of dirs) {
                for (const dc of dirs) {
                    if (dr === 0 && dc === 0) continue;
                    const nr = r + dr;
                    const nc = c + dc;
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc].mine) count++;
                }
            }
            board[r][c].adj = count;
        }
    }

    return board;
}

export function Mines({ backHome }: MinesProps) {
    const [board, setBoard] = useState<Cell[][]>(() => createBoard());
    const [lost, setLost] = useState(false);
    const [won, setWon] = useState(false);

    function revealCell(r: number, c: number) {
        if (lost || won) return;
        const copy = board.map((row) => row.map((cell) => ({ ...cell })));
        const cell = copy[r][c];
        if (cell.flagged || cell.revealed) return;
        cell.revealed = true;
        if (cell.mine) {
            setLost(true);

            for (const row of copy) for (const cl of row) if (cl.mine) cl.revealed = true;
            setBoard(copy);
            return;
        }

        if (cell.adj === 0) {
            floodReveal(copy, r, c);
        }

        setBoard(copy);
        checkWin(copy);
    }

    function floodReveal(copy: Cell[][], r: number, c: number) {
        const rows = copy.length;
        const cols = copy[0].length;
        const stack: [number, number][] = [[r, c]];
        const dirs = [-1, 0, 1];
        while (stack.length) {
            const [cr, cc] = stack.pop()!;
            for (const dr of dirs) {
                for (const dc of dirs) {
                    if (dr === 0 && dc === 0) continue;
                    const nr = cr + dr;
                    const nc = cc + dc;
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                        const ncell = copy[nr][nc];
                        if (!ncell.revealed && !ncell.flagged && !ncell.mine) {
                            ncell.revealed = true;
                            if (ncell.adj === 0) stack.push([nr, nc]);
                        }
                    }
                }
            }
        }
    }

    function toggleFlag(e: React.MouseEvent, r: number, c: number) {
        e.preventDefault();
        if (lost || won) return;
        const copy = board.map((row) => row.map((cell) => ({ ...cell })));
        const cell = copy[r][c];
        if (cell.revealed) return;
        cell.flagged = !cell.flagged;
        setBoard(copy);
        checkWin(copy);
    }

    function checkWin(copy: Cell[][]) {
        let allRevealedOrMined = true;
        for (const row of copy) {
            for (const c of row) {
                if (!c.mine && !c.revealed) {
                    allRevealedOrMined = false;
                    break;
                }
            }
            if (!allRevealedOrMined) break;
        }
        if (allRevealedOrMined) setWon(true);
    }

    function reset() {
        setBoard(createBoard());
        setLost(false);
        setWon(false);
    }

    return (
        <Wrapper column width={500}>
            <HomeButton onClick={backHome} />
            <div className={classes.headerRow}>
                <button onClick={reset}>Reset</button>
                <div className={classes.status}>
                    {lost ? '💥 Lost' : won ? '🏆 Won' : '🙂 Playing'}
                </div>
            </div>
            <div className={classes.board}>
                {board.map((row, r) => (
                    <div key={r} className={classes.row}>
                        {row.map((cell, c) => (
                            <button
                                key={`${r}-${c}`}
                                className={`${classes.cell} ${cell.revealed ? classes.revealed : ''}`}
                                onClick={() => revealCell(r, c)}
                                onContextMenu={(e) => toggleFlag(e, r, c)}
                            >
                                {cell.revealed
                                    ? cell.mine
                                        ? '💣'
                                        : cell.adj || ''
                                    : cell.flagged
                                      ? '🚩'
                                      : ''}
                            </button>
                        ))}
                    </div>
                ))}
            </div>
        </Wrapper>
    );
}
