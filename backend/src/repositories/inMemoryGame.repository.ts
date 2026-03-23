import { Game } from '../models/game.model';
import { GameRepository } from './game.repository';

export class InMemoryGameRepository implements GameRepository {
    private games = new Map<string, Game>();

    async create(game: Game): Promise<void> {
        if (this.games.has(game.id)) {
            throw new Error('Game already exists');
        }

        this.games.set(game.id, game);
    }
    
    async save(game: Game): Promise<void> {
        this.games.set(game.id, game);
    }

    async findById(id: string): Promise<Game | undefined> {
        return this.games.get(id);
    }

    async delete(id: string): Promise<void> {
        this.games.delete(id);
    }

    async getAll(): Promise<Game[]> {
        return Array.from(this.games.values());
    }
}
