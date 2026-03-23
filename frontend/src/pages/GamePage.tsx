import { useState } from 'react';
import Card from '../components/Card/Card';
import Board from '../components/Board';
import Header from '../components/Header/Header';
import useGame from '../hooks/useGame';
import useGameTimer from '../hooks/useGameTimer';
import Loading from '../components/Loading';
import Layout from '../components/Layout/Layout';
import ErrorContainer from '../components/ErrorContainer';
import SettingsModal from '../components/modals/SettingsModal';
import ResultModal from '../components/modals/ResultModal';

export const GamePage = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [remainingSeconds, setRemainingSeconds] = useState(0);

    const {
        game,
        gameId,
        error,
        isLoading,
        isPending,
        refetch,
        flipCard,
        createNewGame,
        restartGame,
    } = useGame({ setRemainingSeconds });

    useGameTimer({ game, error, setRemainingSeconds, refetch });

    const openCards = game?.board.filter((c) => c.isFaceUp && !c.isMatched).length ?? 0;
    const isBoardLocked = isPending || openCards === 2;

    if (isLoading) {
        return <Loading />;
    }

    if (!isLoading && error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        return <ErrorContainer message={errorMessage} />;
    }

    return (
        <>
            {!gameId && (
                <SettingsModal
                    isNewGame
                    isOpen={true}
                    onSave={({ newPairCount, newCountdownSeconds }) => {
                        createNewGame(newPairCount, newCountdownSeconds);
                        setIsSettingsOpen(false);
                    }}
                />
            )}
            {game && (
                <Layout>
                    <Header
                        matches={game.board.filter((c) => c.isMatched).length / 2}
                        mistakes={game.state.badGuesses}
                        maxBadGuesses={game.settings.maxBadGuesses}
                        countdownSeconds={remainingSeconds}
                        setIsSettingsOpen={setIsSettingsOpen}
                        restartGame={() => restartGame()}
                    />
                    <Board>
                        {game.board.map((card) => (
                            <Card
                                key={card.id}
                                card={card}
                                onClick={() => flipCard(card.id)}
                                disabled={isBoardLocked}
                            />
                        ))}
                    </Board>
                </Layout>
            )}
            {game && game.state.status === 'ONGOING' && (
                <SettingsModal
                    isOpen={isSettingsOpen}
                    onClose={() => setIsSettingsOpen(false)}
                    gameSettings={{
                        pairCount: game.settings.pairCount,
                        countdownSeconds: game.settings.countdownSeconds,
                    }}
                    onSave={({ newPairCount, newCountdownSeconds }) => {
                        createNewGame(newPairCount, newCountdownSeconds);
                        setIsSettingsOpen(false);
                    }}
                />
            )}
            {game && (game.state.status === 'WON' || game.state.status === 'LOST') && (
                <ResultModal
                    game={game}
                    remainingSeconds={remainingSeconds}
                    onRestart={() => {
                        createNewGame(game.settings.pairCount, game.settings.countdownSeconds);
                        setIsSettingsOpen(false);
                    }}
                />
            )}
        </>
    );
};
