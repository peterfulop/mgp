import { Game } from '../models/game.model';
import { InMemoryGameRepository } from '../repositories/inMemoryGame.repository';

export async function logRepositoryState(repo: InMemoryGameRepository) {
    if (process.env.NODE_ENV === 'production') {
        return;
    }

    const games = await repo.getAll();

    console.log('\n===== ACTIVE GAMES =====');
    console.table(
        games.map((g) => ({
            id: g.id,
            status: g.status,
            turns: g.turns,
            badGuesses: g.badGuesses,
            remainingSeconds: Math.max(
                g.countdownSeconds - Math.floor((Date.now() - g.startedAt) / 1000),
                0,
            ),
        })),
    );
}

export function logBoard(game: Game) {
    if (process.env.NODE_ENV === 'production') {
        return;
    }

    console.log(`\n===== BOARD STATE (Game: ${game.id}) =====`);

    console.table(
        game.cards.map((card) => ({
            id: card.id,
            emoji: card.emoji,
            isFaceUp: card.isFaceUp,
            isMatched: card.isMatched,
        })),
    );
}
