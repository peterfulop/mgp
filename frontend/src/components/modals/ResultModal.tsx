import Button from '../../atom/Button';
import type { GetGame200 as Game } from '../../api/model';
import Modal from '../../atom/Modal';
import { memo } from 'react';

type ResultModalProps = {
    game: Game;
    remainingSeconds: number;
    onRestart: () => void;
};

const ResultModal = ({ game, remainingSeconds, onRestart }: ResultModalProps) => {
    const { status, badGuesses } = game.state;
    const { maxBadGuesses } = game.settings;
    const matches = game.board.filter((c) => c.isMatched).length / 2;

    return (
        <Modal title={status === 'WON' ? 'You Won!' : 'Game Over'} isClosable={false}>
            <div>
                <p style={{ padding: '20px 24px', fontSize: 18, textAlign: 'center' }}>
                    {status === 'WON'
                        ? 'Congratulations! You have won the game.'
                        : 'Better luck next time!'}
                </p>
                <p className="result-text">matches: {matches || 0}</p>
                <p className="result-text">
                    mistakes: {badGuesses || 0} / {maxBadGuesses}
                </p>
                {status === 'WON' && (
                    <p className="result-text">remaining time: {remainingSeconds || 0} sec</p>
                )}
                <p style={{ padding: '20px 24px', textAlign: 'center' }}>
                    Do you want to play again?
                </p>
                <div
                    style={{
                        padding: 20,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 15,
                    }}
                >
                    <Button onClick={() => onRestart()}>Play Again</Button>
                </div>
            </div>
        </Modal>
    );
};

export default memo(ResultModal);
