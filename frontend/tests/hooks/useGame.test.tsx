/* eslint-disable @typescript-eslint/no-explicit-any */
import { renderHook, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import useGame from '../../src/hooks/useGame';

import * as api from '../../src/api/generated';
import * as session from '../../src/utils/gameSession';

vi.mock('../../src/api/generated');
vi.mock('../../src/utils/gameSession');

function createWrapper() {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });

    return ({ children }: any) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
}

describe('useGame', () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    it('should load game from session', () => {
        const game = { gameId: 'game-1' };

        vi.spyOn(session, 'getGameId').mockReturnValue('game-1');

        vi.spyOn(api, 'useGetGame').mockReturnValue({
            data: game,
            isLoading: false,
            isError: false,
            refetch: vi.fn(),
        } as any);

        vi.spyOn(api, 'useCreateGame').mockReturnValue({
            mutateAsync: vi.fn(),
        } as any);

        vi.spyOn(api, 'useFlipCard').mockReturnValue({
            mutate: vi.fn(),
            isPending: false,
        } as any);

        const { result } = renderHook(() => useGame({ setRemainingSeconds: vi.fn() }), {
            wrapper: createWrapper(),
        });

        expect(result.current.game).toEqual(game);
        expect(result.current.gameId).toBe('game-1');
    });

    it('should create a new game and store id', async () => {
        const game = { gameId: 'game-2' };

        vi.spyOn(session, 'getGameId').mockReturnValue(null);
        const saveSpy = vi.spyOn(session, 'saveGameId');

        vi.spyOn(api, 'useGetGame').mockReturnValue({
            data: undefined,
            isLoading: false,
            isError: false,
            refetch: vi.fn(),
        } as any);

        vi.spyOn(api, 'useCreateGame').mockReturnValue({
            mutateAsync: vi.fn().mockResolvedValue(game),
        } as any);

        vi.spyOn(api, 'useFlipCard').mockReturnValue({
            mutate: vi.fn(),
            isPending: false,
        } as any);

        const { result } = renderHook(() => useGame({ setRemainingSeconds: vi.fn() }), {
            wrapper: createWrapper(),
        });

        await act(async () => {
            await result.current.createNewGame(4, 60);
        });

        expect(saveSpy).toHaveBeenCalledWith('game-2');
        expect(result.current.gameId).toBe('game-2');
    });

    it('should flip card', () => {
        const mutate = vi.fn();

        vi.spyOn(session, 'getGameId').mockReturnValue('game-1');

        vi.spyOn(api, 'useGetGame').mockReturnValue({
            data: { gameId: 'game-1' },
            isLoading: false,
            isError: false,
            refetch: vi.fn(),
        } as any);

        vi.spyOn(api, 'useCreateGame').mockReturnValue({
            mutateAsync: vi.fn(),
        } as any);

        vi.spyOn(api, 'useFlipCard').mockReturnValue({
            mutate,
            isPending: false,
        } as any);

        const { result } = renderHook(() => useGame({ setRemainingSeconds: vi.fn() }), {
            wrapper: createWrapper(),
        });

        act(() => {
            result.current.flipCard('card-1');
        });

        expect(mutate).toHaveBeenCalled();
    });

    it('should clear session when game not found (404)', () => {
        vi.spyOn(session, 'getGameId').mockReturnValue('game-1');
        const clearSpy = vi.spyOn(session, 'clearGameId');

        vi.spyOn(api, 'useGetGame').mockReturnValue({
            data: undefined,
            isLoading: false,
            isError: true,
            error: {
                response: { status: 404 },
            },
            refetch: vi.fn(),
        } as any);

        vi.spyOn(api, 'useCreateGame').mockReturnValue({
            mutateAsync: vi.fn(),
        } as any);

        vi.spyOn(api, 'useFlipCard').mockReturnValue({
            mutate: vi.fn(),
            isPending: false,
        } as any);

        renderHook(() => useGame({ setRemainingSeconds: vi.fn() }), {
            wrapper: createWrapper(),
        });

        expect(clearSpy).toHaveBeenCalled();
    });
});
