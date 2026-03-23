import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import {
    useCreateGame,
    useGetGame,
    useFlipCard,
    getGetGameQueryKey,
    useRestartGame,
} from '../api/generated';
import { getGameId, saveGameId, clearGameId } from '../utils/gameSession';
import { AxiosError } from 'axios';

type UseGameProps = {
    setRemainingSeconds: React.Dispatch<React.SetStateAction<number>>;
};

const useGame = ({ setRemainingSeconds }: UseGameProps) => {
    const queryClient = useQueryClient();

    const [apiError, setApiError] = useState<AxiosError | null>(null);
    const [gameId, setGameId] = useState<string | null>(() => getGameId());

    const createGameMutation = useCreateGame({
        mutation: {
            onError: (error) => {
                setApiError(error as AxiosError);
            },
        },
    });

    const restartGameMutation = useRestartGame({
        mutation: {
            onSuccess: (game) => {
                queryClient.setQueryData(getGetGameQueryKey({ gameId: game.gameId }), game);
                setRemainingSeconds(game.state.remainingSeconds);
            },
            onError: (error) => {
                setApiError(error as AxiosError);
            },
        },
    });

    const gameQuery = useGetGame(
        { gameId: gameId! },
        {
            query: {
                enabled: !!gameId,
                retry: false,
            },
        },
    );

    useEffect(() => {
        if (!gameQuery.isError) return;

        const error = gameQuery.error as AxiosError;

        if (!error.response) {
            setApiError(new AxiosError('Cannot connect to server.'));
            return;
        }

        if ((error.response.status === 404 || error.response.status === 400) && gameId) {
            clearGameId();
            setGameId(null);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [gameQuery.isError]);

    const restartGame = async () => {
        if (!gameId) return;
        const game = await restartGameMutation.mutateAsync({
            pathParams: {
                gameId,
            },
        });
        queryClient.setQueryData(getGetGameQueryKey({ gameId }), game);
    };

    const createNewGame = async (pairs: number, countdown: number) => {
        const game = await createGameMutation.mutateAsync({
            data: {
                pairCount: pairs,
                countdownSeconds: countdown,
            },
        });
        saveGameId(game.gameId);
        setGameId(game.gameId);
        queryClient.setQueryData(getGetGameQueryKey({ gameId: game.gameId }), game);
    };

    const flipCardMutation = useFlipCard({
        mutation: {
            onSuccess: (game) => {
                queryClient.setQueryData(getGetGameQueryKey({ gameId: game.gameId }), game);

                const openCards = game.board.filter((c) => c.isFaceUp && !c.isMatched);

                if (openCards.length === 2) {
                    setTimeout(() => {
                        queryClient.invalidateQueries({
                            queryKey: getGetGameQueryKey({ gameId: game.gameId }),
                            exact: true,
                        });
                    }, game.settings.flipBackDelayMs + 50);
                }
            },
            onError: (error) => {
                setApiError(error as AxiosError);
            },
        },
    });

    const flipCard = (cardId: string) => {
        if (!gameQuery.data) return;
        flipCardMutation.mutate({
            pathParams: {
                gameId: gameQuery.data.gameId,
            },
            data: {
                cardId,
            },
        });
    };

    return {
        gameId,
        game: gameQuery.data,
        isLoading: gameQuery.isLoading,
        isPending: flipCardMutation.isPending,
        isError: !!apiError,
        error: apiError,
        refetch: gameQuery.refetch,
        createNewGame,
        restartGame,
        flipCard,
    };
};

export default useGame;
