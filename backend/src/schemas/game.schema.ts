import { z } from 'zod';
import { GAME_CONFIG } from '../constants';

export const createGameBodySchema = z.object({
    pairCount: z.number().int().min(GAME_CONFIG.MIN_PAIRS).max(GAME_CONFIG.MAX_PAIRS),
    countdownSeconds: z
        .number()
        .int()
        .min(GAME_CONFIG.MIN_COUNTDOWN_SECONDS)
        .max(GAME_CONFIG.MAX_COUNTDOWN_SECONDS),
});

export const flipCardBodySchema = z.object({
    cardId: z.string().min(1),
});

export const gameParamsSchema = z.object({
    gameId: z.uuid(),
});

export const cardSchema = z.object({
    id: z.string(),
    emoji: z.string().nullable(),
    isFaceUp: z.boolean(),
    isMatched: z.boolean(),
});

export const gameStatusSchema = z.enum(['ONGOING', 'WON', 'LOST']);

export const publicGameStateSchema = z.object({
    gameId: z.uuid(),
    settings: z.object({
        pairCount: z.number().int(),
        countdownSeconds: z.number().int(),
        flipBackDelayMs: z.number().int(),
        maxBadGuesses: z.number().int().min(1),
    }),
    state: z.object({
        status: gameStatusSchema,
        turns: z.number().int(),
        badGuesses: z.number().int(),
        remainingSeconds: z.number().int(),
    }),
    board: z.array(cardSchema),
});

export type CreateGameBody = z.infer<typeof createGameBodySchema>;
export type FlipCardBody = z.infer<typeof flipCardBodySchema>;
export type GameParams = z.infer<typeof gameParamsSchema>;
export type CardDTO = z.infer<typeof cardSchema>;
export type PublicGameState = z.infer<typeof publicGameStateSchema>;
export type GameStatus = z.infer<typeof gameStatusSchema>;
