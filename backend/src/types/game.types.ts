import z from 'zod';
import { createGameBodySchema, flipCardBodySchema, gameParamsSchema } from '../schemas/game.schema';

export type GameParams = z.infer<typeof gameParamsSchema>;

export type FlipCardBody = z.infer<typeof flipCardBodySchema>;

export type CreateGameBody = z.infer<typeof createGameBodySchema>;
