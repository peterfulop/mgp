import { createCard, flipDown, flipUp, markMatched } from '../src/models/card.model';

describe('Card entity', () => {
    it('should flip up correctly', () => {
        const card = createCard('1', '🐶');
        const flipped = flipUp(card);

        expect(flipped.isFaceUp).toBe(true);
        expect(card.isFaceUp).toBe(false);
    });

    it('should not flip matched card down', () => {
        const card = createCard('1', '🐶');
        const matched = markMatched(card);
        const flippedDown = flipDown(matched);

        expect(flippedDown.isFaceUp).toBe(true);
    });
});
