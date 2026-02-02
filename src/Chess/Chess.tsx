import { useState } from 'react';
import classes from './Chess.module.css';
import { Wrapper } from 'components/Wrapper/Wrapper';
import { HomeButton } from 'components/HomeButton/HomeButton';

export type ChessProps = {
    backHome: () => void;
};

const initialBoard = (): (string | null)[][] => {
    const whiteBack = ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖'];
    const blackBack = ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'];
    const board: (string | null)[][] = [];
    board.push(blackBack.slice());
    board.push(Array(8).fill('♟'));
    for (let i = 0; i < 4; i++) board.push(Array(8).fill(null));
    board.push(Array(8).fill('♙'));
    board.push(whiteBack.slice());
    return board;
};

export function Chess({ backHome }: ChessProps) {
    const [board, setBoard] = useState<(string | null)[][]>(() => initialBoard());
    const [selected, setSelected] = useState<[number, number] | null>(null);

    function onCellClick(r: number, c: number) {
        const piece = board[r][c];
        if (selected) {
            const [sr, sc] = selected;
            if (sr === r && sc === c) {
                setSelected(null);
                return;
            }

            const copy = board.map((row) => row.slice());
            copy[r][c] = copy[sr][sc];
            copy[sr][sc] = null;
            setBoard(copy);
            setSelected(null);
        } else {
            if (piece) setSelected([r, c]);
        }
    }

    function reset() {
        setBoard(initialBoard());
        setSelected(null);
    }

    return (
        <Wrapper column width={520}>
            <HomeButton onClick={backHome} />
            <div className={classes.headerRow}>
                <button onClick={reset}>Reset</button>
            </div>

            <div className={classes.board}>
                {board.map((row, r) => (
                    <div key={r} className={classes.row}>
                        {row.map((cell, c) => {
                            const isSelected = selected && selected[0] === r && selected[1] === c;
                            return (
                                <button
                                    key={`${r}-${c}`}
                                    className={`${classes.cell} ${isSelected ? classes.selected : ''}`}
                                    onClick={() => onCellClick(r, c)}
                                >
                                    {cell || ''}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>
            <div className={classes.hint}>
                Click a piece, then click destination to move (no rules enforced)
            </div>
        </Wrapper>
    );
}
