import classes from './SudokuButton.module.css';

export type SudokuButtonProps = {
    value: number;
    onClick: (value: number) => void;
};

export function SudokuButton({ value, onClick }: SudokuButtonProps) {
    const handleClick = () => onClick(value);

    return (
        <button className={classes.sudokuButton} onClick={handleClick}>
            {value}
        </button>
    );
}
