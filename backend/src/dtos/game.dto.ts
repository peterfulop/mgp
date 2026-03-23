import { Game, GameStatus } from '../models/game.model';
import { Card } from '../models/card.model';

export type PublicCard = Pick<Card, 'id' | 'isFaceUp' | 'isMatched'> & {
    emoji?: string;
};

export type PublicGameState = {
    gameId: string;
    settings: {
        pairCount: number;
        countdownSeconds: number;
        flipBackDelayMs: number;
        maxBadGuesses: number;
    };
    state: {
        status: Game['status'];
        turns: number;
        badGuesses: number;
        remainingSeconds: number;
    };
    board: PublicCard[];
};

function getRemainingSeconds(game: Game, now: number): number {
    const elapsed = Math.floor((now - game.startedAt) / 1000);
    return Math.max(game.countdownSeconds - elapsed, 0);
}

function toPublicCard(card: Card): PublicCard {
    return {
        id: card.id,
        isFaceUp: card.isFaceUp,
        isMatched: card.isMatched,
        ...(card.isFaceUp || card.isMatched ? { emoji: card.emoji } : {}),
    };
}

function deriveGameStatus(game: Game, remainingSeconds: number): GameStatus {
    // terminal states first
    if (game.status === 'WON' || game.status === 'LOST') {
        return game.status;
    }

    // timer rule
    if (remainingSeconds === 0) {
        return 'LOST';
    }

    // max mistakes rule
    if (game.maxBadGuesses !== undefined && game.badGuesses >= game.maxBadGuesses) {
        return 'LOST';
    }

    return 'ONGOING';
}

export function toPublicGameState(game: Game, now: number): PublicGameState {
    const remainingSeconds = getRemainingSeconds(game, now);
    const status = deriveGameStatus(game, remainingSeconds);
    return {
        gameId: game.id,
        settings: {
            pairCount: game.cards.length / 2,
            countdownSeconds: game.countdownSeconds,
            flipBackDelayMs: game.flipBackDelayMs,
            maxBadGuesses: game.maxBadGuesses,
        },
        state: {
            status,
            remainingSeconds,
            turns: game.turns,
            badGuesses: game.badGuesses,
        },
        board: game.cards.map(toPublicCard),
    };
}
