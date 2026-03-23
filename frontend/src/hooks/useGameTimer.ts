import { useEffect, useRef } from 'react';
import type { GetGame200 as Game } from '../api/model';
import type { QueryObserverResult, RefetchOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

type UseGameTimerProps = {
    game: Game | undefined;
    error: AxiosError<unknown, unknown> | null;
    setRemainingSeconds: React.Dispatch<React.SetStateAction<number>>;
    refetch: (options?: RefetchOptions) => Promise<QueryObserverResult<Game, unknown>>;
};

const useGameTimer = ({ game, error, setRemainingSeconds, refetch }: UseGameTimerProps) => {
    const timeoutChecked = useRef(false);

    useEffect(() => {
        if (!game || game.state.status !== 'ONGOING') return;

        setRemainingSeconds(game.state.remainingSeconds);
        timeoutChecked.current = false;

        const timer = setInterval(() => {
            setRemainingSeconds((prev: number) => {
                const next = Math.max(prev - 1, 0);

                if ((next === 0 && !timeoutChecked.current) || error) {
                    timeoutChecked.current = true;
                    refetch();
                }

                return next;
            });
        }, 1000);

        return () => clearInterval(timer);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [game?.gameId, game?.state?.status, refetch]);
};

export default useGameTimer;
