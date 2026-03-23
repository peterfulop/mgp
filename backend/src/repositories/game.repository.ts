import { Game } from '../models/game.model';

export interface GameRepository {
    create(game: Game): Promise<void>;
    save(game: Game): Promise<void>;
    findById(id: string): Promise<Game | undefined>;
    delete(id: string): Promise<void>;
}
