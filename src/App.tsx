import './App.css';
import { Sudoku } from 'Sudoku/Sudoku';
import { generateSudoku, hideCells } from 'GenerateSudoku';
import { Wrapper } from 'components/Wrapper/Wrapper';
import { GameCard } from 'components/GameCard/GameCard';
import { Mines } from 'Mines/Mines';
import { Chess } from 'Chess/Chess';
import { useState } from 'react';

const matrix = generateSudoku();
const puzzle = hideCells(matrix, 35);

function App() {
    const [activeGame, setActiveGame] = useState<number>(0);

    return (
        <>
            {activeGame === 0 && (
                <Wrapper center>
                    <div className="minigame-header">
                        <h1>🎮 MiniGame</h1>
                        <p>Choose your game and enjoy!</p>
                    </div>
                    <div className="games-grid">
                        <GameCard cardName="Sudoku" imgNumber={1} onClick={() => setActiveGame(1)} />
                        <GameCard cardName="Mines" imgNumber={1} onClick={() => setActiveGame(2)} />
                        <GameCard cardName="Chess" imgNumber={1} onClick={() => setActiveGame(3)} />
                    </div>
                </Wrapper>
            )}

            {activeGame === 1 && (
                <Wrapper title="Sudoku">
                    <Sudoku puzzle={puzzle} matrix={matrix} backHome={() => setActiveGame(0)} />
                </Wrapper>
            )}
            {activeGame === 2 && (
                <Wrapper title="Mines">
                    <Mines backHome={() => setActiveGame(0)} />
                </Wrapper>
            )}
            {activeGame === 3 && (
                <Wrapper title="Chess">
                    <Chess backHome={() => setActiveGame(0)} />
                </Wrapper>
            )}
        </>
    );
}

export default App;
