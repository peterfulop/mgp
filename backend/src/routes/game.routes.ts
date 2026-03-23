import { Router } from 'express';
import { GameController } from '../controllers/game.controller';
import { InMemoryGameRepository } from '../repositories/inMemoryGame.repository';
import { createGameBodySchema, gameParamsSchema, flipCardBodySchema } from '../schemas/game.schema';
import { GameService } from '../services/game.service';
import { validate } from '../middlewares/validate';
import { RedisGameRepository } from '../repositories/redisGame.repository';

const router = Router();

const repository =
    process.env.GAME_REPOSITORY === 'redis'
        ? new RedisGameRepository()
        : new InMemoryGameRepository();

const service = new GameService(repository);
const controller = new GameController(service);

router.post('/games', validate({ body: createGameBodySchema }), controller.createGame);

router.get('/games/:gameId', validate({ params: gameParamsSchema }), controller.getGame);

router.post(
    '/games/:gameId/flip',
    validate({
        params: gameParamsSchema,
        body: flipCardBodySchema,
    }),
    controller.flipCard,
);

router.post(
    '/games/:gameId/restart',
    validate({ params: gameParamsSchema }),
    controller.restartGame,
);

export default router;
