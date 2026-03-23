import request from 'supertest';
import { app } from '../src/app';

describe('Game API integration', () => {
    it('should create a game and return initial state', async () => {
        const response = await request(app).post('/api/games').send({
            pairCount: 4,
            countdownSeconds: 60,
        });

        expect(response.status).toBe(201);
        expect(response.body.gameId).toBeDefined();
        expect(response.body.board).toHaveLength(8);
    });

    it('should flip a card', async () => {
        const createRes = await request(app).post('/api/games').send({
            pairCount: 4,
            countdownSeconds: 60,
        });

        const gameId = createRes.body.gameId;
        const firstCardId = createRes.body.board[0].id;

        const flipRes = await request(app)
            .post(`/api/games/${gameId}/flip`)
            .send({ cardId: firstCardId });

        expect(flipRes.status).toBe(200);
        expect(flipRes.body.board.find((c: any) => c.id === firstCardId).isFaceUp).toBe(true);
    });
});
