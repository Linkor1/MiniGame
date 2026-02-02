import game1 from 'assets/game-1.png';
import classes from './GameCard.module.css';

const gameImages: Record<number, string> = {
    1: game1,
};

export type GameCardProps = {
    imgNumber: number;
    cardName: string;
    onClick: () => void;
};

export function GameCard({ imgNumber, cardName, onClick }: GameCardProps) {
    return (
        <div className={classes.gameCard} onClick={onClick}>
            <img src={gameImages[imgNumber]} alt={cardName} />
            <h2>{cardName}</h2>
        </div>
    );
}
