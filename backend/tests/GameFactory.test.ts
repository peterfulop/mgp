import { generateShuffledCards } from '../src/models/game.factory';

describe('GameFactory - generateShuffledCards', () => {
    it('should generate correct number of cards', () => {
        const cards = generateShuffledCards(4);
        expect(cards).toHaveLength(8);
    });

    it('should generate exact pairs', () => {
        const cards = generateShuffledCards(4);

        const emojiCounts = cards.reduce<Record<string, number>>((acc, card) => {
            acc[card.emoji] = (acc[card.emoji] || 0) + 1;
            return acc;
        }, {});

        Object.values(emojiCounts).forEach((count) => {
            expect(count).toBe(2);
        });
    });

    it('should generate unique card ids', () => {
        const cards = generateShuffledCards(4);

        const ids = cards.map((c) => c.id);
        const uniqueIds = new Set(ids);

        expect(uniqueIds.size).toBe(cards.length);
    });
});
