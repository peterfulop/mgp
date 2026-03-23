import { v4 as uuidv4 } from 'uuid';

import { createGame, flip, resolvePendingFlipBack } from '../models/game.model';
import { generateShuffledCards } from '../models/game.factory';
import { GameRepository } from '../repositories/game.repository';
import { toPublicGameState, PublicGameState } from '../dtos/game.dto';
import { logBoard, logRepositoryState } from '../utils/logger';
import { BadRequestError, NotFoundError } from '../errors/HttpError';
import { EMOJIS, GAME_CONFIG } from '../constants';

type CreateGameInput = {
    pairCount: number;
    countdownSeconds: number;
    flipBackDelayMs?: number;
};

export class GameService {
    constructor(
        private repository: GameRepository,
        private now = () => Date.now(),
    ) {}

    async create(input: CreateGameInput): Promise<PublicGameState> {
        const { pairCount, countdownSeconds } = input;

        if (pairCount === null || countdownSeconds === null) {
            throw new BadRequestError('Invalid input.');
        }

        if (pairCount < GAME_CONFIG.MIN_PAIRS || pairCount > GAME_CONFIG.MAX_PAIRS) {
            throw new BadRequestError(
                `Pair count must be between ${GAME_CONFIG.MIN_PAIRS} and ${GAME_CONFIG.MAX_PAIRS}`,
            );
        }

        if (pairCount > EMOJIS.length) {
            throw new BadRequestError(`Only ${EMOJIS.length} unique emojis available`);
        }

        const id = uuidv4();
        const cards = generateShuffledCards(pairCount);

        const game = createGame({
            id,
            cards,
            settings: {
                pairCount: pairCount,
                countdownSeconds: countdownSeconds,
                maxBadGuesses: pairCount * 2, // optional, will use default if not provided
                flipBackDelayMs: GAME_CONFIG.DEFAULT_FLIP_BACK_DELAY_MS, // optional, will use default if not provided
            },
            now: this.now(),
        });

        await this.repository.create(game);
        logBoard(game);
        logRepositoryState(this.repository as any);

        return toPublicGameState(game, this.now());
    }

    async get(gameId: string): Promise<PublicGameState> {
        const game = await this.repository.findById(gameId);

        if (!game) {
            throw new NotFoundError('Game not found');
        }

        const now = this.now();

        const updatedGame = resolvePendingFlipBack(game, now);

        await this.repository.save(updatedGame);

        return toPublicGameState(updatedGame, now);
    }

    async flip(gameId: string, cardId: string): Promise<PublicGameState> {
        const game = await this.repository.findById(gameId);

        if (!game) {
            throw new NotFoundError('Game not found');
        }

        const now = this.now();

        const updatedGame = flip(game, cardId, now);

        await this.repository.save(updatedGame);
        logBoard(updatedGame);
        logRepositoryState(this.repository as any);

        return toPublicGameState(updatedGame, now);
    }

    async restart(gameId: string): Promise<PublicGameState> {
        const existing = await this.repository.findById(gameId);

        if (!existing) {
            throw new NotFoundError('Game not found');
        }

        const now = this.now();

        const cards = generateShuffledCards(existing.cards.length / 2);

        const restarted = createGame({
            id: existing.id,
            cards,
            settings: {
                pairCount: existing.cards.length / 2,
                countdownSeconds: existing.countdownSeconds,
                flipBackDelayMs: existing.flipBackDelayMs,
            },
            now,
        });

        await this.repository.save(restarted);

        return toPublicGameState(restarted, now);
    }
}
