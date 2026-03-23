/* eslint-disable @typescript-eslint/no-explicit-any */
import { renderHook, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import useGameTimer from '../../src/hooks/useGameTimer';
import { GetGame200 } from '../../src/api/model';

describe('useGameTimer', () => {
    let setRemainingSeconds: any;
    let refetch: any;

    beforeEach(() => {
        vi.useFakeTimers();

        let seconds = 10;

        setRemainingSeconds = vi.fn((updater) => {
            if (typeof updater === 'function') {
                seconds = updater(seconds);
            } else {
                seconds = updater;
            }
        });

        refetch = vi.fn().mockResolvedValue({});
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    const createGame = (remainingSeconds: number) => ({
        gameId: 'game-1',
        state: {
            status: 'ONGOING',
            remainingSeconds,
        },
    });

    it('should initialize remaining seconds', () => {
        const game = createGame(10);

        renderHook(() =>
            useGameTimer({
                game: game as GetGame200,
                error: null,
                setRemainingSeconds,
                refetch,
            }),
        );

        expect(setRemainingSeconds).toHaveBeenCalledWith(10);
    });

    it('should decrease seconds every second', () => {
        const game = createGame(10);

        renderHook(() =>
            useGameTimer({
                game: game as GetGame200,
                error: null,
                setRemainingSeconds,
                refetch,
            }),
        );

        act(() => {
            vi.advanceTimersByTime(1000);
        });

        expect(setRemainingSeconds).toHaveBeenCalled();
    });

    it('should call refetch when timer reaches zero', () => {
        const game = createGame(1);

        renderHook(() =>
            useGameTimer({
                game: game as GetGame200,
                error: null,
                setRemainingSeconds,
                refetch,
            }),
        );

        act(() => {
            vi.advanceTimersByTime(1000);
        });

        expect(refetch).toHaveBeenCalled();
    });

    it('should call refetch if error occurs', () => {
        const game = createGame(10);

        renderHook(() =>
            useGameTimer({
                game: game as GetGame200,
                error: {} as any,
                setRemainingSeconds,
                refetch,
            }),
        );

        act(() => {
            vi.advanceTimersByTime(1000);
        });

        expect(refetch).toHaveBeenCalled();
    });

    it('should not run timer if game is not ongoing', () => {
        const game = {
            gameId: 'game-1',
            state: {
                status: 'FINISHED',
                remainingSeconds: 10,
            },
        };

        renderHook(() =>
            useGameTimer({
                game: game as GetGame200,
                error: null,
                setRemainingSeconds,
                refetch,
            }),
        );

        act(() => {
            vi.advanceTimersByTime(3000);
        });

        expect(setRemainingSeconds).not.toHaveBeenCalled();
    });
});
