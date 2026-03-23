export type Card = {
    readonly id: string;
    readonly emoji: string;
    readonly isFaceUp: boolean;
    readonly isMatched: boolean;
};

export function createCard(id: string, emoji: string): Card {
    return {
        id,
        emoji,
        isFaceUp: false,
        isMatched: false,
    };
}

export function canBeFlipped(card: Card): boolean {
    return !card.isMatched && !card.isFaceUp;
}

export function flipUp(card: Card): Card {
    if (!canBeFlipped(card)) return card;

    return {
        ...card,
        isFaceUp: true,
    };
}

export function flipDown(card: Card): Card {
    if (card.isMatched) return card;

    return {
        ...card,
        isFaceUp: false,
    };
}

export function markMatched(card: Card): Card {
    if (card.isMatched) return card;

    return {
        ...card,
        isMatched: true,
        isFaceUp: true,
    };
}

export function isMatch(cardA: Card, cardB: Card): boolean {
    return cardA.emoji === cardB.emoji;
}
