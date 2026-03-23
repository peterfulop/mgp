import { GameRepository } from './game.repository';
import { redis } from '../utils/redisClient';
import { Game } from '../models/game.model';
import { GAME_CONFIG } from '../constants';

export class RedisGameRepository implements GameRepository {
    private key(id: string) {
        return `game:${id}`;
    }

    async create(game: Game): Promise<void> {
        const ttl = game.countdownSeconds + GAME_CONFIG.GAME_EXPIRATION_BUFFER_SECONDS;
        await redis.set(this.key(game.id), JSON.stringify(game), 'EX', ttl);
    }

    async save(game: Game): Promise<void> {
        await redis.set(this.key(game.id), JSON.stringify(game));
    }

    async findById(id: string): Promise<Game | undefined> {
        const data = await redis.get(this.key(id));
        if (!data) {
            return undefined;
        }

        return JSON.parse(data);
    }

    async delete(id: string): Promise<void> {
        await redis.del(this.key(id));
    }

    async getAll(): Promise<Game[]> {
        const stream = redis.scanStream({
            match: 'game:*',
        });

        const games: Game[] = [];

        for await (const keys of stream) {
            for (const key of keys) {
                const data = await redis.get(key);
                if (data) {
                    games.push(JSON.parse(data));
                }
            }
        }

        return games;
    }
}
