import { EMOJIS, GAME_CONFIG } from '../src/constants';
import { BadRequestError, NotFoundError } from '../src/errors/HttpError';
import { InMemoryGameRepository } from '../src/repositories/inMemoryGame.repository';
import { GameService } from '../src/services/game.service';
import { describe, it, expect } from '@jest/globals';

describe('GameService', () => {
    let repo: InMemoryGameRepository;
    let service: GameService;

    const NOW = 1000;

    beforeEach(() => {
        repo = new InMemoryGameRepository();
        service = new GameService(repo, () => NOW);
    });

    describe('create()', () => {
        it('should create a new game', async () => {
            const game = await service.create({
                pairCount: 4,
                countdownSeconds: 60,
            });

            expect(game.board).toHaveLength(8);
            expect(game.state.turns).toBe(0);
            expect(game.state.badGuesses).toBe(0);
            expect(await repo.getAll()).toHaveLength(1);
        });

        it('should throw if pairCount below minimum', async () => {
            await expect(
                service.create({
                    pairCount: GAME_CONFIG.MIN_PAIRS - 1,
                    countdownSeconds: 60,
                }),
            ).rejects.toThrow(BadRequestError);
        });

        it('should throw if pairCount above maximum', async () => {
            await expect(
                service.create({
                    pairCount: GAME_CONFIG.MAX_PAIRS + 1,
                    countdownSeconds: 60,
                }),
            ).rejects.toThrow(BadRequestError);
        });

        it('should throw if pairCount exceeds emoji count', async () => {
            await expect(
                service.create({
                    pairCount: EMOJIS.length + 1,
                    countdownSeconds: 60,
                }),
            ).rejects.toThrow(BadRequestError);
        });
    });

    describe('get()', () => {
        it('should return existing game', async () => {
            const created = await service.create({
                pairCount: 4,
                countdownSeconds: 60,
            });

            const fetched = await service.get(created.gameId);

            expect(fetched.gameId).toBe(created.gameId);
            expect(fetched.board).toHaveLength(8);
        });

        it('should throw if game not found', async () => {
            await expect(service.get('missing-id')).rejects.toThrow(NotFoundError);
        });
    });

    describe('flip()', () => {
        it('should flip a card', async () => {
            const created = await service.create({
                pairCount: 4,
                countdownSeconds: 60,
            });

            const cardId = created.board[0].id;
            const updated = await service.flip(created.gameId, cardId);
            expect(updated.board).toHaveLength(created.board.length);
        });

        it('should throw if game not found', async () => {
            await expect(service.flip('missing-id', 'card-id')).rejects.toThrow(NotFoundError);
        });
    });

    describe('restart()', () => {
        it('should restart existing game', async () => {
            const created = await service.create({
                pairCount: 4,
                countdownSeconds: 60,
            });

            const restarted = await service.restart(created.gameId);

            expect(restarted.gameId).toBe(created.gameId);
            expect(restarted.board).toHaveLength(created.board.length);
            expect(restarted.state.turns).toBe(0);
            expect(restarted.state.badGuesses).toBe(0);
        });

        it('should throw if game not found', async () => {
            await expect(service.restart('missing-id')).rejects.toThrow(NotFoundError);
        });
    });
});
