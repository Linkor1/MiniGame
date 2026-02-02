import { Block } from 'components/Block/Block';
import classes from './Sudoku.module.css';
import { useState, type CSSProperties } from 'react';
import { SudokuButton } from 'components/SudokuButton/SudokuButton';
import { Wrapper } from 'components/Wrapper/Wrapper';
import { HomeButton } from 'components/HomeButton/HomeButton';

export type SudokuProps = {
    matrix: number[][];
    puzzle: number[][];
    backHome: () => void;
};

const arrey: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function Sudoku({ matrix, puzzle, backHome }: SudokuProps) {
    const [activeId, setActiveId] = useState<number[]>([-1, -1]);
    const [puzzleState, setPuzzleState] = useState<number[][]>(puzzle);

    const onSudokuButtonClick = (value: number) => {
        const [row, col] = activeId;

        if (row === -1 || col === -1) return;

        if (matrix[row][col] === value) {
            const copy = puzzleState.map((r) => [...r]);
            copy[row][col] = value;
            setPuzzleState(copy);
        }
    };

    const reset = () => {
        setPuzzleState(puzzle.map((r) => [...r]));
        setActiveId([-1, -1]);
    };

    return (
        <Wrapper column={true} width={450}>
            <div className={classes.headerRow}>
                <HomeButton onClick={backHome} />
                <button onClick={reset}>Reset</button>
            </div>
            <div className={classes.sudoku}>
                {puzzleState.map((row, rowIndex) =>
                    row.map((value, colIndex) => {
                        const active: CSSProperties = {};

                        if (rowIndex === activeId[0] || colIndex === activeId[1]) {
                            active.backgroundColor = 'beige';
                        }

                        return (
                            <Block
                                key={`${rowIndex}-${colIndex}`}
                                value={value}
                                active={active}
                                onClick={() => setActiveId([rowIndex, colIndex])}
                            />
                        );
                    }),
                )}
            </div>
            <Wrapper>
                {arrey.map((value) => (
                    <SudokuButton
                        key={value}
                        value={value}
                        onClick={onSudokuButtonClick}
                    ></SudokuButton>
                ))}
            </Wrapper>
        </Wrapper>
    );
}
