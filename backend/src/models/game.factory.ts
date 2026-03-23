import { EMOJIS } from '../constants';
import { createCard, Card } from './card.model';

export function generateShuffledCards(pairCount: number): Card[] {
    // Randomly pick unique emojis
    const selectedEmojis = shuffleArray(EMOJIS).slice(0, pairCount);

    // Duplicate each emoji to create pairs
    const duplicated = selectedEmojis.flatMap((emoji) => [emoji, emoji]);

    // Shuffle cards again for random board
    const shuffled = shuffleArray(duplicated);

    return shuffled.map((emoji, index) => createCard(`card-${index}`, emoji));
}

// Fisher–Yates Shuffle (pure)
export function shuffleArray<T>(array: T[]): T[] {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}
