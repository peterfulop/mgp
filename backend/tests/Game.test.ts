import { createGame, flip } from '../src/models/game.model';
import { createCard } from '../src/models/card.model';

function createTestGame(now: number) {
    const cards = [
        createCard('1', '🐶'),
        createCard('2', '🐶'),
        createCard('3', '🐱'),
        createCard('4', '🐱'),
    ];

    return createGame({
        id: 'game-1',
        cards,
        settings: {
            pairCount: 2,
            countdownSeconds: 60,
            flipBackDelayMs: 1000,
        },
        now,
    });
}

describe('Game domain - flip lifecycle', () => {
    it('should flip first card', () => {
        const now = 1000;
        let game = createTestGame(now);

        game = flip(game, '1', now);

        const flipped = game.cards.find((c) => c.id === '1')!;
        expect(flipped.isFaceUp).toBe(true);
        expect(game.currentlyFlippedIds).toEqual(['1']);
    });

    it('should match two cards', () => {
        const now = 1000;
        let game = createTestGame(now);

        game = flip(game, '1', now);
        game = flip(game, '2', now);

        const card1 = game.cards.find((c) => c.id === '1')!;
        const card2 = game.cards.find((c) => c.id === '2')!;

        expect(card1.isMatched).toBe(true);
        expect(card2.isMatched).toBe(true);
        expect(game.turns).toBe(1);
        expect(game.currentlyFlippedIds).toEqual([]);
    });

    it('should register mismatch and set flipBackAt', () => {
        const now = 1000;
        let game = createTestGame(now);

        game = flip(game, '1', now);
        game = flip(game, '3', now);

        expect(game.turns).toBe(1);
        expect(game.badGuesses).toBe(1);
        expect(game.flipBackAt).toBe(now + game.flipBackDelayMs);
    });

    it('should flip cards back after delay', () => {
        const now = 1000;
        let game = createTestGame(now);

        game = flip(game, '1', now);
        game = flip(game, '3', now);

        // advance time beyond flipBackDelay
        const later = now + game.flipBackDelayMs + 1;
        game = flip(game, '2', later); // trigger resolvePendingFlipBack

        const card1 = game.cards.find((c) => c.id === '1')!;
        const card3 = game.cards.find((c) => c.id === '3')!;

        expect(card1.isFaceUp).toBe(false);
        expect(card3.isFaceUp).toBe(false);
    });

    it('should detect win when all pairs matched', () => {
        const now = 1000;
        let game = createTestGame(now);

        game = flip(game, '1', now);
        game = flip(game, '2', now);

        game = flip(game, '3', now);
        game = flip(game, '4', now);

        expect(game.status).toBe('WON');
    });

    it('should detect timeout loss', () => {
        const now = 1000;
        let game = createTestGame(now);

        const expiredTime = now + 61_000;

        game = flip(game, '1', expiredTime);

        expect(game.status).toBe('LOST');
    });
});
