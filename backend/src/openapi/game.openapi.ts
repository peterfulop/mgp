import { registry } from './registry';

import {
    cardSchema,
    createGameBodySchema,
    flipCardBodySchema,
    gameParamsSchema,
    publicGameStateSchema,
} from '../schemas/game.schema';

registry.registerPath({
    method: 'post',
    path: '/games',
    operationId: 'createGame',
    summary: 'Create a new memory game',
    tags: ['Games'],
    request: {
        body: {
            content: {
                'application/json': {
                    schema: createGameBodySchema,
                },
            },
        },
    },
    responses: {
        201: {
            description: 'Game created',
            content: {
                'application/json': {
                    schema: publicGameStateSchema,
                },
            },
        },
    },
});

registry.registerPath({
    method: 'get',
    path: '/games/{gameId}',
    operationId: 'getGame',
    summary: 'Get the current state of a memory game',
    tags: ['Games'],
    request: {
        params: gameParamsSchema,
    },
    responses: {
        200: {
            description: 'Game state',
            content: {
                'application/json': {
                    schema: publicGameStateSchema,
                },
            },
        },
    },
});

registry.registerPath({
    method: 'post',
    path: '/games/{gameId}/flip',
    operationId: 'flipCard',
    summary: 'Flip a card in the memory game',
    tags: ['Games'],
    request: {
        params: gameParamsSchema,
        body: {
            content: {
                'application/json': {
                    schema: flipCardBodySchema,
                },
            },
        },
    },

    responses: {
        200: {
            description: 'Updated game state',
            content: {
                'application/json': {
                    schema: publicGameStateSchema,
                },
            },
        },
    },
});

registry.registerPath({
    method: 'post',
    path: '/games/{gameId}/restart',
    operationId: 'restartGame',
    summary: 'Restart a memory game',
    tags: ['Games'],
    request: {
        params: gameParamsSchema,
    },
    responses: {
        200: {
            description: 'Restarted game',
            content: {
                'application/json': {
                    schema: publicGameStateSchema,
                },
            },
        },
    },
});

registry.register('Game', publicGameStateSchema);
registry.register('Card', cardSchema);
registry.register('CreateGameRequest', createGameBodySchema);
registry.register('FlipCardRequest', flipCardBodySchema);
registry.register('GameParams', gameParamsSchema);
