import { GameService } from '../services/game.service';
import { Controller } from '../types/http.types';
import { CreateGameBody, FlipCardBody, GameParams } from '../types/game.types';

export class GameController {
    constructor(private gameService: GameService) {}

    createGame: Controller<{}, CreateGameBody> = async (req, res, next) => {
        try {
            const { pairCount, countdownSeconds } = req.body;

            const game = await this.gameService.create({
                pairCount,
                countdownSeconds,
            });

            return res.status(201).json(game);
        } catch (error) {
            next(error);
        }
    };

    getGame: Controller<GameParams> = async (req, res, next) => {
        const { gameId } = req.params;

        try {
            const game = await this.gameService.get(gameId);
            return res.json(game);
        } catch (error) {
            next(error);
        }
    };

    flipCard: Controller<GameParams, FlipCardBody> = async (req, res, next) => {
        try {
            const { gameId } = req.params;
            const { cardId } = req.body;

            if (!cardId) {
                return res.status(400).json({ message: 'cardId is required' });
            }

            const game = await this.gameService.flip(gameId, cardId);

            return res.json(game);
        } catch (error) {
            next(error);
        }
    };

    restartGame: Controller<GameParams> = async (req, res, next) => {
        try {
            const { gameId } = req.params;
            const game = await this.gameService.restart(gameId);
            return res.json(game);
        } catch (error) {
            next(error);
        }
    };
}
