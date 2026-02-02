import classes from './HomeButton.module.css';

export type HomeButtonProps = {
    text?: string;
    onClick: () => void;
};

export function HomeButton({ text = 'Home', onClick }: HomeButtonProps) {
    return (
        <button className={classes.homeButton} onClick={onClick}>
            <div className={classes.arrow}></div>
            <span>{text}</span>
        </button>
    );
}
