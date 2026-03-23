import { Card, flipDown, flipUp, markMatched } from './card.model';

export type GameStatus = 'ONGOING' | 'WON' | 'LOST';

export type Game = {
    readonly id: string;
    readonly cards: Card[];
    readonly turns: number;
    readonly badGuesses: number;
    readonly maxBadGuesses: number;
    readonly status: GameStatus;
    readonly startedAt: number;
    readonly countdownSeconds: number;
    readonly flipBackDelayMs: number;
    readonly currentlyFlippedIds: string[];
    readonly flipBackAt?: number;
};

export type GameSettings = {
    pairCount: number;
    countdownSeconds: number;
    flipBackDelayMs?: number;
    maxBadGuesses?: number;
};

export function createGame(params: {
    id: string;
    cards: Card[];
    settings: GameSettings;
    now: number;
}): Game {
    const { id, cards, settings, now } = params;

    return {
        id,
        cards,
        turns: 0,
        badGuesses: 0,
        status: 'ONGOING',
        startedAt: now,
        countdownSeconds: settings.countdownSeconds,
        flipBackDelayMs: settings.flipBackDelayMs ?? 800,
        maxBadGuesses: settings.maxBadGuesses ?? settings.pairCount * 2,
        currentlyFlippedIds: [],
        flipBackAt: undefined,
    };
}

function getRemainingSeconds(game: Game, now: number): number {
    const elapsed = Math.floor((now - game.startedAt) / 1000);
    return Math.max(game.countdownSeconds - elapsed, 0);
}

function isTimeUp(game: Game, now: number): boolean {
    return getRemainingSeconds(game, now) <= 0;
}

export function resolvePendingFlipBack(game: Game, now: number): Game {
    if (!game.flipBackAt) return game;

    if (now < game.flipBackAt) return game;

    const cards = game.cards.map((c) =>
        game.currentlyFlippedIds.includes(c.id) ? flipDown(c) : c,
    );

    return {
        ...game,
        cards,
        currentlyFlippedIds: [],
        flipBackAt: undefined,
    };
}

export function flip(game: Game, cardId: string, now: number): Game {
    if (game.status !== 'ONGOING') return game;

    if (game.currentlyFlippedIds.length === 2 && now < game.flipBackAt!) {
        return game;
    }

    if (isTimeUp(game, now)) {
        return { ...game, status: 'LOST' };
    }

    if (game.maxBadGuesses !== undefined && game.badGuesses >= game.maxBadGuesses) {
        return {
            ...game,
            status: 'LOST',
        };
    }

    // resolve pending mismatch
    game = resolvePendingFlipBack(game, now);

    const card = game.cards.find((c) => c.id === cardId);
    if (!card || card.isMatched || card.isFaceUp) return game;

    // flip the selected card
    const cards = game.cards.map((c) => (c.id === cardId ? flipUp(c) : c));

    const flipped = [...game.currentlyFlippedIds, cardId];

    // FIRST CARD
    if (flipped.length === 1) {
        return {
            ...game,
            cards,
            currentlyFlippedIds: flipped,
        };
    }

    // SECOND CARD
    if (flipped.length === 2) {
        const [firstId, secondId] = flipped;
        const first = cards.find((c) => c.id === firstId)!;
        const second = cards.find((c) => c.id === secondId)!;

        const turns = game.turns + 1;

        if (first.emoji === second.emoji) {
            const matchedCards = cards.map((c) =>
                c.id === firstId || c.id === secondId ? markMatched(c) : c,
            );

            const allMatched = matchedCards.every((c) => c.isMatched);

            return {
                ...game,
                cards: matchedCards,
                turns,
                currentlyFlippedIds: [],
                status: allMatched ? 'WON' : 'ONGOING',
            };
        }

        // mismatch
        return {
            ...game,
            cards,
            turns,
            badGuesses: game.badGuesses + 1,
            currentlyFlippedIds: flipped,
            flipBackAt: now + game.flipBackDelayMs,
        };
    }

    return game;
}
